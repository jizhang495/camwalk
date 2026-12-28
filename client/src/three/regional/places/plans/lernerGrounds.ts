import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// At the north end of the library drive. The first plane at [-591.5, -179.6]
// is already in the western canopy survey. Estimate its neighbours from the
// winter view of the west elevations of Lerner Court (Geograph 3922423).
export const lantern: Vec2 = [-591.1, -165.3]
const post = frameAt(lantern, 0)

export default {
  bounds: [-602, -187, -588, -146],
  trees: [
    [-591.4, -169.5, 10.2, 7.7, 'Platanus'],
    [-591.3, -163.1, 9.4, 6.4, 'Platanus'],
    [-591.2, -158.4, 9.2, 6, 'Platanus'],
    [-591.1, -152.7, 9.6, 6.1, 'Platanus'],
  ],
  solids: [['lamp', [post(-0.2, -0.2), post(0.2, -0.2), post(0.2, 0.2), post(-0.2, 0.2)], 3]],
} satisfies PlacePlan
