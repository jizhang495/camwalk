import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { offset } from '../../yardPlan'

// Metres north from the Yi Fang corner, then out towards Hills Road.
// The two leafless street trees in Mr Ignavy's view (14 March 2026)
// https://www.geograph.org.uk/photo/8271460 are estimated from the
// shop bays. Keep the stems behind the full 1.88 m footway of w49996514.
export const front: Vec2[] = [
  [1306.8, 1732.9],
  [1283, 1669.5],
]
export const along = (u: number, out: number) => offset(front, u, -out)
export const pits = [7.35, 23.56]

// Both mapped outlines are part of the same residential building. The
// tower rises through the base, so the existing footprint covers both.
export default {
  bounds: [1266, 1634, 1307, 1735],
  homes: ['w326545377', 'w384977572'],
  trees: [
    [...along(pits[0], 2.72), 10.3, 4.34],
    [...along(pits[1], 2.72), 9.36, 4.08],
  ],
} satisfies PlacePlan
