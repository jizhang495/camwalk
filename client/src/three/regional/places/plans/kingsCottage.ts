import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { post } from '../../yardPlan'

// Local x along the rendered front of w179316414, z out to High Street.
// John Sutton, March 2022 and Sandy Gerrard, April 2023, looking back
// from opposite ends of the rail. Keep the narrow footway outside it.
// https://www.geograph.org.uk/photo/7125292
// https://www.geograph.org.uk/photo/7512552
const at = frameAt([-1636, 2592.3], Math.atan2(-9.4, 4.2))
export const rail = [at(-0.025, 1.705), at(9.84, 1.388), at(13.46, 1.218)]
export const privet = [at(0.276, 1.219), at(5.045, 1.102), at(9.844, 0.906)]
export const topiary = [at(9.842, 0.906), at(13.41, 0.791)]
export const magnolia = at(12.972, 0.235)
export default {
  bounds: [-1640, 2592, -1627, 2609],
  walls: [
    ['rail', rail, 0.252, 1.013],
    ['privet', privet, 0.641, 1.288],
    ['topiary', topiary, 0.683, 1.206],
  ],
  solids: [['magnolia', post(magnolia, 0.28), 2.25]],
} satisfies PlacePlan
