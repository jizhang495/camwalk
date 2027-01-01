import type { PlacePlan } from '../../places'

// D08, south edge of The Reach (w148820820). Only the woody core of
// the thicket impedes a walker. Keep the meadow side free to w147135383.
export default {
  bounds: [2695, -1799, 2763, -1782],
  walls: [
    [
      'thorn',
      [
        [2722.6, -1790.15],
        [2726.1, -1790.35],
        [2728.2, -1791.35],
      ],
      1.12,
      1.7,
    ],
  ],
} satisfies PlacePlan
