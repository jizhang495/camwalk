import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Edge 7 of the linked units at w36539923. The three pairs of entrances
// face the service yard in the negative Z direction.
export const origin: Vec2 = [1960.6, -3253.6]
export const turn = Math.atan2(-45.1, 37.6)

export default {
  bounds: [1968, -3280, 2030, -3212],
} satisfies PlacePlan
