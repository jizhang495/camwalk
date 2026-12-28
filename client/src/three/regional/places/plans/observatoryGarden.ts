import type { PlacePlan } from '../../places'

// Cambridge Observatory w23439371. Mike Peel's two south views on 29 September
// 2026 (Institute of Astronomy, Cambridge 2026 39 and 40, Wikimedia Commons)
// show the canopy either side of the drive and a palm between the first two
// window axes on each side. Positions, dimensions and plant forms are estimates.
export const palms: [x: number, z: number, crown: number][] = [
  [-1526.4, -1172.87, 6.85],
  [-1507.6, -1172.74, 7.62],
]

type Solid = NonNullable<PlacePlan['solids']>[number]
export default {
  bounds: [-1552, -1191, -1490, -1160],
  // Same square as a place tree between the wall and w137226491.
  solids: palms.map(
    ([x, z], i): Solid => [
      'palm-' + i,
      [
        [x - 0.2, z - 0.2],
        [x + 0.2, z - 0.2],
        [x + 0.2, z + 0.2],
        [x - 0.2, z + 0.2],
      ],
      3,
    ]
  ),
  trees: [
    // West of the fork, then the crown visible above the library roof.
    [-1549.1, -1164.6, 25.2, 25.4],
    [-1552.6, -1175.9, 9.6, 12.6, 'Taxus'],
    [-1549.6, -1179.7, 6.4, 7.8, 'Taxus'],
    [-1552.8, -1171.6, 5.1, 6.1, 'Taxus'],
    [-1536.8, -1199.6, 14.4, 16.6],

    // High spreading limbs and a lower, darker edge beside the east arm.
    [-1494.7, -1157.6, 21.6, 23.8],
    [-1499.3, -1152.7, 18.8, 18.4],
    [-1492.6, -1163.5, 10, 12.6, 'Taxus'],
    [-1495.8, -1162.2, 6.8, 9.2, 'Taxus'],
    [-1497, -1155.1, 6.2, 8.8, 'Taxus'],
  ],
  walls: [
    [
      'west-fork',
      [
        [-1550.9, -1166.9],
        [-1551, -1165.2],
        [-1549.5, -1163.5],
        [-1544.7, -1160.6],
      ],
      1.28,
      2.4,
    ],
    // Mark Hurn, 21 March 2007, geograph.org.uk/photo/372511. Only the
    // recessed return has room for clipping beside service lane w23428781.
    [
      'east-return',
      [
        [-1491.34, -1187.87],
        [-1491.34, -1189.83],
      ],
      0.62,
      3.16,
    ],
  ],
} satisfies PlacePlan
