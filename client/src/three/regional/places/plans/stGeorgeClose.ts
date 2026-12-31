import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// St George's, D10 B225. The church, noticeboard, entrance
// canopy and car park are pictured together on p. 5 of REACH Ely.
// The post stands just off the drive w486342748. Keep it and the
// approach to the church clear of the car park marking.
export const hall: Vec2 = [1680, -2250.7]
export const yaw = Math.atan2(7.5, 8.5)
export const at = frameAt(hall, yaw)
export const doorPost = at(0.601, 1.773)
export const notice: Vec2 = [1700.83, -2231.821]
export const front = -Math.atan2(2.7, 17.4)

export default {
  bounds: [1678, -2261, 1713, -2226],
  // TL4560 first return on the west green, then the slender tree in
  // the border left of the narthex door in the REACH photograph.
  trees: [
    [1685.384, -2230.985, 5.33, 3.811],
    [1706.804, -2232.06, 5.625, 2.939],
  ],
  solids: [
    ['post', plot(doorPost, yaw, 0.225, 0.225), 2.739],
    ['return', plot(at(4.343, 0.887), yaw, 0.343, 1.938), 2.983],
    ['notice', plot(notice, front, 1.673, 0.145), 1.959],
  ],
} satisfies PlacePlan
