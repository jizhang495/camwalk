import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// The w504711992 corner is the origin. Measure east along Newnham
// Croft Street and south on Derby Street, from the two surveyed walls.
export const yaw = Math.atan2(-1.8, 17.7)
const c = Math.cos(yaw),
  s = Math.sin(yaw)
export const at = (u: number, v: number): Vec2 => [-535.5 + c * u + s * v, 888.5 - s * u + c * v]

// Both 2024 views leave a break between groups at the shop door.
// Keep the outer lip of the tables inside the back of the pavement.
export const stands: [u: number, columns: number, tall: boolean][] = [
  [2.92, 4, true],
  [5.49, 4, true],
  [7.46, 2, false],
  [11.94, 3, false],
  [14.26, 4, false],
  [16.56, 3, false],
]

export default {
  bounds: [-538, 886, -516, 897],
  solids: stands.map(([u, n, tall], i) => [
    'produce-' + i,
    plot(at(u, -0.505), yaw, n * 0.625, 0.78),
    tall ? 1.49 : 1.17,
  ]),
} satisfies PlacePlan
