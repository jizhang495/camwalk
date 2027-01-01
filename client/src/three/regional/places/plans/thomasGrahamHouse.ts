import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { carSolids } from '../../sturtonEdges'

// D09 B005 r19644599. X follows the long parking elevation.
// The centre of the walking route w1432565686 moves from 8.65 to 9.10.
export const origin: Vec2 = [1603.7, -3540.4]
export const turn = Math.atan2(21.9, -34)
const c = Math.cos(turn),
  s = Math.sin(turn)
const map = ([x, z]: Vec2): Vec2 => [origin[0] + c * x + s * z, origin[1] - s * x + c * z]
export const lamps: Vec2[] = [
  [-20.57, 5.79],
  [0.415, 7.251],
  [16.72, 7.55],
  [-8.78, 20.92],
  [1.69, 20.92],
  [19.494, 20.92],
  [26.66, 20.92],
]
export const gate: Vec2[] = [
  [-30.3, 9.069],
  [-26.32, 9.069],
]
export const posts: Vec2[] = [
  [6.518, 4.288],
  [10.786, 4.288],
]
export const bays = [
  -16.93, -14.37, -11.81, -9.25, -6.69, -4.13, -1.57, 1, 3.56, 6.12, 11.82, 14.38, 16.94, 19.5, 22.06, 24.62,
  27.18, 29.74, 32.3,
]
export const chargers: Vec2[] = [
  [-1.53, 18.935],
  [0.973, 18.935],
  [16.931, 18.935],
  [19.516, 18.935],
]

// The bay lines follow the 2026 particulars. Occupancy is illustrative.
export const cars = [
  [-16.59, 7.688, -0.875, 4],
  [-9.04, 7.688, -0.875, 5],
  [-5.213, 7.688, -0.875, 1],
  [-1.31, 7.688, -0.875, 6],
  [19.465, 7.688, -0.875, 3],
  [23.273, 7.688, -0.875, 2],
  [-13.09, 18.52, 0, 3],
  [-10.53, 18.52, Math.PI, 6],
  [-5.41, 18.52, 0, 1],
  [13.1, 18.52, 0, 1],
  [20.78, 18.52, Math.PI, 6],
  [25.9, 18.52, 0, 4],
  [28.46, 18.52, 0, 0],
  [-5.41, 23.71, Math.PI, 6],
  [4.84, 23.71, Math.PI, 4],
  [15.66, 23.71, 0, 3],
  [20.78, 23.71, 0, 6],
].map(([x, z, a, paint]) => {
  const yaw = turn + a
  return {
    centre: map([x, z]),
    along: [Math.sin(yaw), Math.cos(yaw)] as Vec2,
    yaw,
    paint,
    scale: 1 - (paint % 3) * 0.058,
    height: paint % 2 ? 1.04 : 0.98,
  }
})

type Wall = NonNullable<PlacePlan['walls']>[number]
const uprights = (key: string, points: Vec2[], width: number, h: number) =>
  points.map(
    ([x, z], i): Wall => [key + '-' + i, [map([x - width * 0.5, z]), map([x + width * 0.5, z])], width, h]
  )

const limes = [-17.68, -10.631, -3.222, 4.166, 12.752, 20.278, 27.852, 35.06]
export default {
  bounds: [1572, -3586, 1638, -3500],
  trees: [
    ...limes.map((x, i): [number, number, number, number, string] => [
      ...map([x, i === 0 ? 4.342 : 3.935]),
      4.601 + (i % 3) * 0.328,
      4.259 + (i % 2) * 0.701,
      'Tilia',
    ]),
    [...map([-29.346, -8.213]), 7.45, 6.148, 'Acer'],
    [...map([-30.668, -27.184]), 8.536, 7.128, 'Acer'],
  ],
  walls: [
    ...uprights('lamp', lamps, 0.109, 4.83),
    ...uprights('post', posts, 0.167, 2.81),
    ...uprights('plug', chargers, 0.226, 1.201),
    ...uprights('limit', [[-27.306, 8.947]], 0.086, 2.306),
    ...uprights('mast', [[-20.991, 6.992]], 0.157, 7.862),
    ['directory', [map([-37.441, 3.865]), map([-36.843, 5.125])], 0.143, 1.492],
    ['board', [map([-31.335, 8.41]), map([-30.336, 9.271])], 0.119, 1.413],
    ['gate', gate.map(map), 0.091, 1.035],
    ['hedge', [map([-26.672, -15.233]), map([-26.672, -30.227])], 0.719, 1.694],
  ],
  solids: carSolids(cars),
} satisfies PlacePlan
