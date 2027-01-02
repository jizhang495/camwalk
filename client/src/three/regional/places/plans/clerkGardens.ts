import type { PlacePlan } from '../../places'

// D03 B438, garden returns at the east side of Clerk Maxwell Road.
// Keep the crossing w933634065 and the narrow path w422918017 between
// hedges open. The east return meets churchillPlayingField at the end
// of its last garden. The north return meets observatoryTurn.
export default {
  bounds: [-1510, -930, -1444, -878],
  walls: [
    [
      'north',
      [
        [-1492.74, -927.62],
        [-1484.61, -924.07],
        [-1476.25, -920.17],
        [-1466.14, -916.13],
        [-1456.47, -913.06],
        [-1446.68, -910.36],
      ],
      1.61,
      2.02,
    ],
    [
      'corner',
      [
        [-1486.73, -901.1],
        [-1488.26, -900.75],
        [-1489.81, -898.62],
        [-1491.99, -887.36],
        [-1493.38, -880.11],
      ],
      2.22,
      2.24,
    ],
    [
      'garden',
      [
        [-1474, -902.2],
        [-1478.84, -903.3],
        [-1481.88, -902.27],
        [-1483.01, -898.37],
        [-1484.92, -888.7],
        [-1486.42, -881.12],
      ],
      1.55,
      1.86,
    ],
  ],
  // Estimate crowns from the May 2018 view and the 11 December 2019
  // TL4055 surface. The 2022 autumn view still shows dense cover on
  // both sides of Clerk Maxwell Road. Leave the drive to the east open.
  trees: [
    [-1489, -927.82, 8.7, 7.91, 'Acer'],
    [-1483.68, -923.97, 9.73, 8.11, 'Prunus'],
    [-1480.02, -928.12, 10.8, 8.6, 'Taxus'],
    [-1474.28, -922.13, 12.72, 9.3, 'Quercus'],
    [-1467.55, -917.52, 7.57, 6.41, 'Acer'],
    [-1463.19, -918.71, 8.18, 6.14, 'Crataegus'],
    [-1488.17, -897.14, 9.48, 7.93, 'Acer'],
    [-1491.05, -892.51, 11.28, 9.04, 'Quercus'],
    [-1490.71, -886.43, 9.67, 8.51, 'Fraxinus'],
    [-1493.72, -882.71, 11.75, 8.05, 'Acer'],
    [-1482.81, -895.6, 9.45, 8.12, 'Acer'],
    [-1484.06, -889.87, 8.13, 7.08, 'Taxus'],
    [-1484.29, -882.74, 13.27, 9.78, 'Acer'],
    [-1478.66, -900.1, 9.68, 7.92, 'Prunus'],
    [-1475.17, -895.78, 9.74, 7.11, 'Fraxinus'],
    [-1471.09, -890.21, 10.82, 7.78, 'Acer'],
    [-1463.38, -892.34, 7.47, 6.1, 'Crataegus'],
  ],
} satisfies PlacePlan
