import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// Local axes run along the two wings of w27925538 at the entrance.
// The drive w223426061 runs through the forecourt at x 7.1.
export const yaw = Math.atan2(-9.5, 15.9)
export const court = frameAt([1299.4, -1468.2], yaw)
export const posts: Vec2[] = [
  [13.375, 2.186],
  [16.296, 1.328],
  [16.296, 5.067],
  [16.296, 7.634],
]
export const width = 0.403
export default {
  bounds: [1292, -1469, 1316, -1439],
  solids: posts.map(([x, z], i) => ['pier-' + i, plot(court(x, z), yaw, width, width), 2.403]),
} satisfies PlacePlan
