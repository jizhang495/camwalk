import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, type Yard } from '../../yardPlan'

// The gables, ridge and projecting hall match the EA surface at this
// plot. Local +Z points from the house across the drive to Burnt Close.
export const origin: Vec2 = [-1743.781, 2660.171]
export const yaw = Math.atan2(9.8305, 1.83549)
export const base = 13.135
export const at = frameAt(origin, yaw)
export const width = 10.879,
  depth = 7.713,
  hall = 2.703,
  left = 2.552,
  right = 7.253
export const room = 7.714,
  garden = 11.176,
  end = 13.868,
  setback = 0.504
export const oakWalls = {
  w179424810: {
    corners: 8,
    ring: [
      at(0, 0),
      at(left, 0),
      at(left, hall),
      at(right, hall),
      at(right, 0),
      at(width, 0),
      at(width, -setback),
      at(end, -setback),
      at(end, -7.124),
      at(width, -7.124),
      at(width, -garden),
      at(room, -garden),
      at(room, -depth),
      at(0, -depth),
    ].flat(),
  },
}
export const gate = [at(4.235, 9.715), at(9.478, 9.439)]
export const drive = [
  at(4.118, 10.79),
  at(9.56, 10.347),
  at(9.56, 9.36),
  at(13.969, 6.365),
  at(13.969, -0.614),
  at(10.754, -0.614),
  at(10.754, 1.142),
  at(7.187, 1.142),
  at(7.187, 2.661),
  at(4.702, 2.661),
  at(4.702, 5.154),
  at(3.704, 5.679),
  at(3.704, 8.971),
  at(4.118, 9.421),
]
export const table = at(6.119, -25.173),
  farSeat = at(5.861, -24.087),
  nearSeat = at(5.668, -26.275)
const planks = '#896038'
export const yard: Yard = {
  paving: [
    {
      ring: [at(0.26, -7.626), at(0.26, -12.642), at(7.916, -12.642), at(7.916, -7.626)],
      finish: 'stone:#988462',
      y: 0.043,
    },
    {
      ring: [
        at(2.08, -12.642),
        at(1.46, -22.844),
        at(2.73, -27.454),
        at(7.702, -27.197),
        at(7.085, -23.006),
        at(5.653, -19.172),
        at(7.451, -12.642),
      ],
      finish: 'soil:#a17d5a',
      y: 0.018,
    },
  ],
  edges: [
    {
      kind: 'board',
      line: [at(-0.738, -1.665), at(-0.738, 3.29), at(-0.564, 10.091), gate[0]],
      height: 1.471,
      tint: planks,
    },
    {
      kind: 'board',
      line: [gate[1], at(13.915, 9.328), at(14.269, 5.132), at(14.269, -2.62)],
      height: 1.461,
      tint: planks,
    },
    {
      kind: 'privet',
      line: [at(1.583, 2.126), at(3.554, 2.243), at(3.576, 4.703)],
      height: 1.314,
      depth: 0.905,
      tint: '#395020',
    },
    {
      kind: 'hedge',
      line: [at(-0.682, -11.81), at(-0.573, -18.615), at(0.415, -25.542)],
      height: 1.887,
      depth: 0.998,
      tint: '#4f612f',
    },
    {
      kind: 'hedge',
      line: [at(10.885, -13.47), at(11.395, -19.481), at(10.602, -23.173)],
      height: 2.214,
      depth: 1.288,
      tint: '#425829',
    },
  ],
  shrubs: [
    [...at(0.932, 5.247), 2.951, '#4c5f2d'],
    [...at(0.36, 7.218), 1.83, '#50652d'],
    [...at(1.17, 2.68), 1.834, '#263f1b'],
    [...at(2.388, 1.53), 1.093, '#475521'],
    [...at(3.131, 6.982), 1.049, '#475724'],
    [...at(2.659, 9.321), 2.148, '#4a6528'],
    [...at(12.235, 8.503), 1.966, '#657b3b'],
    [...at(13.501, 7.518), 1.379, '#516630'],
    [...at(8.692, 0.866), 0.788, '#40542b'],
    [...at(9.754, 0.84), 0.714, '#354527'],
    [...at(7.825, -13.412), 1.017, '#5b7331'],
    [...at(8.668, -18.014), 2.98, '#55622d'],
    [...at(8.358, -19.746), 2.63, '#425625'],
    [...at(0.545, -15.972), 2.32, '#52611e'],
    [...at(0.718, -20.312), 1.419, '#405927'],
    [...at(1.253, -21.711), 1.148, '#3c4e2a'],
  ],
}
export default {
  homes: ['w179424810'],
  bounds: [-1774, 2641, -1728, 2666],
  walls: [...guards(yard).walls, ['gate', gate, 0.148, 1.335]],
  solids: [
    ...bushes(yard),
    ['post-left', plot(at(5.044, 3.873), yaw, 0.422, 0.421), 3.11],
    ['post-right', plot(at(6.809, 3.873), yaw, 0.422, 0.421), 3.11],
    ['table', plot(table, yaw, 1.543, 0.873), 0.808],
    ['bench', plot(nearSeat, yaw + 0.08, 1.694, 0.66), 0.936],
    ['chair', plot(farSeat, yaw - 0.08, 1.674, 0.67), 0.916],
  ],
  trees: [
    [...at(12.27, 8.167), 7.865, 4.415],
    [...at(10.997, -20.07), 11.634, 5.916],
    [...at(6.924, -28.938), 14.987, 7.284],
    [...at(1.169, -17.556), 5.385, 3.684],
  ],
} satisfies PlacePlan
