import type { Feature } from '../../geo'
import { foundationLevel, roofProfiles } from '../foundations'
import type { Kit } from '../kit'
import type { Scenery } from './scenery'
import { along, cover, footing, front, quad, type Point } from './sidgwickFronts'

// Two low buildings in college gardens beside the Sidgwick Site. Both stand out of
// public view and no photograph of either was found. Their outlines are mapped, and
// the Environment Agency survey of 2022 gives their roofs: a plain ridge at 4.6 m and
// at 4.9 m above the garden, with a flat room at the north end of the second one.
// The brick, the roof covering, the doors and the windows are estimates.
//
// w119695177 is the Maintenance and Gardens Department on the map. It stands between
// the gardens of Selwyn College and Sidgwick Avenue.
// w771358344 has neither a name nor a use on the map. It stands in the garden east of
// the Institute of Criminology.
type Store = {
  /** Eaves and ridge above the ground, in metres. */
  eaves: number
  ridge: number
  /** First corner of the long wall which carries the doors. */
  corner: number
  /** Share of the long wall under the ridge, and the height of the flat room beyond it. */
  gabled?: [from: number, to: number]
  flat?: number
  brick: string
  roof: string
  /** Doors and windows on the long wall, metres from its left end and width. */
  doors: [number, number][]
  lights: [number, number][]
  /** Windows on the wall behind it. */
  back: [number, number][]
}

const board = 'matte:#5d6a5c',
  trim = 'matte:#d9d6cb',
  dark = 'glass:#53636a',
  lead = 'metal:#7d8486'

function store(k: Kit, site: Feature, s: Store) {
  const p = [0, 1, 2, 3].map((i) => site.points[(s.corner + i) % 4]),
    [from, to] = s.gabled ?? [0, 1]
  const at = (i: number, j: number, t: number) => along(p[i], p[j], t)
  // The walls under the ridge, round from the left end of the long wall.
  const main = [at(0, 1, from), at(0, 1, to), at(3, 2, to), at(3, 2, from)]
  const wall = (a: Feature['points'][number], b: typeof a, top: number, paint?: (w: number) => void) =>
    front(k, a, b, (w) => {
      const low = footing(k, site, a, b)
      k.box(w / 2, (top + low) / 2, -0.1, w + 0.02, top - low, 0.2, s.brick)
      paint?.(w)
    })
  const light = ([x, w]: [number, number], sill: number, h: number) => {
    k.box(x + w / 2, sill + h / 2, 0.012, w, h, 0.03, trim)
    const n = Math.max(1, Math.round(w / 0.7)),
      leaf = (w - 0.08) / n
    for (let i = 0; i < n; i++)
      k.box(x + 0.04 + (i + 0.5) * leaf, sill + h / 2, 0.03, leaf - 0.06, h - 0.12, 0.016, dark)
    k.box(x + w / 2, sill - 0.04, 0.05, w + 0.12, 0.07, 0.12, 'stone:#aaa395')
  }
  const door = ([x, w]: [number, number]) => {
    const h = 2.15,
      n = w > 1.6 ? 2 : 1
    k.box(x + w / 2, h / 2 + 0.02, 0.01, w + 0.14, h + 0.1, 0.04, trim)
    for (let i = 0; i < n; i++) {
      const l = x + (i * w) / n
      k.box(l + w / n / 2, h / 2, 0.035, w / n - 0.02, h - 0.02, 0.03, board)
      for (const y of [0.35, 1.8]) k.box(l + w / n / 2, y, 0.055, w / n - 0.2, 0.07, 0.014, 'metal:#33383a')
      k.box(n > 1 ? x + w / 2 + (i ? 0.1 : -0.1) : x + w - 0.12, 1.05, 0.07, 0.03, 0.16, 0.04, 'metal:#9da3a3')
    }
  }
  wall(main[0], main[1], s.eaves, () => {
    s.doors.forEach(door)
    for (const l of s.lights) light(l, 1.05, 0.95)
  })
  wall(main[2], main[3], s.eaves, () => {
    for (const l of s.back) light(l, 1.2, 0.8)
  })
  // Each end rises to the ridge. The roof runs a hand's breadth past it.
  const over = 0.28,
    verge = 0.14
  for (const [a, b] of [
    [main[1], main[2]],
    [main[3], main[0]],
  ])
    wall(a, b, s.eaves, (w) => {
      const gable: Point[] = [
        [0, s.eaves, 0],
        [w, s.eaves, 0],
        [w / 2, s.ridge - 0.05, 0],
      ]
      k.tri(gable[0], gable[1], gable[2], s.brick)
      const foot = s.eaves - ((s.ridge - s.eaves) * over) / (w / 2)
      for (const side of [0, 1]) {
        const x = side ? w + over : -over
        // Barge board along the slope, closing the edge of the roof.
        const [l, r]: [Point, Point] = side
          ? [
              [w / 2, s.ridge, verge],
              [x, foot, verge],
            ]
          : [
              [x, foot, verge],
              [w / 2, s.ridge, verge],
            ]
        quad(k, [l[0], l[1] - 0.16, verge], [r[0], r[1] - 0.16, verge], r, l, trim)
        quad(
          k,
          [l[0], l[1] - 0.16, 0],
          [r[0], r[1] - 0.16, 0],
          [r[0], r[1] - 0.16, verge],
          [l[0], l[1] - 0.16, verge],
          trim
        )
      }
      if (s.lights.length) k.box(w / 2, s.eaves + (s.ridge - s.eaves) * 0.42, 0.02, 0.5, 0.4, 0.04, board)
    })
  for (const [a, b] of [
    [main[0], main[1]],
    [main[2], main[3]],
  ])
    front(k, a, b, (w) => {
      const deep = Math.hypot(main[2][0] - main[1][0], main[2][1] - main[1][1]) / 2,
        rise = s.ridge - s.eaves,
        foot = s.eaves - (rise * over) / deep,
        slope = Math.hypot(deep + over, s.ridge - foot)
      const l = -verge,
        r = w + verge
      quad(k, [l, foot, over], [r, foot, over], [r, s.ridge, -deep], [l, s.ridge, -deep], s.roof, [
        [l, 0],
        [r, 0],
        [r, slope],
        [l, slope],
      ])
      // Boarded underside, gutter and a pipe at one corner.
      quad(k, [l, foot - 0.02, 0], [r, foot - 0.02, 0], [r, foot - 0.02, over], [l, foot - 0.02, over], trim)
      k.box(w / 2, foot - 0.03, over + 0.03, w + 2 * verge, 0.1, 0.1, 'metal:#3a4042')
      k.box(w - 0.35, foot / 2, 0.06, 0.07, foot, 0.07, 'metal:#3a4042')
      k.box(w / 2, s.ridge, -deep, w + 2 * verge, 0.09, 0.22, s.roof)
    })
  if (s.flat) {
    const high = s.flat,
      room = from > 0 ? [at(0, 1, 0), main[0], main[3], at(3, 2, 0)] : [main[1], p[1], p[2], main[2]]
    // The side towards the ridge is the gable wall.
    for (let i = 0; i < 4; i++) {
      if (i === (from > 0 ? 1 : 3)) continue
      wall(room[i], room[(i + 1) % 4], high, (w) => {
        k.box(w / 2, high + 0.03, -0.09, w + 0.1, 0.08, 0.3, lead)
        if (i === 0) door([w / 2 - 0.5, 1])
      })
    }
    cover(k, room, high - 0.02, lead)
  }
  if (k.scope === 'district') roofProfiles.set(site, () => foundationLevel(site) + s.ridge)
}

const stores: Record<string, Store> = {
  // Doors towards Sidgwick Avenue.
  w119695177: {
    eaves: 3.05,
    ridge: 4.65,
    corner: 0,
    brick: 'stock:#b8a892',
    roof: 'slate:#9b958d',
    doors: [
      [2.1, 2.5],
      [6.2, 2.5],
      [10.6, 0.95],
    ],
    lights: [[12.6, 2.8]],
    back: [
      [2.2, 2.1],
      [7.4, 2.1],
      [12.6, 2.1],
    ],
  },
  // Doors towards the garden on the east side, the flat room at the north end.
  w771358344: {
    eaves: 2.5,
    ridge: 4.9,
    corner: 1,
    gabled: [0, 0.68],
    flat: 2.65,
    brick: 'stock:#c0ab90',
    roof: 'slate:#8f8a85',
    doors: [[4.7, 2.3]],
    lights: [
      [1.3, 2.1],
      [8.4, 2.1],
    ],
    back: [
      [2, 1.6],
      [7.8, 1.6],
    ],
  },
}
export const gardenStores: Scenery[] = Object.entries(stores).map(([id, s]) => ({
  id,
  paint: (k, site) => store(k, site, s),
}))
