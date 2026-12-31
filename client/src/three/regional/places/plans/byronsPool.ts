import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// The gated sluice is separate from the permissive path on the south bank.
// The spillway itself is in the water mask. Canopy estimated from the
// August 2026 view and the dry margins of the EA TL4050 winter survey.
export default {
  bounds: [-1349, 3615, -1301, 3654],
  solids: [['sluice', plot([-1319.25, 3633], 0, 12.5, 6.3), 2.5]],
  trees: [
    [-1339.5, 3610.4, 14.6, 9.3],
    [-1336.8, 3625, 10.2, 7.9],
    [-1330.3, 3623.4, 8.4, 6.8],
    [-1341.3, 3629.3, 11.6, 9.2],
    [-1345.7, 3633.8, 8.6, 7.4],
    [-1311, 3628.1, 12.8, 9.7],
  ],
} satisfies PlacePlan
