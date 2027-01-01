import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

export const front330 = [1618.4, 0, -3364.1, -Math.atan2(20.9, -21.6)] as const
export const portal = [-2.549, 0, 9.107, Math.atan2(7.945, 5.181)] as const
const yaw = front330[3],
  c = Math.cos(yaw),
  s = Math.sin(yaw)
const a = portal[3]
// The replacement hall projects past the three short edges of the
// older footprint. Only the closed glass box needs an extra solid.
const x = portal[0] + 4.7425 * Math.cos(a) - 1.585 * Math.sin(a)
const z = portal[2] - 4.7425 * Math.sin(a) - 1.585 * Math.cos(a)
export default {
  bounds: [1595, -3380, 1618, -3350],
  solids: [
    [
      'entrance',
      plot([front330[0] + x * c + z * s, front330[2] - x * s + z * c], yaw + a, 9.497, 3.398),
      9.932,
    ],
  ],
} satisfies PlacePlan
