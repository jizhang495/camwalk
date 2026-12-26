import type { PlacePlan } from '../../places'

// Garden hedges of De Freville Avenue along its side streets.
export default {
  bounds: [922, -1170, 1020, -960],
  walls: [
    [
      'aylestone-65',
      [
        [945, -963.6],
        [924.6, -966.3],
      ],
      0.7,
      1.65,
    ],
    [
      'hamilton-11',
      [
        [961.4, -1168.05],
        [946.2, -1166.25],
      ],
      0.6,
      1.15,
    ],
    [
      'hamilton-garden',
      [
        [946, -1166.2],
        [937.4, -1165.2],
      ],
      0.8,
      1.9,
    ],
    [
      'humberstone-46',
      [
        [1002.8, -1061.6],
        [1017, -1059.85],
      ],
      0.8,
      1.5,
    ],
  ],
  // The broad tree at the corner of 65.
  trees: [[942.9, -962.5, 5.5, 4.4]],
} satisfies PlacePlan
