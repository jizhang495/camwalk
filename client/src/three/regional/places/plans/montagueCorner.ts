import type { PlacePlan } from '../../places'

// Boundaries at the west end of Montague Road, behind 16 and 18 De Freville Avenue.
export default {
  bounds: [990, -1184, 1042, -1142],
  walls: [
    [
      'hedge-16',
      [
        [992.7, -1180.9],
        [994, -1178.8],
        [1020.3, -1175.6],
      ],
      0.55,
      1.15,
    ],
    [
      'hedge-18',
      [
        [1007.3, -1165.3],
        [1020.6, -1163.7],
      ],
      0.7,
      1.6,
    ],
    [
      'low-wall',
      [
        [1021, -1163.7],
        [1024.6, -1163.25],
      ],
      0.24,
      0.5,
    ],
  ],
} satisfies PlacePlan
