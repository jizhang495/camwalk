import type { Vec2 } from '../../../../geo'
import { boxAt, solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { offset } from '../../yardPlan'

// The garage at 97 is used from the west side. The house frame follows
// the 4.81 m edge on the street. The garden room and table are beyond
// the mapped rectangle, in the 2026 Cheffins floor plan and garden view.
export const at97 = (u: number, d: number) =>
  offset(
    [
      [-1361.2, 666.1],
      [-1365.8, 664.7],
    ],
    u,
    -d
  )
export const table = at97(2.62, 22.45)
export const tableYaw = Math.atan2(1.4, -4.6)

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
  bounds: [-1452, 628, -1353, 706],
  solids: [
    ...solids.posts('planter', pots, 0.38, 0.51),
    ['garden-room', [at97(-2.04, 11.6), at97(0, 11.6), at97(0, 16.9), at97(-2.04, 16.9)], 2.75],
    ['table', boxAt(table, tableYaw, 1.88, 0.91), 0.84],
  ],
  walls: [
    ['east-97', [at97(-4.85, -4.19), at97(-4.75, 11.17), at97(-4.18, 23.19), at97(-5.54, 38.76)], 1.11, 1.91],
    ['west-97', [at97(15.05, 2.06), at97(14.34, 12.84), at97(13.2, 23.69), at97(11.27, 37.65)], 1.18, 1.84],
    ['front-97', [at97(-4.66, -5.42), at97(2.16, -5.73), at97(3.12, -1.27)], 1.08, 1.68],
    ['gate-97', [at97(10.13, 5.81), at97(14.63, 5.83)], 0.133, 1.781],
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
    // Trees that overlap the garden in the Cheffins view from the south.
    [-1385.9, 685.6, 6.7, 4.4],
    [-1380.3, 687.5, 6.1, 4.6],
    [-1377.9, 693.4, 5.8, 4.2],
    [-1379.8, 703.3, 13.2, 9.8],
    [-1399.1, 704.7, 7.2, 4.6],
    [-1384.1, 710.4, 6, 5.2],
    [-1392.8, 716.9, 11.4, 7.4],
    [-1397.4, 719.9, 10, 6.6],
    [-1368.4, 706.8, 7, 4.4],
    [-1366.9, 715.2, 8.2, 6.1],
    // Large tree inside the turn at 107. Two smaller trees at 109.
    [-1406.47, 646.48, 15.8, 13.7],
    [-1426.65, 641.31, 11, 7.6],
    [-1440.7, 641.41, 9.8, 6.4],
    // 111 and the eastern side of its garage.
    [-1445.98, 633.27, 14.7, 8.3],
    [-1463.93, 634.55, 9.8, 5.7],
  ],
} satisfies PlacePlan
