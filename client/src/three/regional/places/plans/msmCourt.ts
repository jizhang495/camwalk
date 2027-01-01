import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import type { Quad } from '../../yardPlan'

// Metres west along and north of the Materials Science labs from the
// corner of w269589749 at Philippa Fawcett Drive.
export const yaw = Math.atan2(12, -94)
export const court = frameAt([-2201.6, -613], yaw)

// The photograph shows four raised beds. The first is also legible at
// 8–14 m in the 2019 EA surface scan. Use the mapped grass for the rest.
export const beds: [string, Quad][] = [
  ['entry', [court(89.33, 8.1), court(83.18, 8.1), court(83.18, 13.32), court(90.93, 13.32)]],
  [
    'w164365692',
    [
      [-2290.1, -641.4],
      [-2282, -640.4],
      [-2281.4, -645.2],
      [-2291.1, -646.4],
    ],
  ],
  [
    'w164365690',
    [
      [-2291, -649.8],
      [-2280.6, -648.5],
      [-2279.9, -653.6],
      [-2291.8, -655.1],
    ],
  ],
  [
    'w164365693',
    [
      [-2292.3, -658.9],
      [-2279.4, -657.3],
      [-2278.8, -662.1],
      [-2293.4, -664],
    ],
  ],
]

export default {
  bounds: [-2304, -672, -2260, -621],
  solids: beds.map(([name, q]) => [name, q, 0.96]),
  trees: [
    [...court(84.03, 10.26), 6.48, 3.43],
    [...court(86.12, 19.45), 8.38, 4.36],
  ],
} satisfies PlacePlan
