import type { PlacePlan } from '../../places'
import { solids, walkWalls } from '../../brunswickPlan'

// The narrow gardens of 1 to 10 Brunswick Walk, the high wall before No 1 and the posts and
// rails between the paved walk and Midsummer Common.
export default {
  bounds: [809, -539, 822, -468],
  walls: walkWalls,
  solids: solids.filter(([name]) => /^(porch|walk)/.test(name)),
} satisfies PlacePlan
