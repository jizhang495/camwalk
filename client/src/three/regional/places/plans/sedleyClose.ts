import { planted, type Shrub } from '../../bramptonPlanting'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// D06 B784-07. The white gable at 44 stands just back from the
// Luard Road bend. Keep the sweep inside both pavements. The
// southern hedge at No. 35 ends before the separate garage drive.
// https://www.rightmove.co.uk/house-prices/cb2-8pn.html
export const close = frameAt([1119, 2293.5], Math.atan2(-12.6, 1.3))
export const garage = frameAt([1131.6, 2452.1], Math.atan2(-9.9, 0.7))
export const frontage = [garage(5.19, 7.41), garage(10.83, 7.41)]
// Small crown between the two front drives at 33 and 34. The EA
// surface reaches 4.7 m here. Align it to the mapped garden boundary.
export const between = frameAt([1132.7, 2469.7], Math.atan2(-15.1, 1.2))
export const bed: Shrub[] = [
  [...close(8.27, 0.93), 0.87, '#576a36'],
  [...close(9.34, 1.03), 0.72, '#768146'],
  [...close(10.85, 0.95), 0.96, '#435d2c'],
  [...close(12.34, 1.28), 1.38, '#627c47'],
  [...close(13.58, 2.17), 1.66, '#465e34'],
  [...close(13.76, 3.39), 1.23, '#6e8642'],
  [...between(17.18, 1.14), 0.82, '#6b7c42'],
  [...between(17.27, 1.88), 0.95, '#5d793f'],
  [...between(17.29, 4.87), 0.7, '#708049'],
  [...between(17.18, 5.51), 0.99, '#576a36'],
  [...between(17.25, 6.23), 0.87, '#678246'],
]
export default {
  bounds: [1112, 2292, 1136, 2489],
  trees: [[...between(17.24, 3.69), 4.7, 2.36]],
  walls: [['privet', frontage, 0.59, 0.97]],
  solids: planted(bed, []).solids,
} satisfies PlacePlan
