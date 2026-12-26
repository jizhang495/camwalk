import type { PlacePlan } from '../../places'
import { shopSolids, shopWalls } from '../../vineryShopPlan'

// Red forecourt of the shop and the salon at 4 Vinery Way, with the flat rooms behind the shop.
// See vineryShop.ts for the sources.
export default {
  bounds: [2444, 269, 2461, 292],
  walls: shopWalls,
  solids: shopSolids,
} satisfies PlacePlan
