import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Looking south down Gough Way, April 2026. A tall hedge follows the
// eastern path round the fork. Birches stand on the green, with a lamp
// and double yellow lines by the side street.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=7oGFabbaGaMPouDolYNGug&heading=162.27&pitch=-6.30&fov=90
// EA TL4055, 11 December 2019. Last returns above the terrain put the
// two eastern crowns on w4260772 at about 11 and 8 m. Keep the mapped
// trunks. Species per tree, crown widths, hedge trim and lamp siting
// are estimates. Leave both trees on the approach as mapped.
// https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
// https://environment.data.gov.uk/dataset/13787b9a-26a4-4775-8523-806d13af58fc
export const lamp: Vec2 = [-1576.78, 445.83]
const [x, z] = lamp

export default {
  bounds: [-1587, 427, -1558, 449],
  trees: [
    [-1570.1, 459.9, 10.7, 6.1, 'Betula'],
    [-1562.9, 464.8, 8.1, 4.1, 'Betula'],
  ],
  walls: [
    [
      'w176193852-gate',
      [
        [-1570.35, 427.37],
        [-1569.88, 430.39],
        [-1568.98, 433.07],
      ],
      0.84,
      1.83,
    ],
    [
      'w176193852-corner',
      [
        [-1569.01, 432.99],
        [-1566.53, 436.91],
        [-1564.29, 440.04],
        [-1562.62, 441.75],
        [-1560.81, 443.09],
        [-1558.58, 444.47],
      ],
      1.04,
      2.38,
    ],
  ],
  solids: [
    [
      'lamp',
      [
        [x - 0.09, z - 0.09],
        [x + 0.09, z - 0.09],
        [x + 0.09, z + 0.09],
        [x - 0.09, z + 0.09],
      ],
      6.05,
    ],
  ],
} satisfies PlacePlan
