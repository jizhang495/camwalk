import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// What stands on and before the homes of Mill Road between Holland Place and Suez Road. Seen in
// the photographs of 30 and 31 August 2021 named in streets/w143755556.ts. The places of the lamps
// and of the pillar box are read from perspective and good to a metre or two.

/** Black lamp columns behind the kerb. The arm reaches over the road at this turn. */
export const lamps: [x: number, z: number, yaw: number][] = [
  // At 231, at 269 and before 306.
  [2091.07, 755.74, -0.03],
  [2226.94, 761.87, -0.08],
  [2266.33, 778.81, -0.3 + Math.PI],
]
/** Pillar box at the back of the pavement beside 285. */
export const box: [x: number, z: number, yaw: number] = [2279.8, 774.6, -0.3]
/** Yellow shrubs in the garden of 267 and a green one at 285, with their heights. */
export const shrubs: [x: number, z: number, high: number, tint: string][] = [
  [2221.52, 758.75, 1.45, '#b9a640'],
  [2222.94, 758.93, 1.25, '#b9a640'],
  [2276.15, 770.04, 0.85, '#4f6b3c'],
]

const square = (x: number, z: number, half: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - half, z - half],
  [x + half, z - half],
  [x + half, z + half],
  [x - half, z + half],
]
export default {
  bounds: [2070, 742, 2283, 784],
  solids: [
    ...lamps.map(([x, z], i): NonNullable<PlacePlan['solids']>[number] => [
      'lamp' + i,
      square(x, z, 0.09),
      7.6,
    ]),
    ['box', square(box[0], box[1], 0.22), 1.4],
    ...shrubs.map(([x, z, high], i): NonNullable<PlacePlan['solids']>[number] => [
      'shrub' + i,
      square(x, z, high * 0.4),
      high,
    ]),
  ],
} satisfies PlacePlan
