import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// D06 B784-01. The 2024 east elevation faces the service road.
// U follows mapped edge 6 north, V points out into the forecourt.
// Leave w1510224402 open between the timber props. The leftmost
// planter stands further south than in the completion photograph.
// https://sportscentre.perse.co.uk/
export const yaw = Math.atan2(13.1, -3.6)
export const at = frameAt([1311.2, 2687.6], yaw)
export const supports: Vec2[] = [
  [-1.68, 5.79],
  [3.21, 3.72],
  [8.96, 6.68],
]
export const tubs: Vec2[] = [
  [-2.62, 8.62],
  [8.86, 8.75],
  [16.69, 8.75],
]
export const rail = [at(14.89, 7.31), at(18.06, 7.25), at(19.14, 7.23)]
export const lamp = at(18.87, 8.28)
export const racks: Vec2[] = [
  [0.81, 2.47],
  [1.92, 2.47],
  [9.54, 2.28],
  [10.65, 2.28],
]
export default {
  bounds: [1304, 2655, 1324, 2693],
  trees: tubs.map(([u, v], i): [number, number, number, number] => [...at(u, v), [5.71, 6.18, 5.84][i], 1.54]),
  solids: [
    ...supports.map(([u, v], i): [string, ReturnType<typeof plot>, number] => [
      'prop-' + i,
      plot(at(u, v), yaw, 0.62, 0.28),
      3.61,
    ]),
    ...tubs.map(([u, v], i): [string, ReturnType<typeof plot>, number] => [
      'tub-' + i,
      plot(at(u, v), yaw, 1.69, 1.23),
      0.87,
    ]),
    ['column', plot(lamp, 0, 0.17, 0.17), 5.86],
    ...racks.map(([u, v], i): [string, ReturnType<typeof plot>, number] => [
      'stand-' + i,
      plot(at(u, v), yaw, 0.079, 0.87),
      0.84,
    ]),
  ],
  walls: [['side-rail', rail, 0.052, 1.17]],
} satisfies PlacePlan
