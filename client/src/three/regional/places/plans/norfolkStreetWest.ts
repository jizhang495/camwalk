import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import type { Edge } from '../../sturtonEdges'

// The west end of Norfolk Street: the kerbs before 5 to 17, the timber planter and courtyard beside
// the café, the wooden posts at the street end and the corner of Caroline Place.

/** Metres along the way from its east end, to the kerb and to the back of the pavement. The shops are on the left. */
export const kerbs = {
  w947886708: {
    [-1]: [
      [0, 2.95, 4.43],
      [10, 2.95, 4.43],
      [16.8, 2.75, 4.3],
      [29.4, 2.35, 3.84],
      [31.7, 2.35, 3.84],
    ],
    1: [
      [0, 2.95, 4.43],
      [31.7, 2.95, 4.43],
    ],
  },
} satisfies Record<string, Record<-1 | 1, Edge>>

/** Metres west of the corner of the café along its front, then in from the street. */
export const from = (along: number, back: number): Vec2 => [
  1147.9 - 0.94 * along - 0.334 * back,
  -116 - 0.342 * along + 0.943 * back,
]
/** The August 2026 view shows chairs beyond the front screen.
 * Its return, table positions and route round the tree are estimates. */
export const bed: [Vec2, Vec2, Vec2, Vec2] = [
  from(3.72, 1.12),
  from(9.96, 1.12),
  from(9.96, 2.21),
  from(3.72, 2.21),
]
export const planter = 0.79
/** Tables with two chairs each, under the awning and in the courtyard. */
export const tables: [Vec2, number][] = [
  [from(1.35, 2.2), 0.35],
  [from(1.45, 7.6), 0.35],
  [from(4.38, 4.36), -0.28],
  [from(7.72, 4.07), 0.66],
  // Leave room between the chairs and the East Road shrub line.
  [from(10.14, 4.71), 1.13],
  [from(9.72, 7.47), -0.43],
]
/** Room that a table takes up with its chairs, as turned by k.at. */
const seats = ([[x, z], a]: [Vec2, number]): [Vec2, Vec2, Vec2, Vec2] => {
  const at = (u: number, v: number): Vec2 => [
    x + u * Math.cos(a) + v * Math.sin(a),
    z - u * Math.sin(a) + v * Math.cos(a),
  ]
  return [at(-0.84, -0.3), at(0.84, -0.3), at(0.84, 0.3), at(-0.84, 0.3)]
}
/** Fence behind the tables, from the back of the café to the bed. */
export const fence: Vec2[] = [from(0.15, 9.6), from(3.4, 9.6)]
/** The August front view resolves two timber posts and a slender sign
 * on the café pavement. Keep the original posts by the cycle gap. */
export const posts: Vec2[] = [
  from(5.95, -1.26),
  from(4.1, -7.75),
  from(9.6, -7.75),
  from(-2.3, -7.8),
  from(10.21, -1.23),
]
export const streetSign = from(6.34, -1.26)
/** Pole with the sign at the end of the cycle route. */
export const pole = from(-4, -7.8)
/** Surround of the serving hatch on the west wall: metres from the front, then out. */
export const hatch: [Vec2, Vec2, Vec2, Vec2] = [
  from(0, 3.02),
  from(0, 5.82),
  from(0.29, 5.82),
  from(0.29, 3.02),
]

/** Metres from the front of 15-17 along Caroline Place, then out from its gable. */
export const beside = (along: number, out: number): Vec2 => [
  1179 - 0.342 * along + 0.94 * out,
  -105 + 0.94 * along + 0.342 * out,
]
/** Tubular rails on the corner and the ticket machine. */
export const rails: Vec2[][] = [
  [beside(0.95, 1.0), beside(2.65, 1.0)],
  [beside(3.15, 1.1), beside(5.4, 1.1)],
]
export const machine = beside(0.3, 0.72)
export const plate: Vec2[] = [beside(4.5, 0.45), beside(3.5, 0.45)]

const square = ([x, z]: Vec2, r: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - r, z - r],
  [x + r, z - r],
  [x + r, z + r],
  [x - r, z + r],
]

export default {
  bounds: [1132, -133, 1183, -88],
  ways: Object.keys(kerbs),
  kerbs,
  // The great tree over the terrace is 15 m high in the 2019 height survey.
  trees: [
    [...from(6.6, 7.2), 14.5, 6.5],
    [...beside(8.4, 2.6), 9, 4.6],
  ],
  walls: [
    ['fence', fence, 0.12, 1.9],
    ...rails.map((line, i): [string, Vec2[], number, number] => ['rail-' + i, line, 0.08, 1.05]),
    ['plate', plate, 0.08, 0.85],
  ],
  solids: [
    ['planter', bed, planter],
    ['hatch', hatch, 2.8],
    ...tables.map((t, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => ['table-' + i, seats(t), 0.85]),
    ['machine', square(machine, 0.2), 1.75],
    ['pole', square(pole, 0.05), 3],
    ['street-sign', square(streetSign, 0.044), 3.35],
    ...posts.map((p, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => ['post-' + i, square(p, 0.08), 1.05]),
  ],
} satisfies PlacePlan
