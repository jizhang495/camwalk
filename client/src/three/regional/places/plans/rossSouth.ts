import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import type { Bed, Sign } from '../../rossRoad'
import { wayFrame, type Edge } from '../../sturtonEdges'

// Ross Street from Mill Road to St Philip's Road: its kerbs and marks, the planted bed that
// narrows it at the crossing, the trees there and the pierced wall beside 62.
// ../rossSouth.ts draws them. The homes, cars, poles and lamps are in streets/w143755562.ts.
//
// The mapped line runs 0.7 m west of the middle between the fronts, so the east kerb stands
// further from it than the west one. Both gardens keep 1 to 1.9 m.
const points: Vec2[] = [
  [2017.1, 757.5],
  [2017.7, 742.6],
  [2067.9, 609.8],
  [2082.8, 569.6],
]
const frame = wayFrame(points)
/** Metres from Mill Road and to the right of the mapped line, which is the east side. */
export const on = (s: number, r: number) => frame(s, r).at
/** Where the street meets the cycle track at St Philip's Road. */
export const end = 199.7
export const west: Edge = [
  [0, 2.95, 4.43],
  [14, 2.95, 4.43],
  [24, 2.75, 4.5],
  [196.5, 2.75, 4.5],
  [end, 2.95, 4.43],
]
export const east: Edge = [
  [0, 2.95, 4.43],
  // Dutch's Corner and the brick screen of its car park stand on the mapped pavement.
  [9.5, 2.95, 4.43],
  [12.6, 2.4, 4.43],
  [12.9, 2.4, 3.4],
  [26.1, 2.6, 3.6],
  [26.4, 2.7, 3.72],
  [32, 2.75, 3.73],
  [32.4, 2.78, 4.43],
  [36, 2.95, 4.43],
  // The garden walls of Holland Place stand nearer to the road.
  [56, 2.95, 4.43],
  [63, 3.45, 4.92],
  [196, 3.45, 4.92],
  [end, 2.95, 4.43],
]
/** How far the marks of a bay run on over the kerb. */
export const onto = 0.4
/** Marked bays, half on the pavement. Their ends are estimates. */
export const bays: [side: -1 | 1, from: number, to: number][] = [
  [-1, 28, 186.5],
  [1, 44, 185.5],
]
/** Double yellow lines at the mouth of Mill Road and of Holland Place. */
export const lines: [side: -1 | 1, from: number, to: number][] = [
  [-1, 5.2, 27],
  [1, 5.2, 32.6],
  [1, 39.8, 43],
]

/** Planted bed before 59. Its kerb leaves one lane. Length and depth are estimates. */
export const bed: Bed = [on(187.5, -2.8), on(189.3, -0.95), on(195.4, -0.95), on(197, -2.8)]
// Round the trunk of the tree in St Philip's Road, between its two lanes.
const [u, v]: Vec2 = [0.957, 0.29]
const isle = (a: number, b: number): Vec2 => [2075.4 + u * a - v * b, 565.35 + v * a + u * b]
export const island: Bed = [isle(-1.7, -0.62), isle(1.7, -0.62), isle(1.7, 0.62), isle(-1.7, 0.62)]
/** Pears with white flowers in April. The first two are measured in the height survey, the third is an estimate. */
export const trees: { at: Vec2; h: number; r: number; girth: number; clear: number }[] = [
  { at: isle(0, 0), h: 8.4, r: 3, girth: 0.15, clear: 2.5 },
  { at: [2092.3, 573.2], h: 8.4, r: 2.8, girth: 0.15, clear: 2.6 },
  { at: on(192.6, -1.95), h: 10.6, r: 3.9, girth: 0.21, clear: 2.7 },
]
const toward = ([x, z]: Vec2, [a, b]: Vec2) => Math.atan2(a - x, b - z)
const north = toward(on(190, 0), on(194, 0))
export const bollards: Vec2[] = [on(190, -1.2), on(197.9, 4.95), on(197.6, -3.1)]
/** No entry from the crossing, except for cycles. */
export const signs: Sign[] = [
  { at: on(195.1, -1.35), yaw: north, kind: 'no entry' },
  { at: on(198.3, 4.75), yaw: north, kind: 'no entry' },
  { at: on(20.4, -3.25), yaw: north + Math.PI, kind: 'cycles' },
]
/** White wall of blocks with a pierced course round the front garden of 62, open at its door. */
export const screen: Vec2[] = [on(195.4, 5.25), on(197.6, 5.25), on(197.75, 6.85)]

/** Large laurel in the front gardens of 58 and 60, by order from the corner in the pictures. */
export const laurel = { at: on(188.2, 6.05), wide: 1.8, high: 2.9 }

const square = ([x, z]: Vec2, half: number): Bed => [
  [x - half, z - half],
  [x + half, z - half],
  [x + half, z + half],
  [x - half, z + half],
]
export default {
  bounds: [2012, 561, 2097, 754],
  ways: ['w143755562'],
  kerbs: { w143755562: { [-1]: west, 1: east } },
  onto,
  walls: [['screen', screen, 0.12, 1.05]],
  solids: [
    ['laurel', square(laurel.at, 0.55), 2.4],
    ['bed', bed, 0.7],
    ['island', island, 0.7],
    ...trees.map(({ at }, i): [string, Bed, number] => ['trunk-' + i, square(at, 0.2), 4]),
    ...[...bollards, ...signs.map((s) => s.at)].map((at, i): [string, Bed, number] => [
      'post-' + i,
      square(at, 0.09),
      1,
    ]),
  ],
} satisfies PlacePlan
