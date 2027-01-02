import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Front gardens on the south side of Madingley Road, from the cycle way to
// No. 31. Sources and estimates are in ../mathsCentreGardens.ts.
/** Hedges behind the footway, open at each drive. */
export const front: Vec2[][] = [
  [
    [-958.6, -811],
    [-966.4, -811.2],
  ],
  [
    [-973.6, -811.3],
    [-986.2, -811.6],
    [-1000.4, -811.8],
  ],
  [
    [-1004.9, -812.1],
    [-1016.6, -813.3],
    [-1027.4, -814.3],
  ],
  [
    [-1034.6, -815],
    [-1036.7, -815.2],
    [-1051.9, -818.5],
  ],
  [
    [-1059.1, -820.1],
    [-1063.7, -821.1],
    [-1065.3, -821.1],
  ],
  [
    [-1069.8, -822.2],
    [-1082.4, -826.2],
  ],
]
export const gate: Vec2[] = [front[4].at(-1)!, front[5][0]]
/** The eastern and western boundaries of No. 25 follow the sale plan
 * in madingleyVilla. Keep the two western outbuildings inside them. */
export const sides: Vec2[][] = [
  [
    [-990.6, -811],
    [-992.86, -803.24],
    [-995.9, -784.6],
  ],
  [
    [-1021.4, -812.8],
    [-1021.3, -807.4],
    [-1025.1, -788.8],
  ],
  [
    [-1050, -817.2],
    [-1048.8, -786.4],
  ],
]
export default {
  bounds: [-1084, -828, -957, -776],
  walls: [
    ...front.map((line, i): [string, Vec2[], number, number] => ['front' + i, line, 1, 1.9]),
    ['gate', gate, 0.24, 1.8],
    ...sides.map((line, i): [string, Vec2[], number, number] => ['side' + i, line, 0.8, 1.7]),
  ],
  // Tops in the survey of December 2019. Their kinds are not known.
  trees: [
    [-1075, -816.6, 8.6, 4.8],
    [-1042.5, -811.4, 9.4, 5],
    [-1049.6, -793.4, 9.4, 4.8],
    [-961.4, -802.4, 8.5, 5],
    // The open lawn and trees behind No. 25 follow the garden view in madingleyVilla.
    [-991.5, -770.6, 7.8, 4.6],
    [-1060, -776, 7.9, 4.4],
    [-1060.6, -768.6, 7.8, 4.4],
    [-1080.6, -766.6, 7, 4.4],
  ],
} satisfies PlacePlan
