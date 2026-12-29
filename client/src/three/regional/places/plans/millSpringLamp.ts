import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The column by No. 64, estimated 0.45 m inside the south kerb of w1530338643.
// N Chadwick, 16 February 2019. https://www.geograph.org.uk/photo/6544165
export const column: Vec2 = [1262.55, 387.93]
export const yaw = -Math.atan2(29, 45.6)
const corner = (u: number, v: number): Vec2 => [
  column[0] + u * Math.cos(yaw) + v * Math.sin(yaw),
  column[1] - u * Math.sin(yaw) + v * Math.cos(yaw),
]
const r = 0.137
export default {
  bounds: [1262, 385, 1265, 389],
  solids: [['lamp', [corner(-r, -r), corner(r, -r), corner(r, r), corner(-r, r)], 3]],
} satisfies PlacePlan
