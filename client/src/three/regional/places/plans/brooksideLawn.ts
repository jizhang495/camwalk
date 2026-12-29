import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { beside } from './brookside'

// Garden w206540639 opposite Nos. 5 and 6 Brookside. N Chadwick,
// 16 July 2023, CC BY-SA 2.0, https://www.geograph.org.uk/photo/7780757
// Meet the existing west rail of w148699120. The lower end disappears
// below the photograph. Estimate its length and leave the bank open.
export const divider: Vec2[] = [beside(932.13, -3.5), [348, 931.28]]
export const railHeight = 0.91

export default {
  bounds: [347, 917, 362, 939],
  walls: [['divider', divider, 0.09, railHeight + 0.06]],
  // The EA first returns reach 20.6 m north of the lawn and 21.8 m
  // south. The taller trees are in the main Brookside plan. Estimate
  // the two smaller trees beneath those crowns from the rail and bays.
  trees: [
    [357.8, 918.4, 10.8, 4.35],
    [360.5, 931.64, 7.33, 3.3],
  ],
} satisfies PlacePlan
