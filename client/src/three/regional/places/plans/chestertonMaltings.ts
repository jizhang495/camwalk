import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

export const maltings = { origin: [1404.3, -1493.1] as Vec2, yaw: Math.atan2(15.4, 18) }
export const cottage = { origin: [1425.9, -1472.2] as Vec2, yaw: Math.atan2(3.9, 4.6) }
export const pair = { origin: [1415.5, -1465.3] as Vec2, yaw: Math.atan2(5.2, 6.6) }
export const shop = frameAt(pair.origin, pair.yaw)
export const yard = frameAt(maltings.origin, maltings.yaw)
export const bollard = yard(18.454, 5.964)
export const front = frameAt(cottage.origin, cottage.yaw)

export default {
  bounds: [1415, -1508, 1444, -1463],
  homes: ['w131306512', 'w131306531', 'w131306522'],
  solids: [
    // Low brick enclosure seen from the opposite pavement. The 1 m
    // survey places the roof immediately beside the private drive.
    ['store', plot(front(16.563, 0.199), cottage.yaw, 4.528, 3.541), 2.392],
    ['return', plot(front(19.719, 1.783), cottage.yaw, 1.785, 0.301), 1.941],
    ['light', plot(bollard, 0, 0.164, 0.164), 0.881],
    ['leanTo', plot(shop(-0.787, -4.607), pair.yaw, 1.574, 4.169), 2.682],
    ['border', plot(shop(2.051, 1.121), pair.yaw, 4.096, 0.399), 1.117],
    ['westBay', plot(shop(2.098, 0.343), pair.yaw, 2.492, 0.702), 2.939],
    ['eastBay', plot(shop(6.302, 0.343), pair.yaw, 2.492, 0.702), 2.939],
    ['bay', plot(front(3.012, 0.334), cottage.yaw, 2.756, 0.684), 5.421],
  ],
} satisfies PlacePlan
