import { boxAt } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { turned } from './wolfson'

type Vec2 = [number, number]
type Box = [Vec2, Vec2, Vec2, Vec2]
const corner = turned([-1058.5, 563.9], 9.14)
/** Metres south of the north end of the entrance front of the Lee Hall, and out from it. */
export const front = (u: number, v: number): Vec2 => corner(-v, u)
const box = (u: number, U: number, v: number, V: number): Box => [
  front(u, v),
  front(U, v),
  front(U, V),
  front(u, V),
]
const square = ([x, z]: Vec2, r: number): Box => [
  [x - r, z - r],
  [x + r, z - r],
  [x + r, z + r],
  [x - r, z + r],
]

export const gravel = [
  [1.6, 1.85],
  [9.8, 1.85],
  [15, 5.1],
  [15, 7.9],
  [12.4, 11.4],
  [10.3, 13.4],
  [1.8, 13.6],
  [0.6, 10.5],
  [-1.2, 8],
  [-1.2, 6.2],
].map(([u, v]) => front(u, v))
/** Raised beds: from, to along the front, then near and far. */
export const beds: [number, number, number, number][] = [
  [1.5, 4.3, 4.6, 6.6],
  [9.7, 12.7, 5.6, 7.4],
]
export const horse = front(-4.7, -15.5)
/** Middle of the pergola. It runs north from the corner of the hall. */
export const pergola = front(-4.6, -3.3)
export const ivy: Vec2[] = [front(-1.5, -5), front(-7.8, -5)]
// The standing bronze faces the library. The view through the passage gives
// its bearing and height. The view towards the clock locates it beside the
// crossing at the north-west corner of the lawn. Dimensions estimated.
// https://www.cambridge-colleges.co.uk/wp-content/uploads/2020/12/IMG_3786-1024x683.jpg
// https://www.wolfson.cam.ac.uk/sites/default/files/2020-03/39128355172_6df580492a_k.jpg
export const statue: Vec2 = [-1073.953, 597.579]
export const statueYaw = 0.498
export const seat = front(47, 10.8)
/** The two stone figures before the clock tower, drawn with the library. */
const figures: Vec2[] = [
  [-1064.1, 618.4],
  [-1064.4, 620.4],
]

// Maple in the right bed, size estimated. The library lawn is open in Stephen Craven's
// 25 August 2025 view (https://www.geograph.org.uk/photo/8138687). Estimate the north
// tree's stem 1.3 m south of the 5.76 m EA crown peak at [-1062.35, 598.22], allowing
// the same 2 m west registration as the other Wolfson trees.
export default {
  bounds: [-1079, 554, -1039, 612],
  walls: [['ivy', ivy, 0.8, 0.8]],
  solids: [
    ...beds.map((b, i): NonNullable<PlacePlan['solids']>[number] => ['bed' + i, box(...b), 0.45]),
    ['horse', box(-5.2, -4.2, -16.6, -14.4), 1.9],
    ['statue', boxAt(statue, statueYaw, 0.84, 0.778), 1.9],
    ['seat', square(seat, 0.6), 0.9],
    ...figures.map((at, i): NonNullable<PlacePlan['solids']>[number] => ['figure' + i, square(at, 0.4), 2.7]),
    ...[-7.4, -5.55, -3.7, -1.85].flatMap((u) =>
      [-4.3, -2.3].map((v): NonNullable<PlacePlan['solids']>[number] => [
        'post' + -u + -v,
        square(front(u, v), 0.1),
        2.4,
      ])
    ),
  ],
  trees: [
    [...front(11.2, 6.5), 3.4, 2.6, 'Acer'],
    [-1064.4, 599.5, 5.7, 5],
  ],
} satisfies PlacePlan
