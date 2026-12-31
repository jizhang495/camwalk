import type { PlacePlan } from '../../places'
import { guards, parked, type Yard } from '../../yardPlan'

// Tylers, 45 Chieftain Way. Both cars at the rear face west,
// leaving the turn from w205959042 and all garage doors clear.
export const cars: Yard = {
  cars: [
    parked([280.757, -3454.168], [278.785, -3453.962], 4, 0.923),
    parked([281.042, -3451.75], [279.035, -3451.541], 6, 0.965),
  ],
}
export default {
  bounds: [116, -3466, 308, -3292],
  ...guards(cars),
} satisfies PlacePlan
