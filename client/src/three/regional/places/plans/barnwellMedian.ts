import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot, post, type Quad } from '../../yardPlan'

// The middle of the divided approach, between w4188083 and w9678055.
// Leave both the w3875385 turn and diagonal w598230404 service road open.
export const islands: [Vec2, Vec2][] = [
  [
    [2382.042, -1068.089],
    [2386.212, -1067.961],
  ],
  [
    [2395.561, -1067.452],
    [2399.778, -1067.182],
  ],
]
export const lamps: [Vec2, number][] = [
  [[2379.236, -1078.536], -0.118],
  [[2383.93, -1068.03], -0.038],
  [[2394.552, -1058.357], 3.129],
]
export const keepLeft: [Vec2, number][] = [
  [[2382.514, -1068.076], -1.602],
  [[2399.287, -1067.213], 1.507],
]

export default {
  bounds: [2377, -1082, 2402, -1056],
  solids: [
    ...lamps.map(([p], i): [string, Quad, number] => ['lamp-' + i, post(p, 0.19), 9.385]),
    ...keepLeft.map(([p, yaw], i): [string, Quad, number] => [
      'bollard-' + i,
      plot(p, yaw, 0.369, 0.266),
      1.095,
    ]),
  ],
} satisfies PlacePlan
