import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot, type Quad } from '../../yardPlan'

// Alarichall, 6 September 2020, from the western walk and beside the bowl.
// https://commons.wikimedia.org/wiki/File:Cambridge_Central_Mosque_front.jpg
// https://commons.wikimedia.org/wiki/File:Cambridge_Central_Mosque_fountain.jpg
// N Chadwick, 3 October 2020, gate piers and ironwork behind the benches.
// https://www.geograph.org.uk/photo/6923018

// Metres along the portico of w674380818 and out towards Mill Road.
export const yaw = Math.atan2(-8, 31.4)
const c = Math.cos(yaw),
  s = Math.sin(yaw)
export const garden = (x: number, z: number): Vec2 => [2371.5 + x * c + z * s, 776.6 - x * s + z * c]
export const pool = garden(-0.17, 6.84)

// Eight crab apples n8404652367–74 and four upright birches n8404830109–12.
// https://cambridgecentralmosque.org/garden/ names the trees, yew and curved
// oak seats. Retain the mapped six metres for the apples. Spreads estimated.
const trees: NonNullable<PlacePlan['trees']> = [
  [2372.6, 788, 6, 2.72, 'Malus'],
  [2380.5, 789.9, 6, 2.85, 'Malus'],
  [2382, 782.4, 6, 2.52, 'Malus'],
  [2374.7, 780.3, 6, 2.78, 'Malus'],
  [2357.3, 784, 6, 2.69, 'Malus'],
  [2364.1, 785.8, 6, 2.5, 'Malus'],
  [2366.7, 778.2, 6, 2.62, 'Malus'],
  [2359, 776.4, 6, 2.73, 'Malus'],
  [2379.1, 793.9, 5.4, 2.32, 'Betula'],
  [2371.6, 791.9, 5.9, 2.61, 'Betula'],
  [2363.8, 789.8, 5.5, 2.37, 'Betula'],
  [2355.8, 787.9, 5.7, 2.54, 'Betula'],
]

// Recesses in w905010866 and w905010868 and the four corners of the pool walk.
export const seats = [-1, 1].flatMap((side) => {
  const x = -0.17 + side * 8.15
  return [
    { at: garden(x, 2.01), angle: yaw, width: 2.08, radius: 0 },
    ...[-1, 1].map((end) => ({
      at: garden(x + end * 1.25, 2.91),
      angle: yaw - (end * Math.PI) / 2,
      width: 1.28,
      radius: 0,
    })),
    ...[-1, 1].map((end) => ({
      at: garden(-0.17 + side * 2.92, 6.84 + end * 2.92),
      angle: yaw + Math.atan2(-side, -end),
      width: 2.15,
      radius: 2.92 * Math.SQRT2,
    })),
  ]
})

// Leave the three axes of w905029980–82 open. The exact pier count is estimated.
export const rails: [Vec2, Vec2][] = [
  ...[
    [-14.47, -9.57],
    [-7.1, -2.08],
    [1.69, 6.59],
    [9.22, 14.04],
  ].map(([a, b]): [Vec2, Vec2] => [garden(a, 14.09), garden(b, 14.09)]),
  [garden(18.27, 0.03), garden(18.17, 8.29)],
]
export const piers = rails.slice(0, 4).flatMap(([a, b]) => [a, b])
export const yews = [-1, 1].map((side) => [garden(-0.17 + side * 2.05, 1.4), garden(-0.17 + side * 14.52, 1.4)])

// Cycle parking w905010874–77, 879 and 880. Individual hoop counts estimated.
export const racks = [
  ...[-12.25, -4.9, 4.44, 11.87].map((x) => ({ at: garden(x, 18.22), angle: yaw, count: 5 })),
  { at: garden(-17.91, 7.54), angle: yaw + Math.PI / 2, count: 8 },
  { at: garden(17.12, 5.15), angle: yaw + Math.PI / 2, count: 5 },
]

// These two OSM footways carry area=yes, a tag omitted from region.roads.
// The rings trace the paving right up to the beds, yews and gate piers.
// The closed walk round the fountain (w905010858) is a centreline.
export const pavedAreas = ['w905029973', 'w905029984']

// The two crossing bars keep the low octagonal fountain w905010867 solid
// without blocking the diagonal approaches to the surrounding seats.
type Solid = [string, Quad, number]
type Wall = NonNullable<PlacePlan['walls']>[number]
export default {
  bounds: [2347, 769, 2392, 804],
  trees,
  ways: [
    'w905010849',
    'w905010850',
    'w905010851',
    'w905010852',
    'w905010853',
    'w905010854',
    'w905010855',
    'w905010856',
    'w905010857',
    'w905010858',
    ...pavedAreas,
    'w905029974',
    'w905029980',
    'w905029981',
    'w905029982',
    'w905029983',
  ],
  walls: [
    ...rails.map((line, i): Wall => ['rail-' + i, line, 0.09, 2.36]),
    ...yews.map((line, i): Wall => ['yew-' + i, line, 0.61, 1.13]),
  ],
  solids: [
    ['pool-u', plot(pool, yaw, 2.47, 1.6), 0.65],
    ['pool-v', plot(pool, yaw, 1.6, 2.47), 0.65],
    ...piers.map((p, i): Solid => ['pier-' + i, plot(p, yaw, 0.46, 0.46), 2.97]),
    ...seats.map(
      ({ at, angle, width, radius }, i): Solid => [
        'seat-' + i,
        plot(at, angle, width, radius ? 0.67 : 0.53),
        0.85,
      ]
    ),
    ...racks.map(({ at, angle, count }, i): Solid => ['rack-' + i, plot(at, angle, count * 0.95, 0.89), 0.8]),
    ...[-1, 1].flatMap((side) =>
      [4.92, 11.86].flatMap((u) =>
        [3.66, 10.94, 15.55].map(
          (z): Solid => [
            'bed-' + side * u + '-' + z,
            plot(garden(-0.17 + side * u, z), yaw, u < 6 ? 2.47 : 4.06, z > 14 ? 2.45 : 3.53),
            0.72,
          ]
        )
      )
    ),
  ],
} satisfies PlacePlan
