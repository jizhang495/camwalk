import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// The willow stands between FP11 and the bank. Estimate its position
// from the leaf-off EA last returns and the view north of the bridge.
export const willow = { at: [-1013.2, 1755.8] as Vec2, h: 16, r: 8.35, girth: 0.5 }

export default {
  bounds: [-1025, 1705, -971, 1769],
  solids: [['willow', plot(willow.at, 0, 0.88, 0.88), 3]],
  // EA 1 m returns, opposite bank. Keep the three mapped stem positions
  // and the intervening crown above the scrub at the bend.
  trees: [
    [-968.3, 1731.8, 14.3, 11],
    [-986.8, 1754.7, 10.8, 8.4],
    [-998.2, 1775.7, 12.7, 10],
    [-1008.4, 1786.3, 14.6, 12],
  ],
} satisfies PlacePlan
