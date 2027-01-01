import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot, post } from '../../yardPlan'

export const office410 = [1338.6, 0, -3426.6, Math.atan2(9.8, -9.3)] as const
const yaw = office410[3],
  c = Math.cos(yaw),
  s = Math.sin(yaw)
function map(x: number, z: number): Vec2 {
  return [office410[0] + x * c + z * s, office410[2] - x * s + z * c]
}

export const stair = [24.425, 7.06, Math.atan2(5.534, 24.966)] as const
export const light = [10.874, 18.632] as const
export const edge: Vec2[] = [
  [4.41, 7.664],
  [8.414, 13.943],
  [11.322, 17.545],
  [12.356, 18.973],
]
export default {
  bounds: [1323, -3453, 1346, -3425],
  walls: [['hedge', edge.map(([x, z]) => map(x, z)), 0.871, 1.729]],
  solids: [
    ['stair', plot(map(stair[0], stair[1]), yaw + stair[2], 2.266, 2.266), 4.77],
    ['lamp', post(map(...light), 0.156), 6.377],
  ],
  trees: [
    [...map(-1.227, 2.181), 8.122, 4.511, 'Acer'],
    [...map(7.032, 2.743), 6.964, 3.611, 'Acer'],
    [...map(11.558, 11.434), 7.742, 4.231, 'Acer'],
    [...map(23.297, 12.672), 4.573, 3.372, 'Acer'],
  ],
} satisfies PlacePlan
