import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// Allow for the pavement on Broadway and keep the gravel drive to
// No. 43 clear beyond the north pier of the old chapel.
// https://www.geograph.org.uk/photo/7270620
export const at = frameAt([-1603.8, 2333], Math.atan2(6.8, 0.3))
export const left = [at(-1.127, 0.23), at(-1.137, 1.367), at(2.657, 1.748)]
export const right = [at(4.077, 1.898), at(6.173, 2.103), at(6.51, 0.246)]
export default {
  bounds: [-1621, 2317, -1598, 2337],
  walls: [
    ['south', left, 0.293, 0.572],
    ['north', right, 0.297, 0.564],
  ],
} satisfies PlacePlan
