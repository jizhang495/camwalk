import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameOf } from '../../solidSpans'
import { offset, plot, post } from '../../yardPlan'

// St Athanasios w143733426. N Chadwick, 26 June 2021, Geograph 7163664.
// Estimate the gates and piers from the east pavement and the 1 m EA survey.
// Metres south along w23911368 from Cherry Hinton Road, then west of the axis.
const axis: Vec2[] = [
  [1873.4, 1781.9],
  [1860.6, 1834],
]
export const grove = (s: number, west: number) => offset(axis, s, west)
export const rail = [grove(34.5, 5.12), grove(13.55, 5.12)]
export const wall: Vec2[] = [rail[1], grove(12.05, 5.15), [1864.8, 1791.05]]
export const turn: Vec2[] = [
  [1864.15, 1789.08],
  [1863.59, 1787.78],
]
export const gate = frameOf(wall[2], turn[0])
// Open the two leaves into the yard. The outer line of the 1.50 m flagged
// walk stays inside the hinges and then turns west to the east porch.
export const leaves = [-1, 1].map((s) => [gate(0.88 * s, 0), gate(0.97 * s, -0.86)])
export const board: Vec2 = [1859.65, 1788.97]
export const boardYaw = 1.81
// The clipped bed turns under the notice, leaving the diagonal path open.
export const hedge: Vec2[] = [
  [1861.05, 1789.75],
  [1861.57, 1788.55],
  [1861.22, 1788.01],
  [1859.65, 1787.55],
]
export const bronzeStem: Vec2 = [1835.88, 1780.7]
export const greenStem: Vec2 = [1854.75, 1785.26]
export const crossing = grove(11.33, 3.23)
export const direction = grove(8.6, 6.1)
const railYaw = Math.atan2(52.1, 12.8)
const gateYaw = Math.atan2(wall[2][1] - turn[0][1], turn[0][0] - wall[2][0])
export const piers = [
  { name: 'end', at: wall[0], yaw: railYaw, w: 0.24, h: 0.97 },
  { name: 'bend', at: wall[1], yaw: railYaw, w: 0.24, h: 0.97 },
  { name: 'south', at: wall[2], yaw: gateYaw, w: 0.28, h: 1.14 },
  { name: 'north', at: turn[0], yaw: gateYaw, w: 0.28, h: 1.14 },
]

type Wall = NonNullable<PlacePlan['walls']>[number]
type Solid = NonNullable<PlacePlan['solids']>[number]
export default {
  bounds: [1827, 1772, 1869, 1815],
  walls: [
    ['rail', rail, 0.05, 1.04],
    ['corner', wall, 0.2, 0.73],
    ['return', turn, 0.19, 0.34],
    ...leaves.map((line, i): Wall => ['leaf-' + i, line, 0.05, 0.99]),
    ['hedge', hedge, 1.03, 1.1],
  ],
  solids: [
    ...piers.map(({ name, at, yaw, w, h }): Solid => [name, plot(at, yaw, w, w), h]),
    ['notice', plot(board, boardYaw, 1.38, 0.12), 2.09],
    ['crossing', post(crossing, 0.13), 3.95],
    ['direction', post(direction, 0.09), 2.75],
    ['bronze-stem', post(bronzeStem, 0.52), 3],
    ['green-stem', post(greenStem, 0.3), 3],
  ],
} satisfies PlacePlan
