import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameOf } from '../../solidSpans'
import { plot, post } from '../../yardPlan'
import { boundary } from './orchardPlay'

// D11 B013-S1. The school fence follows w191274823 down the west
// edge of the Wildflower Bank. Leave the whole spur w1434567161 clear
// in front of the closed gate between w594643454 and w594700030.
export const gate: Vec2 = [-79.84, -3307.81]
export const half = 0.924
export const north: Vec2[] = [
  boundary[2],
  [-92.74, -3364.19],
  [-88.25, -3356.46],
  [-82.22, -3342.1],
  [-79.58, -3326.22],
  [-78.65, -3312.24],
  [gate[0], gate[1] - half],
]
export const south: Vec2[] = [
  [gate[0], gate[1] + half],
  [-78.84, -3301.95],
  [-81.31, -3271.39],
  [-83.43, -3260.78],
  [-88.93, -3245.29],
]
export const board: Vec2 = [-70.91, -3315.025]
export const shelter: Vec2 = [-81.62, -3319.54]
export const lamp: Vec2 = [-80.68, -3316.52]
export const beds: [Vec2, number][] = [
  [[-89.66, -3313.44], 0.226],
  [[-94.35, -3301.43], 0.344],
  [[-101.66, -3284.1], -0.281],
]
// The entrance on the south wing faces the car park. Both posts
// sit inside the school grounds, well away from the public path.
const front = frameOf([-144.7, -3267.4], [-121.7, -3264.5])
export default {
  bounds: [-111, -3366, -66, -3244],
  walls: [
    ['north', north, 0.084, 1.86],
    ['south', south, 0.084, 1.795],
    ['gate', [south[0], north.at(-1)!], 0.22, 2.182],
  ],
  solids: [
    ['canopy-a', post(front(6.45 - 1.71, 3.064), 0.304), 2.776],
    ['canopy-b', post(front(6.45 + 1.71, 3.064), 0.304), 2.776],
    ['board', plot(board, Math.PI / 2, 1.116, 0.562), 0.968],
    ['shelter', plot(shelter, Math.PI / 2, 7.42, 1.94), 2.317],
    ['lamp', post(lamp, 0.126), 5.45],
    ...beds.map(([p, a], i): NonNullable<PlacePlan['solids']>[number] => [
      'bed-' + i,
      plot(p, a, 5.925, 2.175),
      0.979,
    ]),
  ],
  // Small crowns inside the school from EA TL4060 first returns.
  trees: [
    [-90.16, -3313.89, 3.65, 1.94],
    [-95.91, -3314.18, 3.16, 1.814],
    [-93.44, -3301.72, 3.85, 1.99],
    [-100.27, -3305.95, 4.16, 2.37],
    [-103.76, -3284.14, 3.38, 2.13],
  ],
} satisfies PlacePlan
