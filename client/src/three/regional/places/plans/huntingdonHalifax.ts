import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// Metres along the surveyed walls of 116, 114–106 and 104, then towards the road.
// The birch group follows the old photograph. Allow room for growth.
// The tree in front of 104 also appears on the view from Halifax Road.
const cottage = frameAt([-866.9, -1480], -Math.atan2(9.5, 10.7))
const villas = frameAt([-853.9, -1466.2], -Math.atan2(19.1, 24.8))
const pair = frameAt([-826.9, -1447.2], -Math.atan2(10.7, 13.9))
// No. 116's main block starts 1.25 m along the plot and sits 22 cm
// back from the mapped line. The slope of each facet follows bayRing.
export const wingBay = { centre: 10.24, wide: 2.41, out: 0.71 }
const u = 1.25 + wingBay.centre
const half = wingBay.wide / 2
const face = half - 0.86 * wingBay.out
const v = wingBay.out - 0.22

export default {
  solids: [
    [
      'cottage-bay',
      [cottage(u - half, -0.22), cottage(u - face, v), cottage(u + face, v), cottage(u + half, -0.22)],
      2.69,
    ],
  ],
  bounds: [-873, -1480, -814, -1434],
  trees: [
    [...cottage(8.28, 3.49), 6.71, 3.55, 'Betula'],
    [...cottage(10.1, 5.1), 7.52, 3.64, 'Betula'],
    [...cottage(9.13, 7.41), 6.44, 3.06, 'Betula'],
    [...cottage(1.3, 4.86), 5.55, 2.52],
    [...villas(30.1, 6.88), 6.78, 4.82],
    [...pair(9.65, 6.18), 10.34, 7.71],
  ],
} satisfies PlacePlan
