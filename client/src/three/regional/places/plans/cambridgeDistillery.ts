import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// The point cloud shows a break in the beech near the drive of No. 24.
// John Sutton's view across the green shows the return towards the shop.
// https://www.geograph.org.uk/photo/7077248 and /5681489.
export const at = frameAt([-1584.1, 2659.6], Math.atan2(4.6, -7.2))
export const east = [at(-22.161, 2.319), at(-17.142, 2.357), at(-13.277, 2.436)]
export const west = [at(-9.132, -2.152), at(-9.076, 2.363), at(-4.073, 2.427)]
export default {
  bounds: [-1604, 2644, -1562, 2672],
  walls: [
    ['east', east, 1.059, 2.357],
    ['west', west, 1.018, 2.286],
  ],
} satisfies PlacePlan
