import type { Vec2 } from '../../../../geo'
import { solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { offset } from '../../yardPlan'

// D01 B620, the north face of w143469256. The edge of the court
// follows the service lane w586117615 then the two path segments
// w1561012765 and w1561012766 leading east from w3993085.
const wall: Vec2[] = [
  [-223.8, 534.5],
  [-239.8, 534.9],
]
export const at = (s: number, r: number) => offset(wall, s, r)

// The two low planted pots sit inside the western corner and clear
// of the two doors. Keep the riverside path open along its full width.
export const pots = [at(15.52, 2.24), at(15.72, 1.4)]
export default {
  bounds: [-241, 528, -223, 536],
  solids: solids.posts('pot', pots, 0.56, 0.86),
} satisfies PlacePlan
