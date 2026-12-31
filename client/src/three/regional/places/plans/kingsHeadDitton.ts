import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// Along the Church Street façade of w211724201 from the lean-to to the
// south gable. +Z in this frame looks towards the churchyard.
export const origin: Vec2 = [3574.3, -1936.8]
export const yaw = -Math.atan2(11, 3.4)
export const at = frameAt(origin, yaw)
export const kerbside = [
  at(-1.12, 1.49),
  at(0.01, 1.29),
  at(4.32, 1.16),
  at(8.91, 0.974),
  at(11.65, 0.925),
  at(12.26, 0.77),
]
export default { bounds: [3571, -1939, 3579, -1924] } satisfies PlacePlan
