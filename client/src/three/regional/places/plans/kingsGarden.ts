import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Fellows' Garden of King's College between Clare Memorial Court and Garden
// Hostel: one wide lawn, open in the survey, with trees along its edges. The map
// has neither the lawn nor the trees. Stems, heights and crowns are from the
// Environment Agency 1 m survey, the kinds of tree are not known.

/** The lawn as far as the central map, round the hostel and its car park. */
export const lawn: Vec2[] = [
  [-541.2, -66.2],
  [-440.4, -66.2],
  [-440.4, 45],
  [-516.4, 45],
  [-516.4, 18],
  [-545, 18],
  [-544.3, -4],
  [-543.6, -20],
  [-541.2, -48.6],
]
/** Border below the garden front, seen in April 2002. */
export const border: Vec2[] = [
  [-522.4, -17.8],
  [-515.2, -17.8],
  [-515.4, 9],
  [-522.4, 9],
]

export default {
  bounds: [-545, -67, -440, 45],
  trees: [
    // Between the lawn and Memorial Court.
    [-521.2, -52.2, 10.4, 8],
    [-513.4, -55.2, 11.2, 7.6],
    [-494.3, -48.6, 15.4, 11.6],
    [-468.4, -56, 12, 7.6],
    [-457.2, -51.8, 12.7, 7.6],
    [-447.6, -50.6, 13.2, 8.8],
    // By the hostel, and two groups on the east side.
    [-520.2, -24.4, 11.6, 7.6],
    [-509.6, 10, 18.6, 11.8],
    [-502.6, 15.6, 12.4, 7.8],
    [-499.4, 36.2, 13.8, 12.6],
    [-446.4, -12.8, 13.4, 9.4],
    [-459.6, 19.4, 12.6, 5.6],
    [-463, 29, 16, 6],
  ],
} satisfies PlacePlan
