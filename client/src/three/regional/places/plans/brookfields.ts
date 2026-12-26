import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Garden wall of Brookfields Hospital along Mill Road, from the Mill House to the
// drive. ../brookfields.ts draws it and names the photographs. Its line carries on
// the front of the Mill House. The drive and the footway beside it stay open.
const a: Vec2 = [2490.2, 838.5],
  b: Vec2 = [2504.8, 842.8]
const d = Math.hypot(b[0] - a[0], b[1] - a[1])
/** U metres along the front of the Mill House, V metres behind it. */
export const at = (u: number, v: number): Vec2 => [
  a[0] + ((b[0] - a[0]) * u + (b[1] - a[1]) * v) / d,
  a[1] + ((b[1] - a[1]) * u - (b[0] - a[0]) * v) / d,
]
export const thick = 0.24
export const high = 2.35,
  low = 1.1
export const door = { from: -1.75, to: -0.85, high: 2.05 }
/** The top falls in a curve between the high and the low wall: place and height. */
export const sweep: Vec2[] = [
  [-7, high],
  [-7.3, 2.3],
  [-7.6, 2.12],
  [-7.9, 1.84],
  [-8.2, 1.52],
  [-8.5, 1.27],
  [-8.8, 1.14],
  [-9.1, low],
]
/** Two piers with the curved wall between them at the mouth of the drive. */
export const piers: Vec2[] = [
  [-24.75, 0.05],
  [-29.1, 1.9],
]
export const curve: Vec2[] = [
  [-25.05, 0.05],
  [-26.4, 0.14],
  [-27.6, 0.55],
  [-28.5, 1.15],
  [-28.95, 1.65],
]
const v = 0.02
export const line = (from: number, to: number): Vec2[] => [at(from, v), at(to, v)]
const square = ([u, v]: Vec2, r: number): [Vec2, Vec2, Vec2, Vec2] => [
  at(u - r, v - r),
  at(u + r, v - r),
  at(u + r, v + r),
  at(u - r, v + r),
]
export const pier = 0.33

export default {
  bounds: [2459, 805, 2492, 840],
  walls: [
    ['corner', line(door.to, -0.02), thick, high],
    ['door', line(door.from, door.to), 0.12, door.high],
    ['high', line(-7, door.from), thick, high],
    ['sweep', line(sweep.at(-1)![0], -7), thick, 1.6],
    ['low', line(-24.5, sweep.at(-1)![0]), thick, low],
    ['curve', curve.map((p) => at(...p)), thick, low],
  ],
  solids: piers.map((p, i) => ['pier-' + i, square(p, pier), 1.65]),
} satisfies PlacePlan
