import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// w3997876 runs north from Barton Road to the Summerfield path. Offset
// east of its long straight segment at map Z. Keep the service drive
// w3997853 and private footpath w160958930 to its west open throughout.
export const lane = (z: number, east: number): Vec2 => [-623.7 + ((810.6 - z) * 4.9) / 180.4 + east, z]

// Ballard's north-facing view shows the hedge by No. 4. Leave the door
// between the hedge and the boards and the side approach clear.
// The next two openings face the paths of Holly Cottage in w3997876.ts.
export const houseHedge = [lane(683.6, 2.62), lane(689.1, 2.55)]
export const boards = [
  [692.7, 701.9],
  [705, 712.5],
  [716.1, 722.5],
  [726.2, 741.8],
].map(([a, b]) => [lane(a, 2.38), lane(b, 2.42)])

// Most of the greenery faces east. The wider break opposite Whitstead
// leaves room to turn onto the parallel drive.
export const west = [
  [669.3, 638.5, 1.85],
  [688.2, 668.7, 2.16],
  [705.6, 687.9, 0.44],
  [719.8, 705.2, 3.73],
  [743.7, 719.5, 2.86],
  [786.2, 762.1, 2.04],
  [803.8, 785.9, 2.23],
].map(([a, b, height]) => ({ line: [lane(a, -3.03), lane(b, -3.08)], height }))

export const lamp = lane(676.7, 2.58)
export const bin = lane(701.4, 1.98)
const ways = ['w3997876']
const walls: PlacePlan['walls'] = [
  ['hedge', houseHedge, 0.92, 2.13],
  ...boards.map((line, i): [string, Vec2[], number, number] => ['boards-' + i, line, 0.1, 1.93]),
  ...west.map(({ line, height }, i): [string, Vec2[], number, number] => ['ivy-' + i, line, 0.76, height]),
]

// Estimated from the trees in Ballard's south view and Chadwick's view
// by Barton Road. The surveyed crowns on the east are in bartonRoad.ts.
export const trunks = [
  [695.7, 15.4, 9.5],
  [700.9, 16.8, 10.6],
  [710.1, 12.2, 8.4],
  [715.7, 15.6, 11.1],
  [728.4, 13.7, 9.2],
  [739.2, 14.4, 8.9],
  [776.4, 14.8, 10.1],
  [790.4, 16.7, 9.6],
  [796.4, 15.6, 8.9],
].map(([z, h, w]): [number, number, number, number] => [...lane(z, -3.38), h, w])

export default {
  bounds: [-629, 637, -615, 806],
  ways,
  unraised: ways,
  trees: trunks,
  walls,
} satisfies PlacePlan
