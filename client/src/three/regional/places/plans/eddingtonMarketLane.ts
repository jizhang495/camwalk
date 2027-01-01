import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// Full southern face of 2A including the passage. Keep the lane open
// from Market Square to Eddington Place west of the shop windows.
export const yaw = Math.atan2(1.4, 28.7)
const centres = (u: number): Vec2 => [
  -2051.6 + u * Math.cos(yaw) + 1.51 * Math.sin(yaw),
  -1602.6 - u * Math.sin(yaw) + 1.51 * Math.cos(yaw),
]
export const tables = [12.97, 15.44, 17.83, 20.38, 23.32, 25.83].map(centres)
const solids: NonNullable<PlacePlan['solids']> = tables.map((centre, i) => [
  'table' + i,
  plot(centre, yaw, 1.64, 0.69),
  0.84,
])
export default {
  bounds: [-2040, -1603, -2024, -1601],
  homes: ['w501347103'],
  ways: ['w1153597157'],
  solids,
} satisfies PlacePlan
