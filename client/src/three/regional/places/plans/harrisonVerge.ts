import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { post } from '../../yardPlan'

// Metres east from the bend on w4235898, segment 10 in reverse.
// The April 2022 view shows the dark rail behind the southern walk.
// Keep the foot gate (w148114057), drive (w148114064) and the approach
// to w1205832464 open, including space for the turns into each.
export const yaw = Math.atan2(64, 190)
export const verge = frameAt([1055.5, 2032.8], yaw)
export const rails = [
  [verge(5.82, 5.7), verge(-2.5, 5.7)],
  [verge(31.5, 5.7), verge(9.17, 5.7), verge(9.17, 7.24)],
  [verge(73.85, 5.7), verge(37.25, 5.7)],
]
export const column = verge(25.1, 5.15)
export const disc = verge(12.15, 6.92)

export default {
  bounds: [1054, 2013, 1128, 2040],
  walls: rails.map((line, i) => ['rail-' + i, line, 0.082, 2.02]),
  solids: [
    ['column', post(column, 0.17), 6.02],
    ['disc', post(disc, 0.15), 3.34],
  ],
  // EA 1 m DSM above DTM. Stems and spread estimated from the crowns,
  // keeping the service lane and the space in front of the hall clear.
  trees: [
    [...verge(10.25, 14.7), 11.7, 13.3],
    [...verge(19.1, 9.49), 5.5, 5.2],
    [...verge(23.61, 8.02), 4.9, 4.2],
    [...verge(43.7, 12.12), 15, 13.6],
    [...verge(50.67, 9.97), 19.8, 10.4],
    [...verge(58.4, 10.32), 24.8, 17.8],
    [...verge(79.45, 8.64), 15.5, 7.8],
  ],
} satisfies PlacePlan
