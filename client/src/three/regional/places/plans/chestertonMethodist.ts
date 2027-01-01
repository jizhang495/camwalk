import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// D10 B225, w135919631. Posts of the 2017 entrance canopy.
// https://3gcc.co.uk/project/chesterton-methodist-church/
// Origin at the first corner of the octagon facing the road.
export const origin: Vec2 = [1916.5, -1849.9]
export const yaw = -Math.atan2(4.3, 3.4)
export const at = frameAt(origin, yaw)
export const posts = [-4.81, -1.596, 1.418]
// The district view shows the low rail across the near lawn. Set it
// inside the footway on w4008145, clear of the approach to the canopy.
export const rail = [at(-19.131, 9.574), at(-8.992, 9.096)]

export default {
  bounds: [1896, -1861, 1919, -1847],
  walls: [['rail', rail, 0.118, 0.697]],
  solids: posts.flatMap((v, i) =>
    [-1, 1].map((s): NonNullable<PlacePlan['solids']>[number] => [
      'canopy-' + i + '-' + s,
      plot(at(-6.427 + s * 1.04, v), yaw, 0.092, 0.092),
      2.69,
    ])
  ),
} satisfies PlacePlan
