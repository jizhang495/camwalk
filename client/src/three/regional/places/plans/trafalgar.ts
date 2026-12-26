import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Trafalgar Road from Chesterton Road to Boathouse Court, and Trafalgar Street
// from there to Victoria Avenue. The homes are in streets/w3994635.ts and
// streets/w3994636.ts.
//
// The mapped line of Trafalgar Road runs 1.4 m too near to the east side, so
// both kerbs are placed from the house fronts instead. The number and the
// places of the parked cars follow the photographs and the Environment Agency
// 1 m height survey of 11 December 2019. So do the tall tree and the yard wall.

export type Parked = { at: Vec2; towards: Vec2; paint: number; scale: number }
const row = (a: Vec2, b: Vec2, cars: [along: number, paint: number, turned?: true][]): Parked[] => {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    u: Vec2 = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
  return cars.map(([s, paint, turned]) => ({
    at: [a[0] + u[0] * s, a[1] + u[1] * s],
    towards: turned ? [-u[0], -u[1]] : u,
    paint,
    scale: 1 - (paint % 3) * 0.058,
  }))
}
export const cars = [
  // North side of Trafalgar Street, which runs one way to the west.
  ...row(
    [617.4, -1102.9],
    [595.3, -1100.42],
    // Clear of the doors of 22 to 30, which open onto the narrow pavement.
    [
      [0.5, 1],
      [8.95, 4],
    ]
  ),
  ...row(
    [590.2, -1099.98],
    [567.2, -1098.1],
    [
      [3.4, 3],
      [8.8, 5],
      [14.3, 0],
    ]
  ),
  // West side of Trafalgar Road, south of the last house of the street.
  ...row(
    [644.35, -1088],
    [644.35, -1052],
    [
      [8.4, 5],
      [14, 1, true],
      [20.8, 2],
      [26.4, 4],
    ]
  ),
]
export const lamps: [at: Vec2, over: Vec2][] = [
  [
    [642.85, -1107.3],
    [1, 0],
  ],
  [
    [643.4, -1141.2],
    [1, 0],
  ],
  [
    [593.1, -1101.55],
    [0.1, 1],
  ],
  [
    [643.05, -1072.4],
    [1, 0],
  ],
]
export const zoneSign: Vec2 = [647.64, -1168.6]
/** Wall of the yard between the two terraces of Trafalgar Street. */
export const yardWall: Vec2[] = [
  [618.65, -1105.1],
  [622.6, -1105.55],
]

/** Small flat building beside the road, in the survey and not on the map. */
export const garage: [Vec2, Vec2, Vec2, Vec2] = [
  [638.7, -1063.6],
  [642.2, -1063.6],
  [642.2, -1060.2],
  [638.7, -1060.2],
]

const box = ([x, z]: Vec2, half = 0.09): [Vec2, Vec2, Vec2, Vec2] => [
  [x - half, z - half],
  [x + half, z - half],
  [x + half, z + half],
  [x - half, z + half],
]
const outline = ({ at: [x, z], towards: [u, v], scale }: Parked): [Vec2, Vec2, Vec2, Vec2] => {
  const corner = (along: number, across: number): Vec2 => [
    x + u * along * scale - v * across,
    z + v * along * scale + u * across,
  ]
  return [corner(-2.2, -0.9), corner(2.2, -0.9), corner(2.2, 0.9), corner(-2.2, 0.9)]
}

export default {
  bounds: [563, -1178, 660, -1047],
  ways: ['w3994635', 'w45076451', 'w3994636'],
  unraised: ['w3994635', 'w45076451', 'w3994636'],
  trees: [[623.4, -1116.4, 13, 8]],
  walls: [['yard', yardWall, 0.23, 2.1]],
  solids: [
    ...cars.map((car, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => ['car-' + i, outline(car), 1.45]),
    ...lamps.map(([at], i): [string, [Vec2, Vec2, Vec2, Vec2], number] => ['lamp-' + i, box(at), 6]),
    ['garage', garage, 2.5],
    ['zone', box(zoneSign, 0.05), 2.9],
  ],
} satisfies PlacePlan
