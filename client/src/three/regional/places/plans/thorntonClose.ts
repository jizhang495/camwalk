import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Segment 7 of w4076059 runs away from the T with w4076060 towards Thornton
// Road. The view towards the T looks along decreasing s, with +r on the left.
const length = Math.hypot(109.7, 61.8)
export const at = (s: number, r: number): Vec2 => [
  -1584.6 + (61.8 * r - 109.7 * s) / length,
  -2444.2 - (109.7 * r + 61.8 * s) / length,
]

// The asphalt walk ends at r = 5.6. Stop just before the existing pickets
// of w171772073. Its side fence divides the two lower runs of planting.
export const palings = [at(27.54, 5.86), at(7.25, 5.86)]
type Run = [line: Vec2[], depth: number, height: number, colour: string, unclipped?: boolean]
export const hedges: Run[] = [
  [[at(12.26, 6.72), at(7.6, 6.72)], 1.04, 2.55, '#4e703e'],
  [[at(16.62, 6.53), at(12.32, 6.53)], 0.8, 1.42, '#668449'],
  [[at(21.38, 6.93), at(17.1, 6.93)], 1.08, 2.55, '#547842', true],
  [[at(27.41, 6.7), at(21.91, 6.7)], 0.96, 1.83, '#54733c'],
  [[at(29.94, 6.8), at(27.96, 6.8)], 0.92, 1.72, '#668348'],
]

export default {
  bounds: [-1613, -2466, -1584, -2446],
  walls: [
    ['palings', palings, 0.11, 1.04],
    ...hedges.map(([line, depth, height], i): [string, Vec2[], number, number] => [
      'hedge-' + i,
      line,
      depth,
      height,
    ]),
  ],
  // An 8.4 m peak with separated first and last returns behind the corner.
  // Estimate the stem and keep its crown back from both footways.
  trees: [[-1587.1, -2458, 8.4, 4.8]],
} satisfies PlacePlan
