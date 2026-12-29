import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// Parker’s Piece from Parkside. David Howard, 25 June 2023.
// https://www.geograph.org.uk/photo/7523208
// Metres along the row of mature trees towards East Road and then into
// the Piece. The long edge of the mapped meadow w808398886 gives the angle.
export const yaw = -Math.atan2(31.5, 50)
const c = Math.cos(yaw),
  s = Math.sin(yaw)
export const at = (along: number, out: number): Vec2 => [
  690.8 + c * along + s * out,
  10.1 - s * along + c * out,
]

// Estimated from the two visible bays. Pass in front of the existing
// trunks at [687.9, 8.3] and [695.9, 13.2]. Keep both ends open, clear
// of the corner path w898081906 and the cycleway w584422380.
export const rail = [at(-12.36, -0.78), at(12.76, -0.78)]
export const young: Vec2 = [688, 26]

export default {
  bounds: [664, -7, 732, 77],
  walls: [['meadow', rail, 0.15, 1.51]],
  trees: [[...young, 4.45, 2.85]],
  solids: [['stakes', plot(young, yaw, 1.07, 0.21), 1.85]],
} satisfies PlacePlan
