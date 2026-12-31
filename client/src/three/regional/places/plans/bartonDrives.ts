import type { Vec2 } from '../../../../geo'
import { solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// South side of w3997811. Front and aerial views of 107 in the 2026
// Bidwells listing, https://www.onthemarket.com/details/19589601/
// Heights and spreads estimated from the EA 1 m first and last returns
// above bare ground. Move the stems in towards their respective gardens,
// clear of drives and pavement. The cycleway is across the carriageway.
export const pots: Vec2[] = [
  [-1411.16, 651.81],
  [-1413.11, 651.37],
]

export default {
  bounds: [-1452, 628, -1397, 657],
  solids: solids.posts('planter', pots, 0.38, 0.51),
  walls: [
    [
      'east',
      [
        [-1399.12, 646.67],
        [-1401.07, 655.94],
      ],
      0.84,
      2.25,
    ],
    [
      'front',
      [
        [-1404.67, 645.36],
        [-1417.49, 641.14],
      ],
      1.28,
      1.31,
    ],
    [
      'west',
      [
        [-1422.51, 639.18],
        [-1424.31, 647.14],
        [-1424.17, 649.96],
      ],
      0.9,
      2.41,
    ],
    [
      'gate',
      [
        [-1422.64, 650.01],
        [-1424.09, 649.69],
      ],
      0.12,
      1.81,
    ],
  ],
  trees: [
    // 97 and 99. The tree beside 95 was retained in 16/0837/FUL.
    [-1357.87, 664.61, 10.8, 6.1],
    [-1368.7, 659.58, 13.5, 8.2],
    [-1377.76, 658.53, 11.7, 7.8],
    [-1393.78, 652.23, 6.2, 4.8],
    // Large tree inside the turn at 107. Two smaller trees at 109.
    [-1406.47, 646.48, 15.8, 13.7],
    [-1426.65, 641.31, 11, 7.6],
    [-1440.7, 641.41, 9.8, 6.4],
    // 111 and the eastern side of its garage.
    [-1445.98, 633.27, 14.7, 8.3],
    [-1463.93, 634.55, 9.8, 5.7],
  ],
} satisfies PlacePlan
