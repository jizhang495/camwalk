import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'
import { frameAt } from '../../solidSpans'

// The builder's photograph shows a paved path between two lawns,
// four low bollards and a gravel drive to the garage. The short
// flat flanks sit behind the principal range. All lengths in metres,
// relative to the new front at No. 5. Positive depth faces the road.
// https://www.herts-construction.co.uk/luard-close
export const at = frameAt([1269.84, 2344.57], Math.atan2(-2.1, -10.3))
export const tubs = [at(5.72, 1.13), at(9.21, 1.13)]
export const gates = [
  [at(-1.02, -1.07), at(-2.37, -1.07)],
  [at(17.98, -1.01), at(18.86, -1.01)],
]
export const lights = [at(2.58, 7.23), at(7.04, 7.69), at(8.83, 9.21), at(11.95, 3.79)]

export default {
  bounds: [1179, 2322, 1306, 2359],
  walls: [
    ['east-gate', gates[0], 0.11, 1.72],
    ['west-gate', gates[1], 0.11, 1.72],
  ],
  solids: [
    ['east-tub', plot(tubs[0], 0, 0.47, 0.47), 1.76],
    ['west-tub', plot(tubs[1], 0, 0.47, 0.47), 1.76],
  ],
} satisfies PlacePlan
