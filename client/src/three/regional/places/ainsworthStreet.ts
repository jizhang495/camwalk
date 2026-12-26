import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { length, yawOf } from '../../streetPlan'
import { closeBoards } from '../closeBoards'
import { homePlans, type HomePlan } from '../homePlan'
import type { Place } from '../placePainters'
import { gardenWall, pave, shrub } from '../placeParts'
import { openings } from '../suburbanHome'
import { wallIvy } from '../wallIvy'
import { bed, border, entry, gate, strip, thicket, wallNorth, wallSouth } from './plans/ainsworthStreet'

// What grows in the empty plots of Ainsworth Street and on the fronts of 56 and 86.
// All of it is on photographs of https://capturingcambridge.org (online by 2021):
// shrubs and spring flowers at 74 and 76, the boarded gate at 78, the brick wall under
// ivy at 81, spurge at 83, a creeper over the whole front of 56 and ivy round the door
// of 86. The Environment Agency 1 m height survey of 11 December 2019 shows where the
// shrubs stand and how high they are. The plants and the wall south of the way to
// Kerridge Close are estimates.
const soil = 'aggregate:#5d4c3c'
const laurel = ['#4f6d3c', '#5d7b40', '#476338', '#668548']

const mix = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
/** Loose shrubs along a line, a little out of step. */
function* shrubs(k: Kit, line: Vec2[], each: number, wide: number, high: number) {
  let n = 0
  for (const [j, b] of line.slice(1).entries()) {
    const a = line[j],
      count = Math.max(1, Math.round(length(a, b) / each))
    for (let i = 0; i < count; i++, n++) {
      const [x, z] = mix(a, b, (i + 0.5) / count)
      const out = ((n * 5) % 3) * 0.12 - 0.12,
        size = 1 + (((n * 7) % 5) - 2) * 0.07
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x + out, -0.05, z - out], wide * size, high * size, foliage(laurel[n % 4]), {
          seed: n * 1.3,
          size: 0.4,
          cards: 95,
        })
      )
      yield
    }
  }
}
/** Primroses, pansies and daffodils in low leaves. */
function flowers(k: Kit, from: Vec2, to: Vec2, count: number) {
  const tints = ['#e9e4d4', '#e0b93c', '#cf4a72', '#6a59b4', '#e6e0d0', '#d5672f']
  for (let i = 0; i < count; i++) {
    const [x, z] = mix(from, to, (i + 0.5) / count)
    const side = ((i * 7) % 5) * 0.17 - 0.34
    const u = x + side,
      v = z + ((i * 3) % 4) * 0.09
    rigid(k, k.ground(u, v), () => {
      leafyShrub(k, [u, 0, v], 0.4, 0.17, foliage(i % 2 ? '#6f8f45' : '#557a3d'), {
        seed: i,
        size: 0.17,
        cards: 16,
      })
      for (let j = 0; j < 4; j++)
        k.ball(
          u + 0.13 * Math.cos(i + j * 1.7),
          0.17 + (j % 2) * 0.03,
          v + 0.13 * Math.sin(i + j * 1.7),
          0.035,
          0.02,
          0.035,
          tints[(i * 2 + (j >> 1)) % tints.length]
        )
    })
  }
}

type Rect = [x0: number, x1: number, y0: number, y1: number]
/** Work on the front of one home in an outline of several: X from its left end, Z out over the garden. */
function front(k: Kit, id: string, home: number, paint: (plan: HomePlan, holes: Rect[]) => void) {
  const plan = homePlans.get(id)![home]
  const { frame, main, datum } = plan
  const wall = main.edges.find((e) => e.face === 'front')!
  const holes = openings(plan, main, wall).map(
    ({ x, w, low, top }): Rect => [x - w / 2 - 0.06, x + w / 2 + 0.06, low - 0.1, top + 0.08]
  )
  rigid(k, datum, () => k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => paint(plan, holes)))
}
/** Leaves over the wall between its openings, in upright strips. */
function between(k: Kit, holes: Rect[], [l, r, low, high]: Rect, tint: string) {
  const stops = [l, r, ...holes.flatMap(([a, b]) => [a, b])]
    .filter((x) => x >= l && x <= r)
    .sort((a, b) => a - b)
  stops.slice(1).forEach((b, i) => {
    const a = stops[i],
      m = (a + b) / 2
    if (b - a < 0.08) return
    let y = low
    for (const [, , from, to] of holes.filter(([u, v]) => u < m && v > m).sort((p, q) => p[2] - q[2])) {
      if (from - y > 0.1)
        wallIvy(k, 11 + i * 7 + Math.round(y), rect(a, b, y, from), tint, { size: 0.3, each: 9 })
      y = Math.max(y, to)
    }
    if (high - y > 0.1)
      wallIvy(k, 13 + i * 7 + Math.round(y), rect(a, b, y, high), tint, { size: 0.3, each: 9 })
  })
}
const rect = (a: number, b: number, c: number, d: number): Vec2[] => [
  [a, c],
  [b, c],
  [b, d],
  [a, d],
]

/** Brick wall with a growth of ivy on its side towards the street. */
function ivyWall(k: Kit, line: Vec2[], from: number, to: number, seed: number) {
  gardenWall(k, line, 1.9, 'brick:#a98a74', 'stone:#8c857a', 0.23)
  const [a, b] = line
  const [x, z] = mix(a, b, 0.5)
  rigid(k, k.ground(x, z), () =>
    // Its front looks east. Local X runs from its left end, the south.
    k.at(b[0], 0, b[1], yawOf(b, a), () =>
      wallIvy(
        k,
        seed,
        [
          [from, 0],
          [to, 0],
          [to - 0.2, 1.3],
          [to - 0.5, 2.15],
          [from, 2.2],
        ],
        '#4c6a3a',
        { size: 0.32, out: () => 0.13 }
      )
    )
  )
}

export default {
  *paint(k) {
    // 74 and 76
    pave(k, border, 0.02, soil)
    yield* shrubs(k, thicket, 1.05, 1.7, 1.65)
    flowers(k, [1681.45, 225.8], [1681.9, 222.2], 11)
    yield
    // 78
    pave(k, entry, 0.012, 'asphalt:#9d968f')
    closeBoards(k, gate, 1.85, ['#9a9082', '#a69b8b', '#8d8476'])
    yield
    // 81 and 83
    pave(k, bed, 0.02, soil)
    ivyWall(k, wallNorth, 0.05, 1.9, 5)
    for (const [x, z, size, tint] of [
      [1670.4, 227.2, 1.25, '#7b9a3e'],
      [1669.2, 227, 1.3, '#6e8f3c'],
      [1670.8, 229.9, 0.7, '#8d9a48'],
      [1669.9, 230.2, 0.62, '#66806a'],
      [1668.3, 229.6, 0.7, '#5d7a45'],
    ] as const)
      shrub(k, x, z, size, tint)
    flowers(k, [1670.9, 227.9], [1670.5, 229.4], 5)
    yield
    // 85
    pave(k, strip, 0.02, soil)
    ivyWall(k, wallSouth, 0.05, 2.8, 9)
    for (const [x, z, size, tint] of [
      [1668.9, 238.3, 0.8, '#5d7a45'],
      [1668.6, 239.5, 0.95, '#6b8646'],
      [1667.6, 238.6, 0.9, '#4f6d3c'],
    ] as const)
      shrub(k, x, z, size, tint)
    yield
    front(k, 'w37655518', 4, ({ wide, eaves }, holes) =>
      between(k, holes, [0.1, wide - 0.1, 0.05, eaves - 0.25], '#5f7f3e')
    )
    yield
    front(k, 'w134445338', 3, (_, holes) => {
      const door = holes.reduce((a, b) => (b[2] < a[2] ? b : a))
      between(k, holes, [0.08, door[0], 0.05, 2.75], '#55783c')
      between(k, holes, [door[1], door[1] + 0.55, 0.05, 1.9], '#55783c')
    })
  },
} satisfies Place
