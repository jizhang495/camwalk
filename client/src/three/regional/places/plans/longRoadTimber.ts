import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// D06 B784-07. Measured from the west corner of w172266378.
export const front = frameAt([1459.9, 2753.8], Math.atan2(-1.7, 17))
export const east = [front(18.77, 1.67), front(18.97, 13.58)]
export const west = [front(-5.98, 1.87), front(-5.89, 9.937)]
export default {
  homes: ['w172266378'],
  bounds: [1451, 2752, 1480, 2772],
  walls: [
    ['east', east, 0.73, 1.978],
    ['west', west, 0.87, 1.438],
  ],
  trees: [[...front(16.428, 10.846), 10.41, 7.48]],
} satisfies PlacePlan
