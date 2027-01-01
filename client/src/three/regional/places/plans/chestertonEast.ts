import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

export const flats = { origin: [1782.9, -1583.1] as Vec2, yaw: Math.atan2(3.7, 4.7) }
export const landing = frameAt(flats.origin, flats.yaw)
export const lane = [landing(5.72, 2.437), landing(5.058, 7.916)]

export const corner = { origin: [1796.8, -1588.8] as Vec2, yaw: Math.atan2(8.9, 11.1) }
export const garden = frameAt(corner.origin, corner.yaw)
export const stump = garden(-0.713, 6.556)

export const footpath = { origin: [1821.1, -1607] as Vec2, yaw: Math.atan2(9.3, 10.4) }
export const gate = frameAt(footpath.origin, footpath.yaw)
export const pathRail = [gate(13.07, 0.225), gate(12.518, 7.415)]
export const end = { origin: [1836.2, -1615.4] as Vec2, yaw: Math.atan2(3, 3.8) }
export const pair = { origin: [1840.4, -1622.8] as Vec2, yaw: Math.atan2(6.1, 7.7) }
export const steps = { origin: [1859.5, -1637.4] as Vec2, yaw: Math.atan2(7.9, 13.6) }
export const recess = frameAt(steps.origin, steps.yaw)
export const porchGarden = frameAt(end.origin, end.yaw)
export const endWall = [porchGarden(0.163, 1.307), porchGarden(0.163, 3.266)]

export default {
  bounds: [1781, -1644, 1872, -1575],
  homes: ['w135746513', 'w135746507', 'w135752230', 'w135752224', 'w135752226', 'w135756163'],
  walls: [
    ['lane', lane, 1.036, 1.289],
    ['rail', pathRail, 0.127, 0.779],
    ['wall', endWall, 0.255, 0.631],
  ],
  solids: [
    // The upper flat has its own private iron stair. Leave the ground
    // door beneath the landing visible through the gap below the deck.
    ['flight', plot(landing(5.141, 1.581), flats.yaw, 2.533, 0.973), 1.417],
    ['return', plot(landing(5.417, 0.551), flats.yaw, 1.991, 1.03), 2.74],
    ['landing', plot(landing(3.687, 0.551), flats.yaw, 1.49, 1.042), 2.74],
    ['border', plot(landing(1.57, 0.514), flats.yaw, 1.904, 0.805), 1.024],
    ['leanTo', plot(garden(-0.763, -1.506), corner.yaw, 1.547, 3.229), 2.161],
    ['pollard', plot(stump, corner.yaw, 0.568, 0.568), 4.24],
    ['privet', plot(landing(-0.977, 2.086), flats.yaw, 1.451, 2.384), 2.18],
    // The opening in the lower roof at 215 starts ahead of the mapped
    // line. Model the extra depth of the door and porch here as well.
    ['endPorch', plot(porchGarden(1.352, 0.631), end.yaw, 2.36, 1.261), 2.53],
    ['step', plot(porchGarden(6.341, -2.779), end.yaw, 3.024, 0.843), 3.794],
    ['smallPorch', plot(porchGarden(5.799, -1.77), end.yaw, 1.81, 1.203), 2.534],
    ['pairPorch', plot(porchGarden(12.792, -2.562), end.yaw, 3.806, 1.293), 2.534],
    ['endShrub', plot(porchGarden(3.696, 1.673), end.yaw, 0.997, 0.958), 1.451],
    ['flowering', plot(porchGarden(7.015, 1.051), end.yaw, 1.871, 1.043), 1.269],
    ['darkLeaves', plot(porchGarden(9.597, -1.034), end.yaw, 1.435, 1.372), 2.34],
    ['westPorch', plot(recess(1.352, 0.631), steps.yaw, 2.36, 1.261), 2.53],
    ['eastPorch', plot(recess(11.851, 0.646), steps.yaw, 3.806, 1.293), 2.534],
  ],
} satisfies PlacePlan
