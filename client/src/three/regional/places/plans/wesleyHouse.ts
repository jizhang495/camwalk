import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The clipped boundary runs between the two lawns, leaving the paths at
// either end clear. The Webb and Rank walks meet it on the west side.
export const clipped: Vec2[] = [
  [302.49, -533.08],
  [302.72, -555.7],
]

export default {
  bounds: [300, -582, 341, -530],
  walls: [['court', clipped, 0.76, 1.38]],
  // The 2017 site plan and the 5.33 m return in the EA 1 m survey agree
  // after the same 1–2 m eastward offset as the buildings. Species unknown.
  trees: [[306.47, -549.83, 5.33, 5.38]],
} satisfies PlacePlan
