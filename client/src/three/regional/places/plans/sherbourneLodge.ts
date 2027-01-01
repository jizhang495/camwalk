import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// Sherbourne Lodge. Origin at the outer corner of the long garden elevation.
// The tree and furniture come from the operator's 24 December 2024
// photograph. Distances between furniture groups are approximate.
// https://sherbournelodge.co.uk/wp-content/uploads/Sherbourne_Lodge_Care_Home-30.jpg
export const yaw = Math.atan2(-11.7, 11.1)
export const at = frameAt([1933.6, -2339.4], yaw)
export const seats = [
  { x: 2.218, z: 2.059, angle: -0.06 },
  { x: 8.021, z: 2.416, angle: -0.249 },
  { x: 12.788, z: 3.116, angle: -0.746 },
]
export const boxes = [0.736, 3.571, 6.406, 9.241]

const seating = seats.flatMap(({ x, z, angle }, i): NonNullable<PlacePlan['solids']> => {
  const front = frameAt(at(x, z), yaw + angle)
  return [
    ['settee-' + i, plot(front(0, 0), yaw + angle, 2.344, 0.713), 0.819],
    ['table-' + i, plot(front(0, 1.269), yaw + angle, 1.012, 0.555), 0.388],
  ]
})

export default {
  bounds: [1923, -2342, 1975, -2316],
  solids: [...seating, ['planters', plot(at(4.988, 10.532), yaw, 9.452, 0.953), 0.752]],
  trees: [[...at(-0.573, 4.422), 8.812, 6.734]],
} satisfies PlacePlan
