import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

type Quad = [Vec2, Vec2, Vec2, Vec2]

// Mapped long frontages of w126246128 (points 0–9) and w126246147 (0–1).
// Positive depth runs out into the forecourts towards Carlton Way.
export const pubYaw = 1.182635
export const pubAt = (u: number, d: number): Vec2 => [
  94.1 + 0.378487 * u + 0.925607 * d,
  -1999.9 - 0.925607 * u + 0.378487 * d,
]
export const shopAt = (u: number, d: number): Vec2 => [
  118.1 + 0.386953 * u + 0.9221 * d,
  -2030.1 - 0.9221 * u + 0.386953 * d,
]
function pad(at: typeof pubAt, x: number, d: number, w: number, v: number): Quad {
  return [
    at(x - w / 2, d - v / 2),
    at(x + w / 2, d - v / 2),
    at(x + w / 2, d + v / 2),
    at(x - w / 2, d + v / 2),
  ]
}

// Leave a drive through the wall for w121179139 and a gap on either
// side of the shop wall for the two mapped footways to the arcade.
export const walls: [Vec2, Vec2][] = [
  [pubAt(-6.87, 11.19), pubAt(17.48, 15.51)],
  [pubAt(27.28, 15.51), pubAt(35.91, 15.59)],
  [shopAt(2.28, 4.56), shopAt(18.69, 4.56)],
  [shopAt(21.87, 4.56), shopAt(24.25, 4.56)],
]
export const pickets: [Vec2, Vec2][] = [
  [pubAt(0.59, 0.13), pubAt(0.59, 2.69)],
  [pubAt(0.59, 2.69), pubAt(2.61, 2.69)],
  [pubAt(4.58, 2.69), pubAt(5.99, 2.69)],
  [pubAt(5.99, 2.69), pubAt(5.99, 0.51)],
]
// Carry the canopy beyond the turn of the paved footway w126946613.
export const projection = 3.241
export const posts = [0.016, 4.72, 9.56, 15.56, 19.49, 24.15]
export const tables: Vec2[] = [
  [13.48, 1.09],
  [18.98, 3.64],
  [-4.67, 2.38],
  [-4.67, 5.14],
  [-4.67, 7.94],
  [-1.38, 2.31],
  [-1.38, 5.03],
  [-1.38, 7.86],
  [2.21, 8.65],
  [5.26, 9.24],
]
export const boxes: Vec2[] = [
  [10.81, 2.36],
  [13.16, 2.73],
  [15.45, 2.98],
  [17.22, 4.56],
]
export const tent: Vec2[] = [
  [-2.94, 0.66],
  [0.169, 0.66],
  [-2.94, 3.96],
  [0.169, 3.96],
]
export const boards: [Vec2, Vec2][] = [
  [pubAt(13.862, 14.868), pubAt(16.078, 15.261)],
  [pubAt(28.772, 15.521), pubAt(30.993, 15.542)],
]
const garden = pubAt(2.56, 5.21)

export default {
  // Its asphalt meets the pale pub apron inside the wall.
  ways: ['w121179139'],
  bounds: [88, -2055, 134, -1985],
  trees: [[garden[0], garden[1], 9.68, 9.32]],
  walls: [
    ...walls.map((line, i): [string, Vec2[], number, number] => [
      'coping-' + i,
      line,
      0.244,
      i < 2 ? 1.01 : 0.72,
    ]),
    ...boards.map((line, i): [string, Vec2[], number, number] => ['board-' + i, line, 0.104, 2.61]),
    ...pickets.map((line, i): [string, Vec2[], number, number] => ['pickets-' + i, line, 0.076, 0.81]),
  ],
  solids: [
    ...posts.map((x, i): [string, Quad, number] => [
      'post-' + i,
      pad(shopAt, x, projection, 0.257, 0.268),
      2.98,
    ]),
    ...tent.map(([x, d], i): [string, Quad, number] => ['canopy-' + i, pad(pubAt, x, d, 0.086, 0.086), 2.206]),
    ...tables.map(([x, d], i): [string, Quad, number] => ['table-' + i, pad(pubAt, x, d, 1.7, 1.5), 0.76]),
    ...boxes.map(([x, d], i): [string, Quad, number] => ['planter-' + i, pad(pubAt, x, d, 1.31, 0.432), 0.64]),
    ['bar-steps', pad(pubAt, 23.155, 0.56, 1.59, 1.12), 1.36],
    ['lounge-slope', pad(pubAt, 3.53, 1.16, 1.486, 2.32), 1.31],
    ['pier-south', pad(pubAt, 17.48, 15.51, 0.52, 0.52), 1.43],
    ['pier-north', pad(pubAt, 27.28, 15.51, 0.52, 0.52), 1.43],
  ],
} satisfies PlacePlan
