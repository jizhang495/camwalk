import type { PlacePlan } from '../../places'

// North end of the Master's Garden (w158913943) next to the Warehouse.
// EA 1 m first returns near [-96,-590] rise 3.5 m above the lawn while
// the last returns reach the ground. Keep the middle of the arbour clear.
// https://coulson.co.uk/wp-content/uploads/2026/07/Ext-35-scaled.jpg
export const arbour = { west: -98.34, east: -95.33, front: -593.14, back: -586.44 }
const { west, east, front, back } = arbour
export default {
  bounds: [-104, -607, -93, -584],
  walls: [
    [
      'left',
      [
        [west, front],
        [west, back],
      ],
      0.42,
      2.19,
    ],
    [
      'right',
      [
        [east, front],
        [east, back],
      ],
      0.42,
      2.19,
    ],
    [
      'rail',
      [
        [west - 1.174, front],
        [west, front],
      ],
      0.07,
      1.087,
    ],
  ],
} satisfies PlacePlan
