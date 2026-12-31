import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { post, type Quad } from '../../yardPlan'

// Two circular posts under the canopy on w127965053, on either side of the door.
const yaw = Math.atan2(-10, 9.6)
export const apron = (x: number, z: number): Vec2 => [
  1860 + x * Math.cos(yaw) + z * Math.sin(yaw),
  -2688.9 - x * Math.sin(yaw) + z * Math.cos(yaw),
]
export const posts = [6.12, 8.16]
export const setback = 1.02
export default {
  bounds: [1851, -2690, 1871, -2670],
  // Tall crown behind the low gable. EA first returns span about eight metres.
  trees: [[1903.53, -2700.87, 16.94, 8.34]],
  solids: posts.map((x, i): [string, Quad, number] => ['post-' + i, post(apron(x, setback), 0.093), 2.98]),
} satisfies PlacePlan
