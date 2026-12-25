import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bays } from './gwydirStreet'

// Parked cars, wheeled bins and bicycles along Gwydir Street north of Hooper
// Street. ../gwydirLife.ts draws them with the white reveals and the aerials.
//
// The cars are not under `parking` in the street file. That list measures from
// the mapped line, and the drawn kerbs here lie up to 1.4 m east of it. They
// stand in the marked bays instead, a hand's breadth off the kerb.
type Corners = [Vec2, Vec2, Vec2, Vec2]
const outline = ([x, z]: Vec2, [dx, dz]: Vec2, long: number, wide: number): Corners => {
  const at = (s: number, r: number): Vec2 => [x + (dx * s - dz * r) / 2, z + (dz * s + dx * r) / 2]
  return [at(-long, -wide), at(long, -wide), at(long, wide), at(-long, wide)]
}

export type Parked = { at: Vec2; towards: Vec2; paint: number; scale: number }
/**
 * Metres along each piece of the bays, paint, and whether the car faces north.
 * On the photographs the row has hardly a gap. Here one car stands between two
 * doors, or pairs of doors, so that everybody can cross to the street.
 */
const rows: [along: number, paint: number, north?: true][][] = [
  [],
  [
    [2.6, 5],
    [13.1, 2, true],
  ],
  [
    [6.5, 6],
    [15.4, 1, true],
  ],
  [
    [6.1, 3, true],
    [14.4, 0],
  ],
  [
    [6.5, 1],
    [19.9, 4, true],
    [27.7, 6],
    [35.2, 5, true],
    [41.1, 0],
    [49.1, 1, true],
    [57.8, 3],
    [70.9, 2],
    [88.2, 4],
    [97.8, 0, true],
    [118.2, 1, true],
    [126.8, 6],
  ],
]
export const cars = rows.flatMap((row, i) =>
  row.map(([along, paint, north]): Parked => {
    const line = bays[i]
    let left = along
    for (let j = 1; ; j++) {
      const [[x, z], [u, v]] = [line[j - 1], line[j]]
      const d = Math.hypot(u - x, v - z)
      if (left > d && j < line.length - 1) {
        left -= d
        continue
      }
      const [dx, dz] = [(u - x) / d, (v - z) / d]
      const out = 1.04
      return {
        at: [x + dx * left + dz * out, z + dz * left - dx * out],
        towards: north ? [-dx, -dz] : [dx, dz],
        paint,
        scale: 1 - (paint % 3) * 0.058,
      }
    }
  })
)

/**
 * Places against a wall, the direction of the front and the colour: black, blue or
 * green. Most stand sideways, or where the pavement is broad, because half a metre
 * on each side of its middle stays free for people.
 */
export type Bin = [x: number, z: number, turn: number, kind: 0 | 1 | 2]
export const bins: Bin[] = [
  // At the north end, where Nos. 1 and 3 stand back.
  [1465.1, -32.72, 1.783, 0],
  // West side. The pair after the sixth stands behind the low wall of 71 and 73, as in
  // https://www.geograph.org.uk/photo/5252330.
  [1483.77, 50.65, 0.205, 0],
  [1484.97, 56.52, 0.194, 1],
  [1486.81, 65.08, 1.78, 0],
  [1488.3, 71.91, 1.778, 0],
  [1490.2, 137.4, 0, 1],
  [1490.22, 140.39, 0.043, 0],
  [1489.56, 146.98, 1.482, 1],
  [1489.05, 152.6, 1.474, 0],
  [1488.93, 167.44, -0.097, 0],
  [1486.68, 188.06, -0.115, 0],
  [1485.77, 195.84, -0.117, 1],
  [1485.05, 201.76, -0.105, 0],
  // East side. The last one is near those of https://www.geograph.org.uk/photo/7880562.
  [1498.37, 89.61, -3.119, 1],
  [1498.64, 101.31, -3.12, 0],
  [1498.75, 106.46, -3.12, 0],
  [1486.1, 267.3, 3.031, 0],
  // By the fence of Gwydir Mews: https://www.geograph.org.uk/photo/6381644.
  [1508.6, 83.1, 0.02, 2],
  [1509.35, 83.1, 0.02, 1],
]

/** Front wheel towards the turn, which is an angle about the vertical from +X. */
export type Bike = [x: number, z: number, turn: number, seed: number]
const blue = (n: number, out: number, back: boolean, seed: number): Bike => {
  // Metres south of the north corner of the Cambridge Blue and off its front.
  const [dx, dz] = [-0.1115, 0.9938]
  return [1488 + dx * n + dz * out, 174 + dz * n - dx * out, back ? 1.683 : -1.459, seed]
}
export const bikes: Bike[] = [
  // The row in front of the pub: https://www.geograph.org.uk/photo/7258821.
  blue(0.98, 0.2, false, 3),
  blue(2.7, 0.2, true, 7),
  blue(5.85, 0.2, true, 12),
  blue(7.65, 0.2, false, 23),
  blue(9.6, 0.2, true, 30),
  // At the lamp between 75 and 77: https://www.geograph.org.uk/photo/5252330.
  [1489.7, 159.2, 1.666, 5],
  // Against the wall of 17a: https://www.geograph.org.uk/photo/8292949.
  [1476.3, 13.6, 1.77, 9],
]
const straight = (turn: number): Vec2 => [Math.sin(turn), Math.cos(turn)]

export default {
  bounds: [1463, -54, 1511, 276],
  // A shut gate closes the way through No. 103. The one through the former bakery
  // is drawn open, but nobody can walk inside the outline of that building.
  closed: ['w860363164', 'w860363227'],
  solids: [
    ...cars.map(({ at, towards }, i): [string, Corners, number] => [
      'car-' + i,
      outline(at, towards, 4.4, 1.81),
      1.45,
    ]),
    ...bins.map(([x, z, turn], i): [string, Corners, number] => [
      'bin-' + i,
      outline([x, z], straight(turn), 0.74, 0.58),
      1.07,
    ]),
    ...bikes.map(([x, z, turn], i): [string, Corners, number] => [
      'bike-' + i,
      outline([x, z], [Math.cos(turn), -Math.sin(turn)], 1.74, 0.28),
      1.05,
    ]),
  ],
} satisfies PlacePlan
