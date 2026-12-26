import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The planted strip on the north side of Geldart Street between the flats 1 to 12 and
// the way to the car park. ../geldartStreet.ts draws it.

/** Metres from the middle of Sturton Street along Geldart Street, then to the north of its axis. */
export const on = (s: number, north: number): Vec2 => [
  1517.1 - 0.9917 * s - 0.1285 * north,
  -207.7 + 0.1285 * s - 0.9917 * north,
]
export const bed: Vec2[] = [on(43.4, 4.6), on(30.6, 4.6), on(30.2, 7.6), on(43.4, 7.6)]
export const thicket: Vec2[] = [on(31.4, 5.9), on(43, 5.9)]
/** Middle of each wheeled bin and its colour. */
export const bins: [at: Vec2, tint: string][] = [
  [on(29.2, 5.4), '#3e6b45'],
  [on(29.15, 6.1), '#2e3a45'],
  [on(29.2, 6.8), '#22262a'],
]

/** Parking court in front of 19 and 20, and the paved strip along their fronts. */
export const court: Vec2[] = [
  [1466.4, -176.3],
  [1482.9, -178.4],
  [1482.3, -172.7],
  [1465.9, -171],
]
export const strip: Vec2[] = [
  [1482.3, -172.7],
  [1482.1, -170.35],
  [1467.3, -168.8],
  [1465.9, -171],
]

export default {
  bounds: [1464, -214, 1490, -168],
  trees: [
    [...on(32.8, 6.6), 13, 5.6, 'Betula'],
    [...on(36.9, 7), 14.5, 6.2, 'Betula'],
    [...on(41, 6.3), 12, 5, 'Betula'],
    [...on(45.3, 5.7), 10.5, 4.4, 'Betula'],
  ],
  walls: [['thicket', thicket, 1.7, 1]],
  solids: [['bins', [on(29.6, 5), on(28.8, 5), on(28.8, 7.2), on(29.6, 7.2)], 1.07]],
} satisfies PlacePlan
