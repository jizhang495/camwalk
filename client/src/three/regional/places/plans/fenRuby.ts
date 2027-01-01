import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, type Yard } from '../../yardPlan'

// The cottage fronts the footway. Keep the paving clear on the house
// side of the kerb, with the hedge beginning beyond the narrow return.
export const start: Vec2 = [3612.55, -2544.03]
export const yaw = Math.atan2(-13.09, -4.54)
const r = frameAt(start, yaw)
export const yard: Yard = {
  paving: [
    {
      ring: [r(0.03, 0.027), r(13.833, 0.026), r(13.776, 2.108), r(8.992, 1.458), r(0.012, 0.846)],
      finish: 'aggregate:#6e6963',
      y: -0.012,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [r(14.616, 0.312), r(16.311, 0.299), r(18.597, 0.637)],
      height: 2.048,
      depth: 1.263,
      tint: '#49582b',
      sprays: 5.746,
    },
  ],
  shrubs: [
    [...r(14.788, -1.427), 2.142, '#9b8b37'],
    [...r(15.613, -3.312), 1.317, '#546c32'],
  ],
}
const barrier = guards(yard)
export default {
  bounds: [3603, -2546, 3615, -2523],
  homes: ['w211724248'],
  walls: barrier.walls,
  solids: bushes(yard),
} satisfies PlacePlan
