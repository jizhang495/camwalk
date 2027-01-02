import type { Vec2 } from '../../../../geo'
import { boxAt, type Corners } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// Old Mill House and The Orangery share the long brick wall at the corner.
// Gates to the house are on Trumpington Road. Keep the entire mapped drive
// through the Orangery gates clear for the pathfinder.
export const mill = frameAt([-51.4, 2565.7], -0.2915)
export const bed = [
  mill(0.35, -0.31),
  mill(0.35, -1.18),
  mill(6.07, -1.18),
  mill(6.07, -0.31),
  mill(0.35, -0.31),
]
export const northWall: Vec2[] = [
  [-51.44, 2545.43],
  [-55.79, 2553.03],
]
export const houseGate: Vec2[] = [northWall[1], [-58.02, 2557.45]]
export const garden: Vec2[] = [houseGate[1], [-61.12, 2564.29], [-67.47, 2577.36]]
export const corner: Vec2[] = [
  garden[2],
  [-70.77, 2585.47],
  [-71.01, 2587.8],
  [-70.5, 2589.2],
  [-69.39, 2589.94],
  [-66.7, 2590.55],
  [-56.32, 2591.55],
]
export const flowerbed: Vec2[] = [
  [-70.88, 2586.29],
  [-71.76, 2586.52],
  [-71.84, 2588.48],
  [-70.93, 2590.36],
  [-68.77, 2591.22],
  [-57.14, 2592.5],
  [-57.01, 2591.53],
]
export const court: Vec2[] = [corner[corner.length - 1], [-42.75, 2592.53], [-35.08, 2593.51], [-23.5, 2595.21]]
export const parkingWall: Vec2[] = [court[court.length - 1], [-12.8, 2596.65], [0.85, 2598.66], [4.54, 2597.1]]
export const carport: Vec2 = [-9.22, 2594.53]
export const pitch = -0.113
export const bay = frameAt(carport, pitch)
export const supports = Array.from({ length: 10 }, (_, i) => -12.42 + i * 2.76)
export const gatePosts: Vec2[] = [parkingWall[3], [10.51, 2597.8], [12.13, 2597.99]]
// The island between the slip and the crossing is too narrow for a post.
export const signals: Vec2[] = [
  [-78.34, 2590.07],
  [-67.6, 2591.78],
]
export const cycleStore: Vec2 = [29.26, 2588.68]
export const pole: Vec2 = [17.47, 2599.36]
const green = '#4e673e',
  blue = '#244d78',
  grey = '#36383a'
export const bins: [point: Vec2, finish: string, yaw: number, width?: number][] = [
  [[25.93, 2599.36], green, -0.12],
  [[47.17, 2603.66], green, 0.13],
  [[48.07, 2603.45], blue, -0.12, 1.75],
  [[48.05, 2602.71], blue, 0.08, 1.75],
  [[49.17, 2603.26], grey, 0.07, 1.65],
  [[50.06, 2602.88], green, 0.19],
  [[50.4, 2602.14], blue, -0.23],
  [[50.5, 2601.39], green, -0.06],
  [[35.96, 2591.31], green, 0.17],
  [[36.72, 2591.42], grey, 0.23],
]
export const lamps: Vec2[] = [
  [-69.65, 2580.3],
  [60.8, 2604.19],
  [97.92, 2608.02],
]

export default {
  bounds: [-81, 2543, 105, 2623],
  homes: ['w43509474', 'w171561818', 'w171557631', 'w769787376', 'w769787377', 'w769787378'],
  walls: [
    ['roses', bed, 0.17, 0.426],
    ['north', northWall, 0.28, 1.8],
    ['house-gate', houseGate, 0.093, 2.18],
    ['garden', garden, 0.28, 1.81],
    ['corner', corner, 0.29, 3.36],
    ['bed', flowerbed, 0.16, 0.56],
    ['court', court, 0.26, 1.85],
    ['parking', parkingWall, 0.26, 2],
    ['leaf-left', [gatePosts[0], [5.55, 2594.55]], 0.077, 1.83],
    ['leaf-right', [gatePosts[1], [10.48, 2595.06]], 0.077, 1.83],
    ['side-gate', [gatePosts[1], gatePosts[2]], 0.069, 1.86],
    ['east', [gatePosts[2], [14.3, 2598.24], [15.24, 2584.3]], 0.26, 1.89],
    [
      'cottages',
      [
        [16.34, 2598.65],
        [18.2, 2585.2],
        [21.77, 2572.9],
      ],
      0.91,
      2.03,
    ],
    [
      'orchard',
      [
        [26.87, 2584.27],
        [24.7, 2597.7],
        [24.82, 2599.67],
      ],
      0.79,
      1.41,
    ],
    [
      'east-hedge',
      [
        [55.84, 2603.16],
        [60.49, 2603.72],
        [69.06, 2604.66],
      ],
      1.1,
      1.57,
    ],
    [
      'drive-hedge',
      [
        [50.59, 2600.35],
        [50.52, 2599.53],
        [51.62, 2593.42],
      ],
      0.72,
      1.18,
    ],
    [
      'border',
      [
        [-3.75, 2582.9],
        [5.75, 2584.64],
      ],
      0.72,
      0.72,
    ],
    [
      'court-hedge',
      [
        [-43.77, 2553.25],
        [-40.86, 2556.69],
        [-36.51, 2565.9],
      ],
      1.15,
      1.53,
    ],
    [
      'western-hedge',
      [
        [-57.48, 2563.03],
        [-59.14, 2568.78],
        [-60.12, 2575.17],
      ],
      1.23,
      1.92,
    ],
  ],
  trees: [
    [-66.8, 2584.6, 18.6, 19.7, 'Fagus'],
    [-69.3, 2587.3, 7.21, 4.8, 'Taxus'],
    [-62.37, 2566.45, 14.31, 8.54, 'Taxus'],
    [-40.45, 2556.44, 10.71, 9.66, 'Taxus'],
    [-30.7, 2573.34, 11.53, 9.14, 'Acer'],
    [-28.05, 2582.16, 13.82, 8.82, 'Acer'],
    [-25.03, 2590.53, 6.83, 5.55, 'Prunus'],
    [45.25, 2587.41, 7.33, 6.85, 'Prunus'],
    [57.64, 2594.91, 7.26, 6.07, 'Prunus'],
    [62.83, 2582.36, 9.87, 6.94, 'Acer'],
    [78.24, 2589.34, 9.67, 6.98, 'Acer'],
  ],
  solids: [
    ['cycle-store', boxAt(cycleStore, -0.117, 2.8, 1.85), 1.11],
    ...signals.map((p, i): [string, Corners, number] => ['signal-' + i, boxAt(p, 0, 0.12, 0.12), 3.7]),
    ...gatePosts.map((p, i): [string, Corners, number] => ['pier-' + i, boxAt(p, -0.11, 0.62, 0.62), 2.147]),
    ...supports.flatMap((u, i) =>
      [-2.23, 2.23].map((v): [string, Corners, number] => [
        'post-' + i + '-' + v,
        boxAt(bay(u, v), pitch, 0.126, 0.126),
        2.6,
      ])
    ),
    ['pole', boxAt(pole, 0, 0.28, 0.28), 8.16],
    ...bins.map(([p, , yaw, width = 1], i): [string, Corners, number] => [
      'bin-' + i,
      boxAt(p, yaw, 0.55 * width, 0.62),
      1.06,
    ]),
    ...lamps.map((p, i): [string, Corners, number] => ['lamp-' + i, boxAt(p, 0, 0.141, 0.141), 8.4]),
  ],
} satisfies PlacePlan
