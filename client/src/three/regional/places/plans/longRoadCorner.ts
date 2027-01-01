import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// D06 B784-07. Eastern end of Long Road. The entrance faces
// south-east. The drive crosses the lawn at an angle to the road.
export const front = frameAt([1596.4, 2770.6], Math.atan2(6.3, 15.3))
export const garageLeft = 10.91
export const garageRight = 16.55
export const projection = 5.43
export const sideHedges = [
  [front(-1.69, 0.4), front(-1.69, 12.53)],
  [front(17.89, 1.29), front(17.89, 14.3)],
]
export const island = front(7.644, 2.096)

export default {
  bounds: [1594, 2763, 1623, 2792],
  homes: ['w172266355'],
  // The double garage projects beyond the mapped front. Close the
  // part in front of the building and keep w215386040 uninterrupted.
  solids: [
    [
      'garage',
      [
        front(garageLeft, -0.07),
        front(garageLeft, projection),
        front(garageRight, projection),
        front(garageRight, -0.07),
      ],
      2.69,
    ],
  ],
  walls: [
    ['western-hedge', sideHedges[0], 0.79, 2.325],
    ['eastern-hedge', sideHedges[1], 0.79, 2.325],
  ],
  trees: [[...island, 5.61, 2.48]],
} satisfies PlacePlan
