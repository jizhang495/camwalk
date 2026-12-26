import type { PlacePlan } from '../../places'

// The two brick pillars are already within w23659404. The flagstaff stands
// out on the field, at (-2.6, 9.4) in the pavilion frame in ladyMargaretParts.
// Use the estimated size of the pole in the block.
export default {
  walls: [
    [
      'flagstaff',
      [
        [-596.814, -631.872],
        [-596.931, -631.899],
      ],
      0.12,
      7.6,
    ],
  ],
} satisfies PlacePlan
