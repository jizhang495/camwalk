import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post } from '../../yardPlan'

// Eastbound A428 under Huntingdon Road. The deck crosses at a skew.
// Align the pier to the narrow gap between w139515835 and w316655586,
// leaving the westbound slip in the larger opening. Estimate the bearing
// lengths from the TL4060 DSM and David Smith's view, 12 September 2023.
// https://www.geograph.org.uk/photo/7652754
export const centre: [number, number] = [-2854.18, -3067.03]
export const yaw = 0.23906
const lower = frameAt(centre, yaw)
export const supports = [
  // Offset along the A428, offset across, length, width, base and cap.
  [-9.1, -16.8, 23.7, 3.5, 9.04, 14.39],
  [3.5, -0.07, 25.8, 0.88, 8.31, 14.42],
  [23.7, 26.8, 22.7, 3.4, 9.04, 14.14],
]
const solids: NonNullable<PlacePlan['solids']> = supports.map(([u, v, w, d], i) => [
  'support' + i,
  plot(lower(u, v), yaw, w, d),
  i === 1 ? 4.83 : 3.44,
  'ground',
])

// South tree belt beside the shared path. Keep the service access
// opposite clear. Only the southern crowns in the 2012 approach view
// still stand out in the newer survey.
// https://www.geograph.org.uk/photo/3185401
export const approachYaw = -Math.atan2(56, 69)
export const at = frameAt([-2886.1, -3091.6], approachYaw)
export const lamp = at(196, -1.37)
export const hedgeLine = [at(223, 15.1), at(199, 14.15), at(170, 14.3), at(140, 16.2)]
solids.push(['lamp', post(lamp, 0.23), 10.2])
export default {
  bounds: [-2883, -3087, -2668, -2912],
  solids,
  walls: [['south', hedgeLine, 1.2, 1.45]],
  trees: [
    [...at(141.3, 20.4), 8.9, 7.2],
    [...at(147.1, 19.6), 10.7, 9.1],
    [...at(152.5, 17.8), 8.2, 7.4],
    [...at(158, 18.7), 5.6, 6.2],
    [...at(164, 18.2), 5.2, 5.9],
    [...at(171.7, 17.4), 5.2, 6.2],
    [...at(178.8, 16.9), 9.2, 8.7],
    [...at(185.8, 15.2), 11.6, 10.1],
    [...at(191.5, 18.1), 9.5, 8.7],
    [...at(198.1, 17.2), 6.4, 6.8],
    [...at(204.5, 15.9), 8.8, 7.4],
    [...at(209.9, 18.5), 10.5, 9.7],
    [...at(215.4, 16.3), 7, 7.1],
    [...at(222.8, 17), 7.1, 6.5],
    [...at(228.4, 18.9), 8.6, 8.8],
    [...at(234.5, 18.2), 10.1, 8.7],
    [...at(239.2, 21.1), 10.7, 8.2],
  ],
} satisfies PlacePlan
