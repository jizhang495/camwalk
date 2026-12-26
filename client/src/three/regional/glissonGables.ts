import type { Vec2 } from '../../geo'
import { rigid, type Kit } from '../kit'
import { edge, offset } from './downingWest'
import { coat, face, type Point } from './homeFinish'
import { casement } from './homeFronts'
import { homePlans, type HomePlan } from './homePlan'
import { arch, cut, reveal, ring } from './tenisonMasonry'

// The three pairs in the New Town and Glisson Road study. The house plans
// still supply the bay centres, roof slopes, brick colours and floor levels.
type Front = {
  /** Right half of the coping, from the outer shoulder up to the centre. */
  profile: Vec2[]
  coping: string
  light?: readonly [width: number, sill: number, height: number]
  bay?: (k: Kit, p: HomePlan) => void
  out?: number
  base?: number
}

/** From the narrow step at the right to the centre of a semicircular head. */
export const roundHead = (radius: number, apex: number): Vec2[] =>
  Array.from({ length: 8 }, (_, i): Vec2 => {
    const a = (i * Math.PI) / 14
    return [radius * Math.cos(a), apex - radius + radius * Math.sin(a)]
  })

/** Slates and brick cheeks from the raised parapet to the main slope. */
function roof(k: Kit, p: HomePlan, half: number, low: number, high: number) {
  const pitch = p.main.planes.find((plane) => plane[1] > 0.05)![1],
    near = (low - p.eaves) / pitch,
    far = (high - p.eaves) / pitch,
    slate = coat(p.options.cover ?? 'slate'),
    wall = coat(p.options.wall ?? 'gault')
  for (const x of [-half, half]) {
    const cheek: Point[] = [
        [x, p.eaves, 0],
        [x, low, 0],
        [x, low, -near],
      ],
      tiles: Point[] = [
        [x, low, 0],
        [0, high, 0],
        [0, high, -far],
        [x, low, -near],
      ]
    if (x > 0) {
      cheek.reverse()
      tiles.reverse()
    }
    face(
      k,
      cheek,
      wall,
      cheek.map(([, y, z]) => [-z, y])
    )
    face(
      k,
      tiles,
      slate,
      tiles.map(([x, y, z]) => [-z, -Math.hypot(x, high - y)])
    )
  }
  k.rod(0, high, 0, 0, high, -far, 0.055, p.options.crest ?? '#7d4c3b', 6)
}

function parapet(k: Kit, p: HomePlan, { profile, coping, light, out = 0.2, base = p.eaves - 0.13 }: Front) {
  const { wall = 'gault', frame = '#eeece3' } = p.options,
    brick = coat(wall),
    half = profile[0][0] - 0.055,
    top = [
      ...profile,
      ...profile
        .slice(0, -1)
        .reverse()
        .map(([x, y]): Vec2 => [-x, y]),
    ],
    inner = offset(top, 0.065),
    rim = [...top, ...offset(top, 0.115).reverse()],
    back = -out - 0.08
  // The coping overhangs both faces and the steps at either end. The brick
  // ends halfway into its thickness, even on the inward curves.
  inner[0][0] = half
  inner.at(-1)![0] = -half
  const outline: Vec2[] = [[-half, base], [half, base], ...inner]
  k.at(0, 0, out, 0, () => {
    const openings: Vec2[][] = []
    if (light) {
      const [w, sill, h] = light,
        hole = ring({ x: 0, w, sill, head: sill + h })
      openings.push(hole)
      reveal(k, hole, 0, -0.12, brick.tint, brick.tint, brick.gain)
      casement(k, 0, sill, w, h, -0.12, 1, 'plain', frame, p.seed)
      k.box(0, sill + h / 2, -0.086, w - 0.11, 0.052, 0.062, frame)
      k.box(0, sill - 0.04, 0, w + 0.14, 0.08, 0.17, 'stone:#d6c6a5')
      if (p.options.arch === 'segment')
        arch(
          k,
          { x: 0, w: w + 0.06, sill, head: sill + h + 0.11, rise: 0.09 },
          0.11,
          coat(p.options.lintel ?? 'brick').tint
        )
      else k.box(0, sill + h + 0.06, 0, w + 0.22, 0.12, 0.06, 'stone:#cbb98e')
    }
    cut(k, outline, openings, brick.tint, 0, brick.gain)
    edge(k, outline, back, 0, brick.tint)
    cut(k, rim, [], coping, 0.035)
    edge(k, rim, back - 0.035, 0.035, coping)
    k.at(0, 0, 0, Math.PI, () => {
      cut(k, outline, [], brick.tint, -back, brick.gain)
      cut(k, rim, [], coping, 0.035 - back)
    })
  })
  roof(k, p, 0.86 * half, profile[0][1] - 0.23, profile.at(-1)![1] - 0.35)
}

export function* villaGables(k: Kit, ids: string[], front: Front, smaller?: Front) {
  for (const id of ids) {
    for (const p of homePlans.get(id) ?? []) {
      const { x, z, dx, dz } = p.frame
      rigid(k, p.datum, () =>
        k.at(x, 0, z, Math.atan2(-dz, dx), () => {
          k.at(p.bay!.centre, 0, 0, 0, () => {
            parapet(k, p, front)
            front.bay?.(k, p)
          })
          if (smaller) k.at(0.14 * p.wide, 0, 0, 0, () => parapet(k, p, smaller))
        })
      )
      yield
    }
  }
}
