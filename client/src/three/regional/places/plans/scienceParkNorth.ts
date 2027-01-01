import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, parked, plot, post, type Quad } from '../../yardPlan'

// The 1989 building and its newer neighbour use adjacent drives and
// have different frontages. The 296 entrance faces back towards them.
export const atrium = [1713.9, 0, -3620.5, Math.atan2(20.7, 15.3)] as const
export const rear = [1681.4, 0, -3676.2, Math.atan2(-14.3, -10.6)] as const
export const porch = [1682.9, 0, -3585.8, Math.atan2(14.5, 10.6)] as const
export const forecourt = [1683, 0, -3693.4, Math.atan2(-24.2, 31.6)] as const
const map = ([X, , Z, yaw]: readonly number[], x: number, z: number): Vec2 => [
  X + x * Math.cos(yaw) + z * Math.sin(yaw),
  Z - x * Math.sin(yaw) + z * Math.cos(yaw),
]
export const blocks = [1.784, 5.78, 9.776, 13.77, 17.766, 21.762, 25.758, 29.754, 33.75, 37.746]
export const columns = [-14.78, -0.645]
export const doubles = [1.856, -10.536, -27.081]
export const lamps = [3.82, 11.81, 35.99]
export const rails = Array.from({ length: 12 }, (_, i) => -1.741 - i * 1.54)
export const stair = [4.53, 8.36, 1.942] as const
export const yard = {
  cars: [
    parked(map(forecourt, 44.341, -2.388), map(forecourt, 41.698, -2.388), 2, 0.962),
    parked(map(forecourt, 44.321, -13.849), map(forecourt, 41.618, -13.849), 6, 0.992),
  ],
}
export default {
  bounds: [1653, -3695, 1742, -3576],
  solids: [
    ...guards(yard).solids,
    ...doubles.map((z, i): [string, Quad, number] => ['double-' + i, post(map(rear, 32.363, z), 0.251), 7.145]),
    ...columns.map((x, i): [string, Quad, number] => ['pier-' + i, post(map(atrium, x, 32.04), 0.322), 7.012]),
    [
      'stair',
      plot(map(porch, (stair[0] + stair[1]) / 2, stair[2] / 2), porch[3], stair[1] - stair[0], stair[2]),
      6.218,
    ],
    ...blocks.map((x, i): [string, Quad, number] => [
      'cube-' + i,
      post(map(forecourt, x, 1.281), 0.438),
      0.475,
    ]),
    ...lamps.map((x, i): [string, Quad, number] => ['lamp-' + i, post(map(forecourt, x, 1.432), 0.133), 4.252]),
    ...rails.map((z, i): [string, Quad, number] => ['post-' + i, post(map(forecourt, 40.93, z), 0.116), 1.066]),
  ],
  trees: [
    [...map(atrium, 18.315, 11.876), 6.967, 9.641, 'Cedrus'],
    [...map(atrium, 14.513, 6.263), 5.59, 5.79, 'Acer'],
    [...map(atrium, -10.64, 35.83), 14.219, 13.899, 'Acer'],
    [...map(porch, -6.32, 5.44), 9.731, 5.571, 'Pinus'],
  ],
} satisfies PlacePlan
