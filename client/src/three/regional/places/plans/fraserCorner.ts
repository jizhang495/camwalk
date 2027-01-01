import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'
import type { Vec2 } from '../../../../geo'

// Corner of Fraser and Chesterfield Roads, D10 B225. Keep the two
// short cross-gables on the building side of the public pavement.
export const origin: Vec2 = [1665.9, -2205.2]
export const yaw = Math.atan2(5.6, 6.1)
export const at = frameAt(origin, yaw)
export const front = [
  [-7.04, -3.63],
  [-2.21, 1.02],
]
export const side = [1.26, 8.42]
const green = at(-3.07, -5.76)
const plum = at(-2.56, -0.28)

export default {
  bounds: [1658, -2209, 1675, -2199],
  homes: ['w131066096'],
  trees: [
    [green[0], green[1], 4.35, 3.17],
    [plum[0], plum[1], 5.36, 4.18, 'Prunus'],
  ],
  solids: [
    ['west', plot(at(2.08, 0.515), yaw, 4.16, 1.03), 5.36],
    ['east', plot(at(6.22, 0.335), yaw, 4.12, 0.67), 5.36],
  ],
  walls: [
    ['north', [at(-3.76, front[0][0]), at(-3.76, front[0][1])], 0.095, 0.88],
    ['south', [at(-3.76, front[1][0]), at(-3.76, front[1][1])], 0.095, 0.88],
    ['hedge', [at(-3.46, 1.17), at(-3.46, 3.36), at(side[0], 3.36)], 0.58, 1.43],
    ['boards', [at(side[0], 3.36), at(side[1], 3.36)], 0.095, 1.53],
  ],
} satisfies PlacePlan
