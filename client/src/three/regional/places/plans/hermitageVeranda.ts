import { solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { frameOf } from '../../solidSpans'

// The straight garden wall of The Hermitage, w27090727, and the four
// columns described by Historic England (1320391). The lower TL4055
// returns drop from the house to the canopy over roughly 1.3 m.
export const at = frameOf([-279.7, 385.4], [-269.2, 377.6])
export const columns = [-0.198, 0.856, 3.225, 5.971]
export const depth = 1.28

export default {
  bounds: [-275, 373, -261, 384],
  solids: solids.posts(
    'veranda',
    columns.map((x) => at(x, depth)),
    0.26,
    3.57
  ),
} satisfies PlacePlan
