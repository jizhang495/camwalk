import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, offset, parked, type Yard } from '../../yardPlan'

// w310647199. Keep to the office side of w4075949. The entrance at the
// gable is reached around the tree from w1549580588.
const longWall: Vec2[] = [
  [696.4, -2382],
  [710.8, -2400],
]
export const at = (s: number, d: number) => offset(longWall, s, -d)
export const yard = {
  edges: [
    {
      kind: 'hedge',
      line: [at(18.147, -8.675), at(24.17, -9.446), at(28.287, -9.326), at(29.584, -7.606), at(31.027, 6.748)],
      depth: 1.109,
      height: 1.132,
      tint: '#4a692f',
    },
    {
      kind: 'hedge',
      line: [at(31.702, 11.117), at(32.358, 17.866)],
      depth: 0.898,
      height: 1.003,
      tint: '#536635',
    },
  ],
  shrubs: [
    [...at(26.355, -8.789), 1.119, '#607a3f'],
    [...at(27.616, -8.725), 1.304, '#577146'],
    [...at(28.444, -7.621), 1.193, '#718641'],
    [...at(28.983, -6.417), 1.029, '#4b6d38'],
    [...at(24.714, 2.875), 0.813, '#997043'],
    [...at(25.319, 3.736), 0.93, '#697244'],
    [...at(26.029, 4.581), 0.719, '#859249'],
  ],
  cars: [
    parked(at(5.775, 15.574), at(5.832, 12.704), 2, 0.957),
    parked(at(10.741, 15.574), at(10.805, 18.846), 6, 0.95),
  ],
} satisfies Yard

const obstacles = guards(yard)
export default {
  bounds: [678, -2420, 723, -2373],
  // Crown clusters in EA TL4560, checked from both the 2021 cycleway
  // and the council's annotated aerial. The footway falls in the gap.
  trees: [
    [...at(12.106, -6.783), 8.271, 6.794],
    [...at(21.431, -7.657), 6.759, 5.392],
    [...at(28.541, -1.335), 8.975, 7.936],
    [...at(29.303, 5.937), 7.238, 5.987],
    [...at(29.813, 16.34), 8.739, 7.473],
  ],
  walls: obstacles.walls,
  solids: [...obstacles.solids, ...bushes(yard)],
} satisfies PlacePlan
