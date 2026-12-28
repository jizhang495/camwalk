import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// Trinity Hall from Garret Hostel Bridge, 22 February 2008.
// https://www.geograph.org.uk/photo/712555
// Keep the mapped seat n1772727938 and the low hedge w165737393. The tall
// hedge follows the south side of w151177822. The two later views show a
// broad evergreen group behind it and a tree on the Latham Lawn side.
// https://www.geograph.org.uk/photo/7790512 (16 July 2023)
// https://www.geograph.org.uk/photo/7734769 (24 March 2024)
// Positions, species and summer spread estimated from the bridge.
export const bench = { at: [-225.76, -189.43] as Vec2, yaw: -1.605, length: 2.37 }
export const lawnTree: Vec2 = [-221.21, -188.73]
export const shrubs: [at: Vec2, width: number, height: number, tint?: string][] = [
  [[-218.2, -154.3], 1.32, 3.25],
  [[-214.2, -154.57], 1.36, 3.55],
  [[-199.6, -155.2], 1.45, 3.88],
  [[-195.8, -155.43], 1.38, 3.71],
  // A spreading shrub terminates the clipped hedge near the river.
  [[-227.88, -180.14], 2.18, 4.26, '#597a36'],
  [[-225.76, -182.23], 1.56, 3.28, '#718945'],
  // Within the Fellows' Garden w104343249, clear of the bend and both
  // arms of w165737381. Leave the mapped riverside tree n1203886612 alone.
  [[-219.55, -172.56], 5.58, 8.55, '#788960'],
  [[-221.72, -170.63], 4.68, 6.72, '#62774c'],
  [[-217.2, -173.31], 3.96, 6.28, '#6e8659'],
  [[-212.43, -174.32], 2.74, 8.27, '#405e34'],
]
export default {
  bounds: [-232, -194, -194, -152],
  walls: [
    [
      'beech',
      [
        [-227.1, -180.24],
        [-209.72, -181.55],
      ],
      1.05,
      3.16,
    ],
    [
      'box',
      [
        [-219.48, -155.65],
        [-215.98, -155.83],
      ],
      1.2,
      1.2,
    ],
  ],
  solids: [
    ['seat', plot(bench.at, bench.yaw, bench.length, 0.53), 0.79],
    ['lawn-tree', plot(lawnTree, 0, 0.38, 0.38), 3.1],
    ...shrubs.map(([p, width, height], i): NonNullable<PlacePlan['solids']>[number] => [
      'shrub-' + i,
      plot(p, 0, 0.68 * width, 0.68 * width),
      height,
    ]),
  ],
} satisfies PlacePlan
