import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, type Yard } from '../../yardPlan'

// The high block faces the green. A lower return frames the approach
// off Cornell Court. Leave both footways round the corner unobstructed.
const front = frameAt([315.5, -3277.3], Math.atan2(-15.5, 12.1))
export const garden: Yard = {
  paving: [
    {
      ring: [front(-3.967, -11.764), front(5.98, -11.673), front(5.909, -24.234), front(-3.942, -24.268)],
      finish: 'asphalt:#8e7a68',
      y: -0.017,
    },
    {
      ring: [front(5.963, -16.352), front(13.534, -16.541), front(13.519, -24.231), front(5.916, -24.292)],
      finish: 'herringbone:#af9478',
      y: -0.016,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [front(-2.782, -12.985), front(-2.808, 2.304), front(7.261, 2.315)],
      height: 1.298,
      depth: 0.794,
      tint: '#65753f',
    },
    {
      kind: 'leaves',
      line: [front(10.59, 2.286), front(22.306, 2.258), front(22.299, -7.623)],
      height: 1.146,
      depth: 0.722,
      tint: '#657539',
    },
    {
      kind: 'leaves',
      line: [front(22.267, -9.187), front(22.29, -22.392)],
      height: 1.134,
      depth: 0.754,
      tint: '#5f712b',
    },
    {
      kind: 'board',
      line: [front(-1.438, -12.626), front(-1.423, -16.452), front(4.594, -16.436)],
      height: 1.845,
      depth: 0.093,
      tint: '#847261',
    },
  ],
  cars: [
    parked(front(1.78, -20.093), front(1.72, -16.873), 3, 0.974),
    parked(front(4.4, -20.091), front(4.22, -16.959), 2, 0.953),
  ],
}
const { walls, solids } = guards(garden)
export default {
  homes: ['w262596830'],
  bounds: [310, -3296, 349, -3256],
  walls,
  solids,
} satisfies PlacePlan
