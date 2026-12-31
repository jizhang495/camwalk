import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, plot, post, type Yard } from '../../yardPlan'

// Along the four windows of w211713419, starting at the entrance.
// The angled porch occupies the line from map corner 0 to corner 2.
export const origin: Vec2 = [3521.5, -2033.7]
export const yaw = Math.atan2(15, 4.6)
export const at = frameAt(origin, yaw)

export const boxes = [6.243, 9.561, 13.462].map((u) => at(u, 0.387))
export const hoops = [-3.58, -2.66, -1.74].map((u) => at(u, 3.515))
export const board = at(-4.73, 5.356),
  lamp = at(0.376, 5.299)
export const yard: Yard = {
  edges: [
    {
      kind: 'wall',
      line: [at(-2.671, 0.48), at(-5.92, 4.05), at(-9.72, 6.07)],
      depth: 0.285,
      height: 2.144,
      tint: 'stock:#cec8b1',
      coping: 'stone:#b5a782',
    },
    { kind: 'board', line: [at(16.197, 0.075), at(17.771, 3.581)], height: 1.802, tint: '#785b42' },
    {
      kind: 'leaves',
      line: [at(18.71, 3.193), at(17.244, 0.256), at(16.53, -3.476)],
      height: 2.212,
      depth: 1.289,
      tint: '#749449',
    },
  ],
}
const boundaries = guards(yard)
export default {
  bounds: [3520, -2053, 3532, -2022],
  trees: [
    [...at(16.883, -7.241), 9.73, 7.21],
    [...at(21.538, -4.18), 10.46, 8.86],
  ],
  walls: boundaries.walls,
  solids: [
    ['lamp', post(lamp, 0.15), 6.94],
    ['notice-board', plot(board, yaw + 0.52, 1.285, 0.169), 2.09],
    ...hoops.map((p, i): [string, ReturnType<typeof plot>, number] => [
      'cycle-' + i,
      plot(p, yaw, 0.062, 0.789),
      0.81,
    ]),
    ...boxes.map((p, i): [string, ReturnType<typeof plot>, number] => [
      'planter-' + i,
      plot(p, yaw, 1.135, 0.525),
      0.49,
    ]),
  ],
} satisfies PlacePlan
