import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot, post, type Quad } from '../../yardPlan'

export const office418 = [1331.5, 0, -3527.2, Math.atan2(-17.9, 29.4)] as const
const yaw = office418[3],
  c = Math.cos(yaw),
  s = Math.sin(yaw)
export function map(x: number, z: number): Vec2 {
  return [office418[0] + x * c + z * s, office418[2] - x * s + z * c]
}

export const west = [15.116, 4.68] as const
export const east = [51.742, -16.327] as const
export const lamps: Vec2[] = [
  [52.746, 3.237],
  [26.081, 4.181],
  [35.323, -2.574],
]
export const tables: Vec2[] = [
  [22.031, 2.783],
  [29.153, 3.205],
  [36.214, -4.796],
]
export const board: Vec2[] = [
  [28.991, 7.701],
  [28.471, 6.412],
]
export const beds: Vec2[][] = [
  [
    [53.809, -1.078],
    [55.427, -6.841],
    [54.675, -11.587],
  ],
  [
    [37.457, 5.826],
    [44.066, 5.081],
    [50.741, 2.113],
  ],
  [
    [23.891, 6.883],
    [27.113, 6.973],
  ],
]
export default {
  bounds: [1339, -3548, 1390, -3493],
  solids: [
    ['board', plot(map(28.731, 7.0565), yaw + Math.atan2(1.289, -0.52), 1.391, 0.137), 1.722],
    ['double', plot(map(...west), yaw, 2.54, 2.54), 10.682],
    // Align the square outside this round stair with footway w122110254.
    // That leaves over 1.6 m from its centreline to the nearest corner.
    ['single', plot(map(...east), Math.atan2(9.7, -0.6), 2.17, 2.17), 5.229],
    ...lamps.map(([x, z], i): [string, Quad, number] => ['lamp-' + i, post(map(x, z), 0.152), 5.417]),
    ...tables.map(([x, z], i): [string, Quad, number] => [
      'seat-' + i,
      plot(map(x, z), yaw, 1.698, 2.448),
      0.776,
    ]),
  ],
  walls: beds.map((line, i): [string, Vec2[], number, number] => [
    'hedge-' + i,
    line.map(([x, z]) => map(x, z)),
    0.907,
    0.938,
  ]),
  trees: [
    [...map(17.302, 6.364), 8.988, 5.841, 'Salix'],
    [...map(25.173, 1.313), 8.438, 5.71, 'Betula'],
    [...map(35.848, -1.532), 9.859, 6.112, 'Betula'],
    [...map(44.188, -38.132), 8.806, 6.351, 'Acer'],
  ],
} satisfies PlacePlan
