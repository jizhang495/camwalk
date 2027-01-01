import type { OpenFloor } from '../../homePlan'
import type { PlacePlan } from '../../places'
import { plot, post } from '../../yardPlan'
import { axis, type Range } from './ansteyFarm'

// No. 18. X points north along the old inn and Z faces High Street.
// The old outline misses the south wall and puts the projecting Georgian
// corner in the middle of the lane-side dining room.
export const inn = axis([-325.9, 3031.6], 1.396124)
const p = inn.at
export const tavern: Range = [-2.19, 11.52, -3.61, 2.59]
export const lean: Range = [tavern[0], 2.62, -4.97, tavern[2]]
export const wing: Range = [tavern[1], 17.92, 1.976, 7.564]
export const bay: Range = [10.816, wing[0], tavern[3], 7.01]
export const stair: Range = [3.468, 6.125, -5.82, tavern[2]]
export const range: Range = [7.911, 10.997, -6.326, tavern[2]]
export const stores: Range = [5.106, wing[0], -11.683, tavern[2]]
export const rear: Range = [9.311, 14.688, -14.081, stores[2]]
export const lobby: Range = [wing[0], wing[1], -12.693, wing[2]]

const parts = [tavern, lean, wing, bay, stair, range, stores, rear, lobby]
export const soleDuckGround = new Map<string, OpenFloor>([
  [
    'w178831293',
    {
      solid: parts.map(([l, r, b, f]) => plot(p((l + r) / 2, (b + f) / 2), inn.yaw, r - l, f - b)),
      walks: [],
      ceilings: [],
    },
  ],
])

// The two former street doors are shut. The approach turns the north
// corner, following the gap in the hedge to the lower entrance range.
export const garden = [p(-6.805, -5.151), p(-6.671, 1.96), p(-4.76, 2.766), p(-2.48, 2.766)]
export const fence = [p(-6.78, -5.517), p(-2.122, -5.407)]
export const privet = [p(18.538, 7.414), p(18.477, 4.088), p(18.813, 2.674)]
export const drive = [p(19.614, -8.308), p(19.921, -13.248)]
export const sign = p(-4.832, 7.19),
  lamp = p(-2.87, 7.302),
  marker = p(-6.204, 6.557)
export const board = p(22.355, 8.106)
export const turn = [p(22.441, 7.521), p(24.517, 6.881), p(27.123, 5.993), p(29.093, 4.447)]
export default {
  bounds: [-336, 3003, -309, 3042],
  // Sparse leaf-off returns behind the south hip and on the north drive.
  // The operator's photograph and the 2025 appraisal show the crowns.
  trees: [
    [...p(2.56, -14.55), 13.16, 9.6],
    [...p(25.66, -1.77), 6.13, 5.9],
  ],
  walls: [
    ['front', garden, 0.751, 0.627],
    ['fence', fence, 0.146, 1.646],
    ['privet', privet, 0.815, 0.773],
    ['drive', drive, 0.765, 0.796],
    ['turn', turn, 0.917, 1.026],
  ],
  solids: [
    ['lamp', post(lamp, 0.179), 11.17],
    ['sign', plot(sign, inn.yaw, 0.253, 0.256), 4.837],
    ['bollard', post(marker, 0.215), 0.925],
    ['menu', plot(board, inn.yaw + 0.314, 0.282, 0.591), 1.092],
  ],
} satisfies PlacePlan
