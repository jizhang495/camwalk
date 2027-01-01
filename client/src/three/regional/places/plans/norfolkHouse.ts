import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { post } from '../../yardPlan'

// At Nos 57, 65 and 67. Leave the service lane open.
export const lamp: Vec2 = [1279.402, -76.118]
export const pole: Vec2 = [1298.054, -71.976]
export const permit: Vec2 = [1314.147, -69.231]
export const yaw = 2.91811605

export default {
  bounds: [1262, -81, 1315, -63],
  solids: [
    ['lamp', post(lamp, 0.17), 6.68],
    ['pole', post(pole, 0.074), 2.45],
    ['permit', post(permit, 0.083), 2.45],
  ],
} satisfies PlacePlan
