import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

/** Fronts of the workshop and the public house, from the south, and the depth of each to the footway. */
export const yards: [Vec2, Vec2][] = [
  [
    [-456, -1268.2],
    [-455.12, -1286.2],
  ],
  [
    [-459.13, -1214],
    [-458.53, -1231.5],
  ],
]
// A short overlap closes the seam under the back edge of w991564585.
export const deep = [3.21, 4]
// EA 1 m returns of 1.70–1.79 m above ground along the brick ends.
// Include the 60 mm coping in the solid. Keep the footway ends fixed.
export const cheekHeight = 1.77
export const cheeks: Vec2[][] = [
  [
    [-456.08, -1268.45],
    [-453.5, -1268.55],
  ],
  [
    [-455.22, -1286],
    [-452.7, -1286.1],
  ],
]
// Geograph 7796845, 27 April 2024. Positions estimated from the two
// cheeks. Keep both feet of the high board off the 1.64 m mapped walk
// and the timber pole clear of the neighbouring garden corner.
export const signFeet: [Vec2, Vec2] = [
  [-450, -1285.72],
  [-452.38, -1285.83],
]
export const pole: Vec2 = [-453.16, -1268.31]
export const tables: Vec2[] = [
  [-457.4, -1216.3],
  [-457, -1228.8],
]
export const post: Vec2 = [-456.5, -1224.6]
const box = ([x, z]: Vec2, w: number, d: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - w, z - d],
  [x - w, z + d],
  [x + w, z + d],
  [x + w, z - d],
]

// Yards of the tyre workshop and of The Grapes on Histon Road.
export default {
  bounds: [-460, -1288, -449, -1212],
  walls: cheeks.map((line, i): [string, Vec2[], number, number] => ['cheek-' + i, line, 0.24, cheekHeight]),
  solids: [
    ...tables.map((p, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
      'table-' + i,
      box(p, 0.72, 0.85),
      0.75,
    ]),
    ['post', box(post, 0.09, 0.09), 4.6],
    ['pole', box(pole, 0.12, 0.12), 7.36],
    ['sign-kerb', box(signFeet[0], 0.04, 0.04), 3.26],
    ['sign-yard', box(signFeet[1], 0.04, 0.04), 3.26],
  ],
} satisfies PlacePlan
