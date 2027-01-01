import type { PlacePlan } from '../../places'
import { at, yaw } from '../../fenShepherdsPlan'
import { guards, parked, plot, post, type Yard } from '../../yardPlan'

// Set back from the eastern end wall. The line of w211736230 runs on
// the pub side of the drive before turning into car park w211736226.
export const board = at(16.276, 1.834)
export const menu = at(15.721, 1.271)
export const yard: Yard = {
  paving: [
    {
      ring: [at(-4.104, 3.773), at(0.597, 3.837), at(0.597, -8.771), at(-4.374, -8.713)],
      finish: 'aggregate:#655f59',
      y: -0.012,
    },
    {
      ring: [at(0.597, 0.023), at(18.843, 0.017), at(18.831, 2.836), at(0.597, 2.913)],
      finish: 'aggregate:#6b6663',
      y: -0.012,
    },
    {
      ring: [
        [3751.5, -1801.7],
        [3769.28, -1794.94],
        [3777.17, -1814.87],
        [3772.4, -1816.73],
        [3759.93, -1821.77],
        [3754.61, -1808.69],
      ],
      finish: 'aggregate:#756f67',
      y: -0.013,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [at(19.531, 1.073), at(19.655, -3.268)],
      height: 2.314,
      depth: 1.064,
      tint: '#46582e',
      sprays: 5.113,
    },
    {
      kind: 'hedge',
      line: [at(-4.902, -13.467), at(-4.974, -16.921)],
      height: 1.758,
      depth: 0.631,
      tint: '#52663e',
    },
    {
      kind: 'leaves',
      line: [at(-4.893, -21.653), at(-4.909, -26.746)],
      height: 2.167,
      depth: 1.105,
      tint: '#4a5e33',
      sprays: 4.145,
    },
  ],
  cars: [
    parked(at(-2.069, -20.141), at(0.712, -20.141), 2, 0.976),
    parked(at(6.069, -12.936), at(6.131, -17.639), 7, 0.93),
    parked(at(7.892, -25.893), at(7.741, -21.117), 1, 0.946),
  ],
}
const boundary = guards(yard)
export default {
  bounds: [3750, -1836, 3783, -1793],
  ways: ['w211736230'],
  unraised: ['w211736230'],
  walls: boundary.walls,
  solids: [
    ...boundary.solids,
    ['sign', post(board, 0.162), 4.141],
    ['menu', plot(menu, yaw, 0.528, 0.692), 1.157],
  ],
} satisfies PlacePlan
