import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// From the south-west corner of w221605124. Keep the original mapped
// tree and the existing closed building outline in the courtyard.
export const yaw = Math.atan2(11.8, 14.8)
export const at = frameAt([1383.9, -1439.4], yaw)
export default {
  bounds: [1366, -1470, 1391, -1443],
  homes: ['w221605124'],
} satisfies PlacePlan
