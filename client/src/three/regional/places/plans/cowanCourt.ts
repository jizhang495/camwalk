import { box, type Grid } from '../../churchillCollegeGrids'
import type { PlacePlan } from '../../places'

// D02 B403, r6656412. Jim Barton, 6 July 2024, Geograph 7818478.
// Coordinates in the grid of the building. Estimated from the north-east
// corner and the path to the door, w448517768. The tables can move.
export const cowan: Grid = { at: [-1180.7, -905], yaw: -0.3867 }
export const seat: [number, number] = [35.2, -37.79]
export const tables = [21.15, 23.15, 25.15]
export const tableLine = -39.03
export const lowLight: [number, number] = [46.6, -46.73]

export default {
  bounds: [-1153, -938, -1118, -920],
  // Young tree in front of the east windows. Six more birches in the
  // gaps between the eight already in churchillCollege. Estimates from
  // EA 1 m first returns, TL4055 (2022, OGL v3), and Geograph 7818432.
  trees: [
    [-1127.45, -922.02, 4.38, 3.68],
    [-1146.4, -920.05, 5.7, 2.45, 'Betula'],
    [-1150.48, -917.17, 5, 2.3, 'Betula'],
    [-1165.63, -912.61, 6.24, 2.5, 'Betula'],
    [-1153.63, -912.26, 5.98, 2.6, 'Betula'],
    [-1159.74, -908.43, 4.52, 2.3, 'Betula'],
    [-1156.77, -907.35, 4.47, 2.25, 'Betula'],
  ],
  solids: [
    ['bench', box(cowan, seat[0] - 1.05, seat[1] - 0.24, seat[0] + 1.05, seat[1] + 0.24), 0.9],
    ...tables.map((x, i): NonNullable<PlacePlan['solids']>[number] => [
      'table-' + i,
      box(cowan, x - 0.85, tableLine - 0.75, x + 0.85, tableLine + 0.75),
      0.76,
    ]),
    [
      'path-light',
      box(cowan, lowLight[0] - 0.11, lowLight[1] - 0.1, lowLight[0] + 0.11, lowLight[1] + 0.1),
      0.56,
    ],
  ],
} satisfies PlacePlan
