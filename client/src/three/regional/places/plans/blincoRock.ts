import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { offset } from '../../yardPlan'

// Segment 1 of w3811741, from the bend towards Rock Road. Right is south.
export const axis: Vec2[] = [
  [1520.1, 2035.5],
  [1678.4, 2005.8],
]
export const at = (s: number, r: number) => offset(axis, s, r)

// John Sutton, 12 January 2026, https://www.geograph.org.uk/photo/8233034.
// The crown on the south side subtends about 10° by 13° from Rock Road.
// EA 1 m returns to 9.51 m near (1610.65, 2024.18). Estimate the
// higher bare top and put the stem behind the rail, clear of the gate.
export default {
  // The place painter covers the road and drive. Region streams trees
  // separately by their stems.
  bounds: [1635, 1998, 1675, 2017],
  trees: [[...at(92.3, 5.55), 14.1, 11.7]],
} satisfies PlacePlan
