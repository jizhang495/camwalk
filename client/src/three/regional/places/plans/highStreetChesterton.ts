import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// w135746512, street data on High Street. Put the service boxes
// on the plot side of the flags and leave both door paths clear.
export const yaw = Math.atan2(6.8, 16)
const front = frameAt([1733.2, -1559.8], yaw)
export const pillar = front(1.858, 6.695)
export const vents = front(3.451, 6.681)
export const bin = front(6.493, 6.607)

// w430102096. The photograph suggests a wider verge than the map
// permits. Keep the street plate in the grass behind the entrance
// wing, clear of the footway round the corner from High Street.
export const sideYaw = Math.atan2(-1.6, -4.1)
export const close = frameAt([1706, -1528.6], sideYaw)
export const plate = close(-2.125, -11.831)
export const tilt = 2.843

export default {
  bounds: [1709, -1557, 1743, -1512],
  solids: [
    ['pillar', plot(pillar, yaw, 0.431, 0.354), 1.028],
    ['vents', plot(vents, yaw, 1.158, 0.398), 1.057],
    ['bin', plot(bin, yaw, 0.602, 0.639), 1.033],
    ['plate', plot(plate, tilt, 1.312, 0.084), 0.863],
    ['hedge', plot(close(-1.827, -13.693), sideYaw, 1.807, 2.89), 1.934],
  ],
} satisfies PlacePlan
