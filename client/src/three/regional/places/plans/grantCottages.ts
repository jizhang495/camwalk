import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { post } from '../../yardPlan'

// The front gardens of Grant Cottages are enclosed. Keep the corner
// hedge behind the pickets as they turn back down Burnt Close.
// https://www.geograph.org.uk/photo/6442061 and /photo/6835263
const at = frameAt([-1690.9, 2568.9], Math.atan2(2.1, -24.1))
export const wall = [at(0.192, 0.013), at(0.192, 2.412), at(5.253, 2.784)]
export const fence = [wall[2], at(14.35, 3.354), at(18.021, 3.366), at(19.514, 2.196), at(19.688, -0.009)]
export const east = [at(0.593, 2.113), at(4.256, 2.332)]
export const corner = [at(15.628, 2.578), at(17.728, 2.598), at(18.997, 1.696), at(19.018, 0.404)]
export const tree = at(10.817, 2.157)
export default {
  bounds: [-1712, 2562, -1689, 2571],
  walls: [
    ['wall', wall, 0.223, 0.604],
    ['pickets', fence, 0.103, 0.857],
    ['garden', east, 0.638, 1.148],
    ['corner', corner, 1.106, 2.942],
  ],
  solids: [['tree', post(tree, 0.232), 2.232]],
} satisfies PlacePlan
