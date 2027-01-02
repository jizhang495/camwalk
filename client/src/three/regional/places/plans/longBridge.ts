import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { offset, post } from '../../yardPlan'

// East from the parapet of the railway bridge. End the timber well before
// the service entrance and keep w117314074 and w49200359 clear of posts.
export const axis: Vec2[] = [
  [914.7, 2713.6],
  [990.1, 2723],
  [1069.8, 2732.1],
]
export const join = Math.hypot(75.4, 9.4)
export const end = join + Math.hypot(79.7, 9.1)
export const yaw = Math.atan2(-9.4, 75.4)
export const at = (s: number, r: number) => offset(axis, s, r)
export const lamps = [
  at(29.53, -8.925),
  at(55.61, -8.945),
  at(91.06, -9.029),
  at(126.61, -9.04),
  at(41.56, 7.14),
  at(83.25, 7.23),
  at(118.51, 7.092),
]
export const timber = [
  [
    at(1.62, -9.14),
    at(27.62, -9.19),
    at(50.57, -9.277),
    at(75.1, -9.268),
    at(100.37, -9.24),
    at(117.31, -9.32),
  ],
  [at(1.37, 7.642), at(29.43, 7.51), at(56.79, 7.43), at(76.36, 7.42), at(98.61, 7.64), at(124.36, 7.41)],
]
export const fringe = [
  [at(138.08, 9), at(120.34, 9.43), at(106.09, 9.09), at(93.06, 9.08)],
  [at(93.06, 9.08), at(69.81, 9.53), at(56.76, 9.23), at(43.09, 9.03)],
  [at(43.09, 9.03), at(27.54, 9.64), at(14.63, 9.33), at(8.77, 9.04)],
  [at(7.83, -10.41), at(14.38, -10.32), at(20.94, -10.47)],
  [at(25.84, -10.51), at(36.44, -10.79), at(57.14, -10.35)],
]
const way = 'w27048415'
export default {
  bounds: [914, 2702, 1064, 2742],
  ways: [way],
  unraised: [way],
  kerbs: {
    [way]: {
      [-1]: [
        [0, 4, 8.78],
        [4, 4.38, 8.78],
        [26.45, 4.38, 8.78],
        [45.69, 4, 8.78],
        [end, 4, 8.78],
      ],
      1: [
        [0, 4, 7.07],
        [end, 4, 7.07],
      ],
    },
  },
  walls: [
    ...timber.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['rail-' + i, line, 0.23, 1.163]),
    ...fringe.map((line, i): NonNullable<PlacePlan['walls']>[number] => [
      'wood-' + i,
      line,
      1.94,
      i > 2 ? 1.22 : 2.8,
    ]),
  ],
  solids: lamps.map((p, i): NonNullable<PlacePlan['solids']>[number] => ['lamp-' + i, post(p, 0.18), 8.37]),
  // The high crowns are behind the southern rail. Leave the west end
  // clear of the railway and the far end open at the service lane.
  trees: [
    [...at(6.87, -10.37), 10.89, 7.58],
    [...at(11.41, -10.67), 9.8, 6.86],
    [...at(17.83, -12.43), 11.27, 7.5],
    [...at(24.57, -11.34), 12.49, 8.72],
    [...at(32.13, -11.94), 11.87, 8.87],
    [...at(44.41, -12.31), 13.92, 9.53],
    [...at(50.69, -11.54), 9.96, 6.81],
    [...at(65.18, -12.44), 7.93, 6.12],
    [...at(102.56, -13.27), 8.46, 7.23],
    [...at(116.84, -11.1), 9.84, 7.47],
    [...at(127.74, -11.12), 6.41, 5.13],
    [...at(142.4, -11.19), 6.39, 5.27],
    [...at(14.56, 10.02), 10.19, 8.27],
    [...at(22.57, 11.96), 14.28, 10.02],
    [...at(25.77, 10.76), 12.17, 9.04],
    [...at(34.44, 11.33), 9.76, 8.27],
    [...at(56.54, 10.58), 12.66, 8.39],
    [...at(65.48, 11.74), 11.77, 9.19],
    [...at(73.86, 11.19), 14.56, 9.54],
    [...at(85.47, 11.58), 14.83, 9.56],
    [...at(103.79, 11.37), 9.7, 8.75],
    [...at(129.84, 10.64), 9.28, 7.12],
  ],
} satisfies PlacePlan
