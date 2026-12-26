import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Rivar Place, the path to eight cottages behind Rivar House, and the yard beside it.
// ../rivarPlace.ts paints the ground, the planted strip, the pots and the cars.

/** Metres north along the fronts from the south corner of number 1, then out from the wall. */
export const front = (s: number, out: number): Vec2 => [
  1647.8 + 0.0705 * s + 0.9975 * out,
  100.6 - 0.9975 * s + 0.0705 * out,
]
/** A shrub in the strip: where, crown and height. The survey shows those over 1 m. */
export const shrubs: [s: number, out: number, wide: number, high: number, blossom?: boolean][] = [
  [1.6, 5, 1.9, 1.9],
  [3.3, 4.9, 1.8, 2],
  [5.2, 4.6, 1.8, 2.1],
  [12.6, 3, 1, 0.8],
  [15.5, 3.4, 1.7, 1.7, true],
  [18.2, 3.3, 1.5, 1.5, true],
  [23.6, 4, 1.2, 0.9],
  [30.6, 5.2, 2.1, 2.3],
  [32.6, 5, 2.4, 2.8],
  [34.4, 5.8, 2.3, 2.6],
  [32.3, 7.1, 2.3, 2.9],
]
export const cars: [s: number, out: number, turn: number, paint: number][] = [
  [14.9, 9.9, 0, 3],
  [22.9, 13.2, 0, 1],
]
const around = (s: number, out: number, long: number, wide: number): [Vec2, Vec2, Vec2, Vec2] => [
  front(s - long / 2, out - wide / 2),
  front(s + long / 2, out - wide / 2),
  front(s + long / 2, out + wide / 2),
  front(s - long / 2, out + wide / 2),
]

export default {
  bounds: [1646, 42, 1666, 104],
  ways: ['w32543608'],
  unraised: ['w32543608'],
  solids: [
    ...shrubs
      .filter(([, , , high]) => high > 1)
      .map(([s, out, wide, high], i): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
        'shrub-' + i,
        around(s, out, wide * 0.6, wide * 0.6),
        high * 0.8,
      ]),
    ...cars.map(([s, out], i): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
      'car-' + i,
      around(s, out, 1.8, 4.2),
      1.5,
    ]),
  ],
} satisfies PlacePlan
