import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { east, kerbAt, on, onto, west } from './catharineStreet'

// What stands in Catharine Street north of 126: parked cars, the telegraph pole and
// the sign at the corner of 148, a lamp, the planted corners where the terraces stop,
// the fence beside 153 and the trees of the front gardens. ../catharineEnd.ts draws
// them. The surface of the whole way w23794291 is in catharineStreet.ts.
// The mapped line and its kerbs are the ones of that file.
export { east, kerbAt, on, onto, west }

/** Marked bays, half on the pavement. */
export const bays: [side: -1 | 1, from: number, to: number][] = [
  [1, 153, 185.5],
  [1, 193, 214.5],
  [-1, 155.5, 211.5],
]
/** Double yellow line at the corner of 148. */
export const line: [from: number, to: number] = [215, 221]
// A car in nearly every space on the photographs. Here none stands before a front
// door. Their paint is illustrative but for the silver one before 153.
export const cars = (
  [
    [1, 156.6, 4],
    [1, 168.6, 2],
    [1, 176.5, 6],
    [1, 196.3, 1],
    [1, 204.2, 3],
    [1, 212.1, 1],
    [-1, 158.9, 5],
    [-1, 166.2, 2],
    [-1, 173.7, 0],
    [-1, 182.7, 6],
    [-1, 192.6, 2],
    [-1, 201.1, 5],
    [-1, 209.2, 0],
  ] as [side: -1 | 1, s: number, paint: number][]
).map(([side, s, paint]) => {
  const out = side > 0 ? kerbAt(east, s) + onto.east : kerbAt(west, s) + onto.west
  const { at, along } = on(s, side * (out - 0.905))
  return {
    centre: at,
    along,
    yaw: Math.atan2(-along[1], along[0]) - (side * Math.PI) / 2,
    paint,
    scale: 1 - (paint % 3) * 0.058,
    height: paint % 2 ? 1.05 : 0.982,
  }
})

export const pole: Vec2 = on(217.9, 5.35).at
/** Grey post with two blue plates at the kerb. */
export const sign: Vec2 = on(217.6, 3.3).at
/** At the wall between 138 and 140. */
export const lamp: Vec2 = on(196.4, 4.66).at
/** Wheeled bins at the wall of 136 and at the corner of 148: place and colour, green or blue. */
export const bins: [at: Vec2, kind: 0 | 1][] = [
  [on(189.4, 4.55).at, 0],
  [on(219.6, 6.3).at, 1],
]
/** White lines round the two halves of the low hump. */
export const hump = { s: [226.6, 228.5], r: [-2.5, -0.55, 0.6, 2.6] } as const

/** Board fence from the pavement along the garden of 155. The drive beside 153 stays open. */
export const boards: Vec2[] = [on(215.3, -5.5).at, on(215.3, -16.5).at]
/** Tarmac of the drive between the gable of 153 and the fence. */
export const drive: { s: Vec2; r: Vec2 } = { s: [210.9, 215.22], r: [-4.42, -14.5] }
/** Kerbed beds behind the pavement: from and to along the street, inner and outer edge. */
export const beds: { s: Vec2; r: Vec2 }[] = [
  { s: [216.6, 222.2], r: [-4.65, -7.6] },
  { s: [221.6, 226.2], r: [4.65, 6.9] },
]
const corners = ({ s, r }: (typeof beds)[number]): [Vec2, Vec2, Vec2, Vec2] => [
  on(s[0], r[0]).at,
  on(s[1], r[0]).at,
  on(s[1], r[1]).at,
  on(s[0], r[1]).at,
]

const square = ([x, z]: Vec2, half: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - half, z - half],
  [x + half, z - half],
  [x + half, z + half],
  [x - half, z + half],
]
export default {
  bounds: [2005, 315.5, 2052, 394],
  trees: [
    // In the west bed, and the darker one before 150. Both stand on the photographs.
    [...on(220.4, -6.1).at, 9, 7.6, 'Sorbus'],
    [...on(229.6, 5.3).at, 8, 6, 'Acer'],
    // The next ones are in the height survey alone: before 156, between 161 and 163.
    [...on(252.2, 5.7).at, 7.8, 5.4],
    [...on(257.4, -7.4).at, 5.6, 4],
  ],
  walls: [['boards', boards, 0.08, 1.8]],
  solids: [
    ...cars.map(({ centre: [x, z], along: [dx, dz], scale, height }, i) => {
      const corner = (a: number, b: number): Vec2 => [x + dx * a - dz * b, z + dz * a + dx * b]
      const [l, w] = [2.2 * scale, 0.905]
      return ['car-' + i, [corner(-l, -w), corner(l, -w), corner(l, w), corner(-l, w)], 1.42 * height] as [
        string,
        [Vec2, Vec2, Vec2, Vec2],
        number,
      ]
    }),
    ...beds.map((bed, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => ['bed-' + i, corners(bed), 0.75]),
    ...bins.map(([at], i): [string, [Vec2, Vec2, Vec2, Vec2], number] => ['bin-' + i, square(at, 0.27), 1.05]),
    ['sign', square(sign, 0.06), 2.6],
    ...[pole, lamp].map((at, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
      'column-' + i,
      square(at, 0.12),
      3,
    ]),
  ],
} satisfies PlacePlan
