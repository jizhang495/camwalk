import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// D04 B696. Work from the north-east corner of w209786207, looking
// from the Driftway. Keep the mapped wing at the back of the building.
export const at = frameAt([-415.8, 855.4], Math.atan2(2.6, -23.9))

// Private fence w209786210. The line surveyed right on the Driftway
// overlaps its surface. Set the ends in and leave both approaches open.
// Keep at least 1.4 m clear towards the paths on the south.
export const screen = [at(-5.37, -0.59), at(-5.54, -13.92), at(27.1, -13.98), at(27.8, 4.326)]
export const front = [screen[3], at(14.61, 2.302)]
export const east = [at(-4.705, -11.974), at(-4.571, -2.153)]
export default {
  bounds: [-445, 846, -410, 871],
  homes: ['w209786207'],
  walls: [
    ['rear', screen, 0.114, 1.66],
    ['front', front, 0.812, 1.043],
    ['side', east, 0.987, 1.448],
  ],
  // EA TL4055 first returns, also the aerial in the 2018 Barton
  // Greenway consultation (p.46). The exact trunks are estimates.
  trees: [
    [-443.22, 860.3, 14.65, 9.558],
    [-442.19, 853.57, 13.73, 7.59],
    [-436.87, 851.49, 9.41, 5.28],
    [-411.7, 860.4, 5.12, 3.683],
  ],
} satisfies PlacePlan
