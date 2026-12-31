import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// n2217004266, on the island opposite the Kings Head, w211724201.
// Local +Z faces the photographer in Geograph 7122663.
export const centre: Vec2 = [3569.39, -1920.07]
export const yaw = -0.517

export default {
  bounds: [3555, -1933, 3580, -1912],
  // Chains span four low posts. Leave the grass outside walkable.
  solids: [['chain', plot(centre, yaw, 2.11, 2.11), 0.94]],
} satisfies PlacePlan
