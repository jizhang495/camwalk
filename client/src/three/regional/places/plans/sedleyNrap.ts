import { planted, type Shrub } from '../../bramptonPlanting'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// D06 B784-07. Left and right seen from the road. The 2009 street
// photograph shows dark slatted gates on the right, meeting the wall
// a little behind the corner glazing, and a low timber boundary on
// the left. Estimate their depth and height. Keep the pavement clear.
// https://www.cambridge2000.com/cambridge2000/html/2009/P62134736e.html
export const at = frameAt([1138, 2546.7], Math.atan2(-8.2, 0.4))
export const boundary = [at(-0.48, 6.83), at(-0.48, -1.38)]
export const gate = [at(8.19, -2.24), at(12.56, -2.24)]

// Next door the photographs and particulars listed by Savills in June 2026 show
// a semicircular bed, gravel loop and clipped shrubs below the windows.
// Both drive entrances stay open. Estimate the tree and shrub heights.
// https://www.rightmove.co.uk/properties/89546481
export const gault = frameAt([1138.1, 2526.5], Math.atan2(-19.1, 1.3))
export const margin = [gault(-1.96, 8.83), gault(-1.96, 2.14), gault(-1.58, 1.47)]
export const pales = [{ line: [gault(3.72, 8.31), gault(14.66, 8.31)], tint: '#d3bf96' }]
export const border: Shrub[] = [
  [...gault(-0.34, 1.43), 2.59, '#3b5529'],
  [...gault(1.08, 1.23), 2.08, '#45612b'],
  [...gault(2.38, 1.57), 1.24, '#719339'],
  [...gault(4.54, 1.12), 1.85, '#40552e'],
  [...gault(8.35, 1.19), 1.68, '#567638'],
  [...gault(9.56, 1.38), 2.47, '#46632d'],
  [...gault(14.74, 1.39), 1.39, '#758645'],
  [...gault(18.35, 1.16), 1.83, '#496834'],
  [...gault(5.29, 7.66), 0.95, '#7c8f40'],
  [...gault(7.32, 7.13), 1.23, '#52652d'],
  [...gault(9.05, 6.74), 0.84, '#866243'],
  [...gault(12.08, 7.01), 1.62, '#49622a'],
  [...gault(13.55, 7.71), 1.06, '#718c42'],
]
const beds = planted(border, pales)

export default {
  walls: [
    ['boundary', boundary, 0.11, 1.43],
    ['double-gate', gate, 0.14, 2.21],
    ['margin', margin, 0.56, 1.35],
    ...beds.walls,
  ],
  solids: beds.solids,
  trees: [[...gault(5.73, 7.25), 5.16, 3.77]],
  bounds: [1127, 2524, 1141, 2560],
} satisfies PlacePlan
