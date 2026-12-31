import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// From No. 48's corner to the east end of No. 38 on Fen Ditton High Street.
// Both the stepped chimneys and pantiled outshut are visible from the memorial.
export const origin: Vec2 = [3582, -1919]
export const yaw = -Math.atan2(10.9, 21)
export const at = frameAt(origin, yaw)
export const pier: Vec2 = [-0.117, -1.371]
export default {
  bounds: [3576, -1929, 3605, -1905],
  homes: ['w677150663', 'w677150664', 'w677150665', 'w677150666', 'w677150667', 'w677150668'],
  solids: [['corner-pier', plot(at(...pier), yaw, 0.36, 0.398), 2.294]],
} satisfies PlacePlan
