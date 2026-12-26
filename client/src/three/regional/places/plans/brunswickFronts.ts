import type { PlacePlan } from '../../places'
import { solids, walls } from '../../brunswickPlan'

// Front gardens of 39 to 71 Maids' Causeway. The walls, railings and steps are listed with the numbers
// of the houses in brunswickPlan.ts.
export default {
  bounds: [845, -462, 967, -433],
  walls,
  solids: solids.filter(([name]) => !/^(porch|walk)/.test(name)),
} satisfies PlacePlan
