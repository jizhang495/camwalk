import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

/** Metres to the north-west along the car park front of Buckingham Court from its corner by the bridge, then out from it. */
export const yard = (s: number, d: number): Vec2 => [
  -213.3 - 0.7162 * s - 0.698 * d,
  -646.2 - 0.6979 * s + 0.7162 * d,
]
/** Along the front, for local X, and out from it, for local Z. */
export const yardYaw = Math.atan2(0.6979, -0.7162)
export const bays = { from: 5.9, to: 11.1, width: 2.45, rows: [[-7.5, 5] as Vec2, [15.6, 6] as Vec2] }
/** Low wall with railings behind the bays, and the gap for walkers between its two lengths. */
export const railings: Vec2[] = [
  [-8.6, 13.1],
  [15.1, 31],
]
export const railingLine = 11.95
export const lamp: Vec2 = [13.1, railingLine]
export const bollard: Vec2 = [14.1, 11.4]
// The survey of December 2019 shows cars in these places.
export const cars: { s: number; d: number; paint: number; out: boolean }[] = [
  { s: -1.4, d: 8.4, paint: 2, out: true },
  { s: 3.5, d: 8.5, paint: 5, out: false },
  { s: 16.8, d: 8.4, paint: 1, out: true },
  { s: 19.3, d: 8.6, paint: 4, out: true },
  { s: 26.6, d: 8.5, paint: 3, out: false },
]
const block = (s: number, d: number, w: number, deep: number): [Vec2, Vec2, Vec2, Vec2] => [
  yard(s - w / 2, d - deep / 2),
  yard(s + w / 2, d - deep / 2),
  yard(s + w / 2, d + deep / 2),
  yard(s - w / 2, d + deep / 2),
]

export default {
  bounds: [-246, -669, -205, -629],
  walls: railings.map(([from, to], i) => [
    'railing-' + i,
    [yard(from, railingLine), yard(to, railingLine)],
    0.36,
    1.5,
  ]),
  solids: cars.map(({ s, d }, i) => ['car-' + i, block(s, d, 1.8, 4.3), 1.5]),
} satisfies PlacePlan
