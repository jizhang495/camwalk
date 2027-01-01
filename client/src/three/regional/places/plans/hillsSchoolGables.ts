import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// Surveyed adjoining houses with four brick gables. Keep the gap
// between the white posts and the edge of w566807935 clear.
export const southYaw = Math.atan2(11.8, -5)
const northYaw = Math.atan2(10, -3.9)
export const south = frameAt([1504.2, 2325.1], southYaw)
export const north = frameAt([1499.2, 2313.3], northYaw)
export const bays = [
  [2.957, 9.612, 2.051],
  [2.298, 8.113, 1.783],
]
export const depth = 0.594
export const posts = [-3.631, -0.073]
export const line = 11.519
export const fence = [south(posts[1], line), south(12.857, 11.807)]
export const screen = [south(1.252, 10.53), south(12.677, 10.812)]
export const boundary = [south(-3.782, 0.412), south(-3.88, 8.726)]
export const divide = [north(0.033, 1.557), north(0.06, 10.181)]

function bayBase(i: number, j: number) {
  const at = i === 0 ? south : north
  const x = bays[i][j]
  return plot(at(x, (depth - 0.062) / 2), i === 0 ? southYaw : northYaw, bays[i][2] * 2, depth + 0.062)
}

export default {
  homes: ['w178351602', 'w178351600'],
  bounds: [1494, 2298, 1519, 2332],
  solids: [
    ['south-bay', bayBase(0, 0), 6.657],
    ['inner-south', bayBase(0, 1), 6.657],
    ['inner-north', bayBase(1, 0), 6.657],
    ['north-bay', bayBase(1, 1), 6.657],
    ['south-post', plot(south(posts[0], line), southYaw, 0.226, 0.226), 1.378],
    ['north-post', plot(south(posts[1], line), southYaw, 0.226, 0.226), 1.378],
  ],
  walls: [
    ['drive-timber', fence, 0.102, 1.181],
    ['street-hedge', screen, 1.174, 2.244],
    ['south-hedge', boundary, 0.716, 1.892],
    ['divide', divide, 0.789, 0.873],
  ],
  trees: [
    [...south(-3.604, 9.821), 8.7, 6.8],
    [...north(8.632, 6.751), 11.1, 6.2],
  ],
} satisfies PlacePlan
