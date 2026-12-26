import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The shared green and the corners of Manhattan Drive. The houses, their gardens, the
// lamps and the cars are in streets/w3994652.ts.
//
// Seen, for looking only:
// https://www.rightmove.co.uk/properties/88909533 (26 May 2026): the green before 7 to 11
// with its two trees, the turquoise bench, the low stone wall and the path beside 11
// https://www.onthemarket.com/details/12539633: the tall hedge, the wall and the green
// cabinet beside 5, and the white posts at the corner of Midsummer Meadows
// https://www.geograph.org.uk/photo/5810684 (17 June 2018): the round tree beside 34 behind
// a low rail with reflectors, and double yellow lines on the odd side
// The other trees stand in the 1 m height survey of the Environment Agency of 11 December
// 2019, the one before 10 as a wide open crown, 11 m high. Trunks which it has on the footway
// are moved behind it. Heights of the two on the green are estimates.

/** Mapped line of the road from Midsummer Meadows to Cutter Ferry Lane. */
export const axis: Vec2[] = [
  [1108.9, -864.4],
  [1114.3, -859.4],
  [1130.4, -808.5],
  [1142.9, -777.1],
]
const [ux, uz] = [0.3016, 0.9534]
/** Metres along the road from the bend by the green, then to the east of its line. */
export const at = (along: number, east: number): Vec2 => [
  axis[1][0] + ux * along + uz * east,
  axis[1][1] + uz * along - ux * east,
]

/** Tarmac path to the gap between 11 and 15, which is too narrow for a walker here. */
export const passage: Vec2[] = [at(16.35, 4.7), at(16.35, 9), at(16.6, 11), at(16.62, 22)]
export const bench = { at: at(13.4, 7.4), yaw: Math.atan2(-uz, ux) }
export const wall: Vec2[] = [at(15.4, 5.1), at(15.5, 9)]
export const border: Vec2[] = [at(15.75, 5.4), at(15.8, 9)]
export const tall: Vec2[] = [at(-0.7, 7.2), at(-0.75, 12.2)]
export const low: Vec2[] = [at(-1.6, 5.9), at(0.8, 5.65)]
export const cabinet: Vec2 = at(3.5, 5.6)
export const posts: Vec2[] = [
  [1120.9, -879.9],
  [1120.8, -878.5],
  [1120.7, -877.1],
]
/** Low timber rail round the grass beside 34. */
export const rail: Vec2[] = [
  [1130.2, -795.8],
  [1131.6, -792.1],
  [1130.5, -789.8],
  [1125.6, -788.8],
  [1119, -790.5],
  [1113.8, -791.8],
]
/** Front path of 3 from its garden to the pavement. */
export const path: Vec2[] = [
  [1120.8, -869.58],
  [1118, -868.71],
]

type Corners = [Vec2, Vec2, Vec2, Vec2]
const box = ([x, z]: Vec2, half: number): Corners => [
  [x - half, z - half],
  [x + half, z - half],
  [x + half, z + half],
  [x - half, z + half],
]
export default {
  bounds: [1112, -882, 1147, -776],
  trees: [
    [...at(9.2, 7.1), 8, 6.6],
    [...at(4.4, 7.7), 7.4, 5.6],
    [...at(18.7, 5.9), 6.6, 4.4],
    [1121.6, -867.2, 7, 5, 'Salix'],
    [1089, -852.4, 11.5, 11.5],
    [1126.2, -791.2, 6.6, 6],
  ],
  walls: [
    ['wall', wall, 0.3, 0.5],
    ['border', border, 0.4, 0.7],
    ['tall-hedge', tall, 1.2, 2.2],
    ['low-wall', low, 0.3, 0.5],
    ['rail', rail, 0.12, 0.65],
  ],
  solids: [
    ['bench', box(bench.at, 0.5), 0.85],
    ['cabinet', box(cabinet, 0.4), 1.3],
    ...posts.map((p, i): [string, Corners, number] => ['post-' + i, box(p, 0.08), 0.8]),
  ],
} satisfies PlacePlan
