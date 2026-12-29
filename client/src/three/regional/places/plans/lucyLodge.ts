import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post } from '../../yardPlan'

// Along w3994553 from p1 towards p2, then left into the lodge garden.
// Estimate from the two Lady Margaret Road views, 2021 and 2025.
// Keep w1587144784 across the drive and the stair approach w151911614
// clear. The latter starts at u14.60, reaching the steps at u13.39.
export const yaw = Math.atan2(8.6, -11.8)
const drive = frameAt([-458.8, -788.5], yaw)
export const at = (u: number, d: number) => drive(u, -d)

export const edge = [
  at(-2.24, 16.68),
  at(-1.45, 11.52),
  at(-0.61, 5.7),
  at(-0.34, 4.38),
  at(0.01, 3.93),
  at(0.55, 3.72),
  at(10.49, 3.72),
]
export const cheek = [at(10.49, 4.46), edge[6], at(12.26, 3.72)]
export const nameboard = at(0.3, 9.01)
export const facing = 1.36
export const mast = at(1.13, 6.19)
export const lamps = [at(1.87, 3.77), at(8.91, 3.77)]

export default {
  bounds: [-473, -795, -458, -772],
  walls: [
    ['edging', edge, 0.16, 0.32],
    ['cheek', cheek, 0.29, 1.4],
  ],
  solids: [
    ['board', plot(nameboard, facing, 1.83, 0.13), 2.52],
    ['pole', post(mast, 0.15), 8.96],
    ['street-lamp', post(lamps[0], 0.18), 5.56],
    ['gate-lamp', post(lamps[1], 0.18), 5.56],
  ],
  // EA first returns reach 8.07 m beside the south gable. The stem
  // beneath the crown is estimated. Retain the mapped tree by the steps.
  trees: [[-466.69, -774.86, 7.9, 6.5]],
} satisfies PlacePlan
