import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, type Yard } from '../../yardPlan'

// The seven address points in Nutters Close lie under four low
// ridges. The front of the step at No. 21 is 3.06 m ahead of No. 23.
// Use the same surveyed offsets for the front paths and closed walls.
export const depth = 8.838
type Spec = [id: string, door: number, panels?: 'front' | 'back']
function row(origin: Vec2, yaw: number, width: number, base: number, ridge: number, homes: Spec[]) {
  const at = frameAt(origin, yaw),
    span = width / homes.length
  return {
    origin,
    yaw,
    width,
    base,
    at,
    ridge: ridge - base,
    homes: homes.map(([id, door, panels], i) => {
      const p = at(i * span, 0)
      return { id, i, door, panels, span, origin: p, at: frameAt(p, yaw) }
    }),
  }
}

export const pair = row([-1794.906, 2609.909], -0.160763, 14.117, 12.596, 17.411, [
  ['w201629934', 5.146, 'front'],
  ['w201629969', 1.915],
])
export const east = row([-1764.214, 2599.041], -1.737079, 14.436, 12.383, 17.231, [
  ['w201629921', 4.903],
  ['w201629956', 2.019],
])
export const south = row([-1770.216, 2623.334], 2.971814, 14.148, 12.812, 17.752, [
  ['w201629907', 5.026, 'back'],
  ['w201629943', 1.942, 'back'],
])
export const step = row(south.at(-7.013, 3.064), south.yaw, 7.013, 12.745, 17.579, [['w201629906', 2.137]])
export const rows = [pair, east, south, step]
export type Row = typeof pair
export type Home = Row['homes'][number]
export const nuttersWalls = Object.fromEntries(
  rows.flatMap(({ homes }) =>
    homes.map(({ id, span, at }) => [
      id,
      { corners: 4, ring: [at(0, 0), at(span, 0), at(span, -depth), at(0, -depth)].flat() },
    ])
  )
)

const paving: NonNullable<Yard['paving']> = []
function strip(ring: Vec2[], y = 0.018) {
  paving.push({ ring, y, finish: 'stone:#b3a99a' })
}
function entry(row: Row, i: number, out: number) {
  const { door, at } = row.homes[i],
    l = door - 0.552,
    r = door + 0.552
  strip([at(l, -0.079), at(r, -0.079), at(r, out), at(l, out)])
}
// The footway touches the north pair. A second strip across the
// lawn takes the end house back to the bend in the public path.
entry(pair, 0, 1.525)
entry(pair, 1, 0.662)
const a = pair.at
strip([a(4.594, 1.493), a(7.039, 1.493), a(7.039, 2.537), a(4.594, 2.537)], 0.015)
entry(east, 0, 8.435)
entry(east, 1, 8.436)
entry(south, 0, 5.811)
entry(south, 1, 6.813)
entry(step, 0, 2.747)
const b = south.at
strip([b(-5.431, 5.759), b(7.944, 5.759), b(7.944, 6.831), b(-5.431, 6.831)], 0.015)
strip([b(6.84, 6.612), b(7.944, 6.612), b(7.944, 7.149), b(6.84, 7.149)], 0.016)

// The first four automatic garage aprons meet the road. Carry the
// hardstanding round the end of the lane to the two remaining bays
// and the shorter terrace facing them.
const lane = frameAt([-1815, 2619], -1.70535)
const apron: Vec2[] = [
  [21.39, -5.225],
  [27.26, -5.062],
  [27.32, 5.027],
  [23.015, 4.65],
  [23.015, -4.327],
  [21.39, -4.327],
]
paving.push({ ring: apron.map(([u, v]) => lane(u, v)), finish: 'asphalt:#857a70', y: 0.013 })

export const yard: Yard = {
  paving,
  edges: [
    {
      kind: 'privet',
      line: [a(-4.261, -10.19), a(-4.465, -1.877), a(-3.857, 4.219)],
      height: 2.44,
      depth: 0.743,
      tint: '#49652b',
    },
    { kind: 'board', line: [east.at(0, -3.815), east.at(-5.702, -3.737)], height: 1.886, tint: '#7c694b' },
    { kind: 'board', line: [b(0.218, -8.816), b(0.218, -15.792)], height: 1.945, tint: '#886848' },
  ],
  shrubs: [
    [...a(0.356, 0.625), 0.849, '#5c7639'],
    [...a(1.99, 0.681), 0.642, '#627e35'],
    [...a(-1.151, -4.309), 1.923, '#47562b'],
    [...a(0.831, 3.24), 0.688, '#6d782e'],
    [...east.at(3.397, 0.843), 1.51, '#557032'],
    [...east.at(7.451, 1.034), 0.693, '#45602f'],
    [...east.at(10.33, 0.821), 0.72, '#4c6b34'],
    [...east.at(11.349, 0.854), 0.839, '#4d6b35'],
    [...b(2.892, 0.848), 1.46, '#415e32'],
    [...b(3.848, 0.849), 0.814, '#536334'],
    [...b(12.572, 0.832), 0.857, '#527237'],
    [...step.at(1.021, 0.471), 0.587, '#69792b'],
  ],
  bins: [
    [...east.at(13.534, 0.436), east.yaw, '#435042'],
    [...step.at(6.391, 0.445), step.yaw, '#354a5b'],
  ],
}
const boundary = guards(yard)
export default {
  homes: Object.keys(nuttersWalls),
  bounds: [-1826, 2590, -1755, 2649],
  walls: boundary.walls,
  solids: [...boundary.solids, ...bushes(yard)],
} satisfies PlacePlan
