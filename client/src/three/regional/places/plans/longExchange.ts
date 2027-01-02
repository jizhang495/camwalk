import type { Vec2 } from '../../../../geo'
import { boxAt, solids, type ParkedCar } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// The gates stand open inside the iron fence behind w808102764.
// Faces of the four gate leaves turn into the yard. Leave the service
// roads w818102389 and w818102391 open to their mapped widths.
export const gates: Vec2[][] = [
  [
    [157.04, 2609.71],
    [159.58, 2607.66],
  ],
  [
    [167.75, 2610.86],
    [167.69, 2607.45],
  ],
  [
    [213.11, 2614.62],
    [214.02, 2611.34],
  ],
  [
    [219.92, 2615.03],
    [218.58, 2611.88],
  ],
]
export const frontage: Vec2[][] = [
  [[131.64, 2606.54], gates[0][0]],
  [gates[1][0], gates[2][0]],
  [gates[3][0], [225.62, 2615.64]],
]
export const poles: Vec2[] = [
  [160.45, 2605.49],
  [212.78, 2608.92],
  [210.44, 2593.82],
]
export const roadLamp: Vec2 = [201.36, 2633.92]
export const posts: Vec2[] = [
  [164.02, 2589.56],
  [169.45, 2593.85],
  [211.83, 2603.36],
]
export const white = Array.from({ length: 10 }, (_, i): Vec2 => [160.65 + i * 0.415, 2604.83 - i * 2.24])
export const cars: ParkedCar[] = [
  { at: [179.21, 2586.08], yaw: 1.43, paint: 1, body: 'hatch' },
  { at: [182.01, 2585.88], yaw: 1.41, paint: 0, body: 'saloon' },
  { at: [190.34, 2586.51], yaw: 1.42, paint: 5, body: 'saloon' },
  { at: [203.44, 2587.65], yaw: 1.42, paint: 2, body: 'estate' },
  { at: [200.63, 2587.21], yaw: 1.43, paint: 6, body: 'hatch' },
]

export const way = 'w169132025'
const end = Math.hypot(117, 13.9)
export default {
  bounds: [102, 2552, 227, 2640],
  homes: ['w172275061'],
  ways: [way],
  unraised: [way],
  kerbs: {
    [way]: {
      [-1]: [
        [0, 4, 5.88],
        [22.3, 4, 5.88],
        [53.9, 4, 11.64],
        [end, 4, 10.91],
      ],
      1: [
        [0, 4, 5.88],
        [end, 4, 5.88],
      ],
    },
  },
  walls: [
    ...frontage.map((line, i): [string, Vec2[], number, number] => ['rails-' + i, line, 0.22, 1.86]),
    ...gates.map((line, i): [string, Vec2[], number, number] => ['gate-' + i, line, 0.09, 1.89]),
    [
      'side',
      [
        [131.64, 2606.54],
        [131.42, 2588.41],
        [134.14, 2573.72],
      ],
      0.23,
      1.87,
    ],
    [
      'return',
      [
        [225.62, 2615.64],
        [225.16, 2598.46],
        [224.32, 2589.83],
      ],
      0.23,
      1.9,
    ],
    [
      'south',
      [
        [221.14, 2637.24],
        [203.52, 2635.36],
        [194.1, 2634.31],
        [184.24, 2633.21],
        [179.66, 2633.27],
      ],
      1.14,
      2.36,
    ],
    [
      'screen',
      [
        [224.89, 2613.9],
        [222.87, 2605.71],
        [221.39, 2596.19],
      ],
      1.17,
      2.85,
    ],
    [
      'ivy',
      [
        [146.57, 2608.99],
        [152.54, 2609.81],
        [155.54, 2609.72],
      ],
      0.78,
      0.72,
    ],
    [
      'bed',
      [
        [168.58, 2609.68],
        [168.69, 2603.74],
        [171.38, 2598.26],
      ],
      1.32,
      1.79,
    ],
  ],
  trees: [
    [134.9, 2593.85, 9.17, 6.45, 'Prunus'],
    [139.52, 2609.78, 12.93, 9.69, 'Acer'],
    [143.14, 2615.47, 12.14, 8.76, 'Acer'],
    [169.76, 2607.13, 9.04, 8.17, 'Acer'],
    [169.33, 2617.31, 12.07, 9.88, 'Acer'],
    [180.37, 2617.83, 10.79, 8.48, 'Acer'],
    [193.66, 2611.54, 10.54, 9.33, 'Acer'],
    [202.65, 2615.36, 12.43, 12.58, 'Acer'],
    [220.15, 2602.46, 12.94, 9.54, 'Quercus'],
    [183.72, 2637.38, 9.32, 7.34, 'Acer'],
    [201.21, 2638.49, 14.13, 10.17, 'Quercus'],
    [215.24, 2640.13, 13.13, 10.51, 'Acer'],
    [223.37, 2572.35, 10.63, 7.53, 'Acer'],
  ],
  solids: [
    ...solids.posts('lamp', poles, 0.15, 5.55),
    ...solids.posts('road-lamp', [roadLamp], 0.158, 8.68),
    ...solids.posts('sign', posts, 0.066, 2.19),
    ...solids.posts('bollard', white, 0.27, 0.52),
    ...solids.cars(cars),
    ['prunus', boxAt([205.46, 2599.55], -0.128, 1.48, 1.26), 6.42],
  ],
} satisfies PlacePlan
