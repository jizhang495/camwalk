import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, plot, parked, type Yard } from '../../yardPlan'

export const pair: Vec2 = [3552.42, -2079.1]
export const pairYaw = Math.atan2(-8.97, -2.94)
export const single: Vec2 = [3563.41, -2087.38]
export const singleYaw = Math.atan2(-7.64, -2.78)
const p = frameAt(pair, pairYaw),
  s = frameAt(single, singleYaw)

export const rail = [p(9.489, -0.021), p(10.702, -0.01)]
export const yard: Yard = {
  paving: [
    {
      ring: [
        p(-1.58, 0.173),
        p(-1.581, -0.216),
        p(-1.397, -2.373),
        p(-0.037, -2.344),
        p(0.003, 0.011),
        p(9.489, 0.014),
        p(9.516, -2.74),
        p(10.765, -2.747),
        p(10.746, 2.138),
        p(-1.572, 2.122),
      ],
      finish: 'aggregate:#ac9e96',
      y: -0.012,
    },
    {
      ring: [
        s(4.533, 0.015),
        s(8.15, 0.012),
        s(8.117, -11.964),
        s(9.297, -11.938),
        s(9.992, 9.547),
        s(4.527, 9.658),
      ],
      finish: 'aggregate:#b89c7a',
      y: -0.014,
    },
    {
      ring: [s(3.046, 0.013), s(4.143, 0.018), s(4.526, 7.421), s(3.264, 7.427)],
      finish: 'flags:#b7a692',
      y: -0.014,
    },
  ],
  edges: [
    { kind: 'board', line: [p(-1.496, 0.293), p(-1.437, -10.561)], height: 1.714, tint: '#97765c' },
    { kind: 'board', line: [p(-1.497, -2.376), p(-0.063, -2.368)], height: 1.828, tint: '#473327' },
    { kind: 'palings', line: [s(-0.226, 7.498), s(4.334, 7.437)], height: 0.739, tint: '#8c806b' },
    {
      kind: 'leaves',
      line: [s(1.266, 1.304), s(0.549, 5.548), s(2.619, 6.614)],
      height: 1.272,
      depth: 0.979,
      tint: '#63803f',
    },
  ],
  shrubs: [
    [...s(2.942, 3.561), 0.859, '#73913c'],
    [...s(3.926, 6.805), 0.833, '#7a893d'],
    [...s(4.093, 5.942), 0.761, '#517432'],
  ],
  cars: [parked(s(8.056, 4.797), s(7.776, 8.947), 4, 0.961)],
}
const boundary = guards(yard)
export default {
  bounds: [3546, -2091, 3573, -2067],
  homes: ['w800526300', 'w800526299', 'w211724200'],
  walls: [...boundary.walls, ['passage', rail, 0.067, 1.793]],
  solids: [
    ...boundary.solids,
    ['left-pier', plot(s(2.621, 0.297), singleYaw, 0.243, 0.582), 2.514],
    ['right-pier', plot(s(4.445, 0.297), singleYaw, 0.243, 0.582), 2.514],
  ],
} satisfies PlacePlan
