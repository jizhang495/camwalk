import type { PlacePlan } from '../../places'
import { spiky, yard } from '../../dollsCloseYard'
import { guards, plot } from '../../yardPlan'

// The planted strip of Willow Walk and the service lane behind it. Its walls and gates
// stand in dollsClosePlan.ts, where the route planner finds them.
const closed = guards(yard)
export default {
  bounds: [675, -387, 806, -352],
  walls: closed.walls,
  solids: [...closed.solids, ['spiky-plant', plot(spiky, 0.0743, 0.85, 0.55), 0.95]],
} satisfies PlacePlan
