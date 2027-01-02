import type { Vec2 } from '../../../../geo'
import { solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// 35 Madingley Road. Local X runs from the brick east wall towards
// the garage, along edge 11. The two canted bays project into the drive.
export const origin: Vec2 = [-1152.2, -836.5]
export const yaw = Math.atan2(6.3, -19.7)
export const at = (x: number, z: number): Vec2 => [
  origin[0] + x * Math.cos(yaw) + z * Math.sin(yaw),
  origin[1] - x * Math.sin(yaw) + z * Math.cos(yaw),
]
export const bays = [6.42, 12.69]
export const bay = (x: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - 1.89, 0],
  [x - 0.81, 0.97],
  [x + 0.81, 0.97],
  [x + 1.89, 0],
]
export const screen = [at(-4.1, 3.9), at(-4.3, -1.8), at(-3.87, -5.4), at(-4.35, -10.4)]
export const bins = [at(-0.4, -0.49), at(-0.4, -1.21), at(-2.1, -7.6)]

export default {
  bounds: [-1175, -855, -1143, -823],
  homes: ['w169843788'],
  trees: [[...at(-4.86, 1.42), 5.45, 3.97]],
  walls: [
    ['screen', screen, 1.12, 2.47],
    ['yard', [at(-4.06, -4.5), at(-2.53, -4.5)], 0.21, 1.25],
  ],
  solids: [
    ...bays.map((x, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => {
      const [a, b, c, d] = bay(x)
      return ['bay-' + i, [at(...a), at(...b), at(...c), at(...d)], 6.4]
    }),
    ...solids.posts('bin', bins, 0.58, 1.05),
  ],
} satisfies PlacePlan
