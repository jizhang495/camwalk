import type { PlacePlan } from '../../places'
import { yard } from '../../dollsCloseYard'
import { guards } from '../../yardPlan'

// The planted strip of Willow Walk and the service lane behind it. Its walls and gates
// stand in dollsClosePlan.ts, where the route planner finds them.
const closed = guards(yard)
export default {
  bounds: [675, -387, 806, -352],
  walls: closed.walls,
  solids: closed.solids,
} satisfies PlacePlan
