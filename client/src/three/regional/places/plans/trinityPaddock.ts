import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// South Paddock w337186663. Sightlines to the small board from Garret
// Hostel Lane and its bridge intersect just west of footway w218221812.
// Christopher Hilton, 30 April 2017, https://www.geograph.org.uk/photo/5982944
// John Sutton, 30 March 2026, https://www.geograph.org.uk/photo/8282533
export const board: Vec2 = [-265.86, -283.51]
export const nearDrain: Vec2 = [-290.04, -201.85]

export default {
  bounds: [-296, -298, -263, -199],
  // Separate 14.1 m EA return between l1241150 and the 15 m crown
  // to its east. Root and spread estimated on the grassy strip.
  trees: [[...nearDrain, 14.1, 5.65]],
  walls: [
    [
      'notice',
      [
        [board[0] - 0.27, board[1]],
        [board[0] + 0.27, board[1]],
      ],
      0.06,
      0.68,
    ],
  ],
} satisfies PlacePlan
