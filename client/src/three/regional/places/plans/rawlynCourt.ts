import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { wayFrame, type Edge } from '../../sturtonEdges'
import { bushes, guards, parked, plot, type Yard } from '../../yardPlan'

// Local +Z points out of a building. Metres along the door elevation of
// Rawlyn Court and along the western face of Kensington Court respectively.
function frame([x, z]: Vec2, dx: number, dz: number) {
  const d = Math.hypot(dx, dz),
    c = dx / d,
    s = dz / d
  return (u: number, v: number): Vec2 => [x + c * u - s * v, z + s * u + c * v]
}
export const raw = frame([2920.6, -859.8], 6.3, -1)
export const ken = frame([2877, -890.7], 4.4, 21.8)
export const landing = 4.481
export const posts = [8.117, 10.218]
export const rail = [raw(9.566, 3.887), raw(9.373, 10.937)]
export const flank = [raw(12.619, 4.767), raw(13.201, 10.612)]
export const bollards = [raw(6.024, 3.982), raw(4.596, 11.384)]
// The low row seen looking down the drive has a continuous roof. The EA
// 1 m scan puts the western eave about 23 m back from the main elevation.
export const garage = {
  at: ken(28.214, -25.231),
  yaw: Math.atan2(-21.8, 4.4) - 0.084,
  width: 9.724,
  depth: 4.783,
}

// w3752190 runs south from Newmarket Road. The northwest corner of
// Kensington Court is only 1.53 m left of the centre line at 49.44 m.
// The 2019 EA DTM crossfall at the bend shifts the trough 2–3 m west.
// Keep the original centre line and taper around that corner.
export const close = 'w3752190'
const on = wayFrame([
  [2882.1, -939.9],
  [2872.5, -868.8],
])
export const way = (s: number, r: number): Vec2 => on(s, r).at
export const east: Edge = [
  [0, 2.95, 4.43],
  [34, 2.95, 4.43],
  [40, 2.07, 3.55],
  [46, 1.14, 2.411],
  [49.44, 1.018, 1.463],
  [53.6, 1.043, 2.976],
  [61, 1.085, 5.586],
  [65, 1.211, 6.95],
  [67, 1.75, 7.623],
  [68.5, 2.714, 8.148],
  [69.85, 4.569, 8.61],
  [71.76, 7.83, 9.485],
]
export const west: Edge = [
  [0, 2.95, 4.43],
  [34, 2.95, 4.43],
  [40, 3.83, 5.31],
  [46, 4.76, 6.24],
  [49.44, 4.882, 6.362],
  [55, 4.87, 6.35],
  [65, 4.726, 6.206],
  [71.76, 4.726, 6.206],
]
// Short lengths of timber on pale concrete feet inside the parking verge.
export const rails = [
  [53.128, 1.539, 55.603, 1.576],
  [56.2, 1.604, 58.263, 1.622],
  [58.82, 1.633, 60.943, 1.651],
  [62.124, 1.756, 64.868, 1.796],
  [65.993, 2.121, 68.174, 3.189],
  [69.056, 4.406, 69.983, 6.371],
].map(([s, a, t, b]) => [way(s, -a), way(t, -b)])

export const yard: Yard = {
  edges: [
    {
      kind: 'wall',
      line: [raw(13.241, 10.948), raw(13.304, 17.966), raw(17.785, 18.846)],
      height: 2.036,
      depth: 0.28,
      tint: 'gault:#cfb48c:#b1997f:0.53',
      coping: 'brick:#a25945',
    },
    {
      kind: 'privet',
      line: [raw(22.737, 1.462), raw(21.836, 6.95), raw(20.448, 13.479), raw(19.925, 19.123)],
      depth: 1.424,
      height: 2.066,
      tint: '#869858',
    },
  ],
  shrubs: [
    [...raw(1.526, 9.062), 0.81, '#626135'],
    [...raw(1.102, 10.388), 0.714, '#677b4a'],
    [...raw(2.272, 10.114), 0.603, '#6b763e'],
    [...raw(2.516, 9.241), 0.572, '#666f43'],
    [...raw(3.429, 8.772), 0.672, '#827344'],
    [...raw(5.618, 4.086), 0.852, '#915045'],
    [...raw(5.459, 5.279), 0.764, '#765550'],
    [...raw(5.443, 6.821), 0.697, '#88583a'],
    [...raw(4.087, 10.414), 0.651, '#5e672e'],
    [...ken(1.353, 0.706), 0.713, '#7c8050'],
    [...ken(2.537, 0.721), 0.594, '#5c6835'],
    [...ken(5.964, 0.629), 0.657, '#877448'],
    [...ken(7.226, 0.779), 0.795, '#53572d'],
    [...ken(8.644, 0.814), 0.946, '#9e9d37'],
    [...ken(9.394, 0.848), 0.692, '#6d6037'],
    [...ken(10.616, 0.757), 0.838, '#745c44'],
    [...ken(11.843, 0.865), 0.928, '#747d42'],
    [...ken(12.739, 0.838), 0.832, '#788543'],
    [...ken(13.862, 0.791), 0.756, '#5a6840'],
    [...ken(14.927, 0.816), 0.842, '#a1a441'],
    [...ken(15.868, 0.817), 0.651, '#705444'],
    [...ken(18.646, 0.715), 0.838, '#87865e'],
    [...ken(19.768, 0.688), 0.576, '#73513c'],
    [...ken(20.437, 0.734), 0.706, '#a5a032'],
    [...ken(21.988, 0.641), 0.532, '#8e9d48'],
  ],
  // The photographs and 2019 survey support parking along the west side.
  // Occupancy, paint and the small number of bays represented are estimates.
  cars: [
    parked(raw(-3.773, 16.956), raw(-3.773, 22), 4, 0.922),
    parked(way(54.806, 7.505), way(54.806, 3), 2, 0.974),
    parked(way(57.481, 7.505), way(57.481, 10), 5, 0.894),
    parked(way(63.057, 7.495), way(63.057, 10), 1, 0.914),
    parked(way(65.697, 7.495), way(65.697, 3), 2, 0.951),
    parked(way(68.362, 7.495), way(68.362, 10), 4, 0.957),
    parked(ken(23.941, -4.295), ken(23.941, -9), 6, 0.914),
  ],
}
const fixed = guards(yard)
export default {
  bounds: [2860, -906, 2949, -827],
  homes: ['r2257447', 'w169995325'],
  ways: [close],
  kerbs: { [close]: { [-1]: east, 1: west } },
  trees: [
    [...raw(1.743, 10.168), 6.579, 5.284],
    [...raw(19.246, 21.763), 6.635, 4.037],
    [...way(59.55, -3.42), 3.611, 1.588],
    [...way(44.367, -4.713), 10.893, 6.653],
  ],
  walls: [
    ...fixed.walls,
    ['ramp', rail, 0.065, 1.031],
    ['screen', flank, 0.302, 2.224],
    ...rails.map((line, i): [string, Vec2[], number, number] => ['rail-' + i, line, 0.124, 0.342]),
  ],
  solids: [
    ...fixed.solids,
    ...bushes(yard),
    ['garages', plot(garage.at, garage.yaw, garage.width, garage.depth), 2.743],
    ...posts.map((u, i): [string, ReturnType<typeof plot>, number] => [
      'canopy-' + i,
      plot(raw(u, landing - 0.313), 0, 0.119, 0.119),
      2.77,
    ]),
    ...bollards.map((p, i): [string, ReturnType<typeof plot>, number] => [
      'light-' + i,
      plot(p, 0, 0.16, 0.16),
      0.797,
    ]),
  ],
} satisfies PlacePlan
