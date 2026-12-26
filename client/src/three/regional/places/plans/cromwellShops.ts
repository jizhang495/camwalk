import { bayUnits, forecourt, forecourtSolids, gardenWall, willow } from '../../cromwellShopsPlan'
import type { PlacePlan } from '../../places'
import { guards, post } from '../../yardPlan'

// Forecourt of 23 to 33 Cromwell Road. See cromwellShops.ts and cromwellShopsPlan.ts for the sources.
const { walls, solids } = guards(forecourt)
export default {
  bounds: [1968, 212, 2010, 258],
  walls: [...walls, ['garden', gardenWall, 0.24, 0.8]],
  solids: [...forecourtSolids, ...bayUnits, ...solids, ['willow', post(willow, 0.4), 3]],
} satisfies PlacePlan
