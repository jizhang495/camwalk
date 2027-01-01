import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, post, type Yard } from '../../yardPlan'

// The 2018 Open Eco Homes case study documents Silver Grove. The
// surveyed ridge lies almost 4 m south of the middle of the mapped
// house. The porch breaks the north roof line beside the garage door.
export const origin: Vec2 = [-1784.537, 2652.547]
export const yaw = 2.972838
export const at = frameAt(origin, yaw)
export const width = 14.72,
  depth = 7.921,
  ridgeAt = 4.351
export const porch = { left: 2.953, right: 5.506, out: 1.889 }
const { left, right, out } = porch
export const silverGroveWalls = {
  w201629978: {
    corners: 4,
    ring: [
      at(0, 0),
      at(left, 0),
      at(left, out),
      at(right, out),
      at(right, 0),
      at(width, 0),
      at(width, -depth),
      at(0, -depth),
    ].flat(),
  },
}

// A paved drive joins the end of Nutters Close, leaving the full
// pavement at the turning head. The brick return carries the bin roof.
export const drive = [
  at(-1.989, 1.547),
  at(1.875, 1.307),
  at(3.048, 1.159),
  at(5.39, 1.213),
  at(6.481, 1.524),
  at(10.756, 1.311),
  at(11.104, -0.056),
  at(14.866, -0.056),
  at(14.891, -4.629),
  at(21.296, -4.629),
  at(21.235, 4.833),
  at(18.821, 8.636),
  at(18.627, 23.463),
  at(13.738, 23.473),
  at(13.838, 9.73),
  at(10.928, 7.384),
  at(7.081, 7.243),
  at(2.381, 7.001),
  at(-1.788, 5.389),
]
export const porchPath = [at(2.748, 1.825), at(5.707, 1.825), at(5.707, 2.914), at(2.748, 2.914)]
export const terrace = [
  at(-0.076, -7.887),
  at(14.135, -7.887),
  at(14.135, -9.326),
  at(10.63, -9.759),
  at(10.239, -11.197),
  at(2.704, -11.345),
  at(0.105, -10.397),
]
export const butt = [at(10.571, 0.366), at(0.503, -8.324), at(-0.134, 0.416)]
export const chairs = [at(7.802, -9.564), at(9.23, -9.564)]
export const table = at(8.516, -9.565)

export const yard: Yard = {
  edges: [
    {
      kind: 'palings',
      line: [at(-2.304, 1.402), at(-2.365, 7.091), at(5.169, 7.291)],
      height: 1.024,
      tint: '#735843',
    },
    {
      kind: 'privet',
      line: [at(-2.804, 2.381), at(-2.856, 9.491), at(3.582, 9.33)],
      height: 1.751,
      tint: '#49602f',
      depth: 0.839,
    },
    {
      kind: 'board',
      line: [at(21.331, -4.066), at(21.449, 4.824), at(19.366, 8.923), at(19.221, 20.234)],
      height: 1.701,
      tint: '#7b6b4d',
    },
    {
      kind: 'hedge',
      line: [at(12.963, 12.732), at(12.79, 19.246), at(9.324, 19.191)],
      height: 1.714,
      tint: '#496529',
    },
    { kind: 'board', line: [at(width, -4.162), at(15.215, -4.162)], height: 1.79, tint: '#785c3c' },
    {
      kind: 'privet',
      line: [at(14.934, -10.176), at(15.283, -16.279), at(13.997, -18.52)],
      height: 1.947,
      tint: '#375926',
    },
  ],
  bins: [
    [...at(15.751, -4.697), yaw, '#465347'],
    [...at(16.443, -4.697), yaw, '#42647e'],
    [...at(17.105, -4.697), yaw, '#37413f'],
  ],
  shrubs: [
    [...at(-0.949, 1.523), 1.055, '#668635'],
    [...at(0.611, 0.872), 1.154, '#647634'],
    [...at(1.393, 0.757), 0.864, '#7b8a31'],
    [...at(2.45, 1.457), 0.525, '#687834'],
    [...at(6.376, 0.828), 0.574, '#4e6c34'],
    [...at(7.174, 0.789), 0.737, '#76904e'],
    [...at(8.401, 0.724), 0.484, '#5e7b36'],
    [...at(9.773, 0.744), 0.658, '#49703a'],
    [...at(15.077, 0.537), 0.637, '#4e7138'],
    [...at(15.722, 0.288), 0.397, '#778348'],
    [...at(6.335, 9.484), 1.913, '#536524'],
    [...at(6.993, 8.48), 1.586, '#495731'],
    [...at(-0.858, -1.276), 1.426, '#67802e'],
    [...at(-0.836, -6.498), 1.155, '#506832'],
    [...at(0.644, -10.877), 0.864, '#5f7545'],
    [...at(1.868, -11.452), 0.671, '#5c683a'],
    [...at(4.243, -11.635), 0.462, '#7c883f'],
    [...at(7.406, -11.64), 0.397, '#637137'],
    [...at(11.971, -9.194), 0.688, '#648240'],
    [...at(13.877, -9.524), 1.026, '#506334'],
    [...at(3.888, -9.683), 1.66, '#425c21'],
  ],
}

export const canopy = { west: 21.234, east: 15.215, front: -4.125, back: -8.303, eaves: 2.207, ridge: 3.417 }
const { west, east, front, back, ridge } = canopy
const boundary = guards(yard)
export default {
  homes: ['w201629978'],
  bounds: [-1808, 2625, -1779, 2670],
  walls: boundary.walls,
  solids: [
    ...boundary.solids,
    ...bushes(yard),
    ['workshop', [at(17.635, front), at(west, front), at(west, back), at(17.635, back)], ridge],
    ['bin-bay', [at(east, front), at(east, back), at(east + 0.173, back), at(east + 0.173, front)], 2.213],
    [
      'bay-back',
      [at(east + 0.173, back), at(17.635, back), at(17.635, back + 0.152), at(east + 0.173, back + 0.152)],
      2.213,
    ],
    ...[4.346, 10.028].map((u, i): NonNullable<PlacePlan['solids']>[number] => [
      'oak-' + i,
      post(at(u, -9.145), 0.18),
      2.788,
    ]),
    ...butt.map((p, i): NonNullable<PlacePlan['solids']>[number] => ['water-' + i, post(p, 0.589), 1.242]),
    ...chairs.map((p, i): NonNullable<PlacePlan['solids']>[number] => [
      'chair-' + i,
      plot(p, yaw, 0.572, 0.602),
      0.951,
    ]),
    ['table', post(table, 0.78), 2.622],
  ],
  trees: [
    [...at(6.601, 8.86), 4.39, 3.613],
    [...at(18.613, 6.985), 3.244, 2.69],
    [...at(16.322, -12.47), 6.276, 4.731],
  ],
} satisfies PlacePlan
