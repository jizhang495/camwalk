import type { Vec2 } from '../../../../geo'
import { boxAt } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// 25 Madingley Road. Along the north front from vertex 5 towards 10.
export const origin: Vec2 = [-996.2, -797.3]
export const yaw = Math.atan2(3.6, -16.9)
export const at = (x: number, z: number): Vec2 => [
  origin[0] + x * Math.cos(yaw) + z * Math.sin(yaw),
  origin[1] - x * Math.sin(yaw) + z * Math.cos(yaw),
]

// The two outbuildings west of the house are visible on the sale plan
// and in the December 2019 EA returns but absent from the mapped outlines.
export const garage = at(24.36, -2.02)
export const workshop = at(21.89, -10.66)
export const planted: Vec2[][] = [
  [at(-2.92, -12.4), at(-3.35, -22.8), at(-2.91, -35.9)],
  [at(26.5, -14.3), at(26.33, -25.6), at(26.14, -34.1)],
]

export default {
  bounds: [-1032, -815, -992, -759],
  homes: ['w169842504'],
  trees: [
    [...at(-0.58, 1.96), 7.3, 3.48],
    [...at(18.72, 7.65), 5.2, 4.8],
    [...at(10, -13.14), 4.29, 2.3],
    [...at(-1.94, -16.4), 12.1, 8.3],
    [...at(-2.61, -26), 9.72, 5.8],
    [...at(24.91, -24.77), 8.27, 5.68],
  ],
  walls: planted.map((line, i): [string, Vec2[], number, number] => ['garden-' + i, line, 1.18, 2.08]),
  solids: [
    ['garage', boxAt(garage, yaw, 3.18, 5.36), 3.75],
    ['workshop', boxAt(workshop, yaw, 7.02, 5.14), 4.14],
  ],
} satisfies PlacePlan
