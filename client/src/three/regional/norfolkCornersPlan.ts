import type { Vec2 } from '../../geo'
import { boundarySpan } from './boundarySpan'
import { solidLine, solidPost, solidShrub, type Solid } from './solidSpans'
import { before } from './sturtonCornersPlan'

// True walls of the corner buildings of Norfolk Street, the Old School and
// Beaconsfield House, and what stands solid beside them. The map draws the
// fronts on Norfolk Street 1 to 1.6 m too far into the street and Beaconsfield
// House 1.9 m too far from Milford Street. The figures are metres along the
// front of each building and out from its mapped edge, from left to right as
// seen from the street. This file holds no drawing code, because the walk and
// the route planner load it.
type Front = readonly [Vec2, Vec2]
export const fronts = {
  wales: [
    [1461.5, -50.2],
    [1455.3, -50.7],
  ],
  bakery: [
    [1428.2, -53.3],
    [1424.4, -53.7],
  ],
  school: [
    [1417.3, -48.1],
    [1397.8, -50.1],
  ],
  swan: [
    [1360.7, -59.1],
    [1351.4, -60.2],
  ],
  matthew: [
    [1393.5, -63.1],
    [1400.1, -62.3],
  ],
  flats: [
    [1482.6, 2.3],
    [1502.3, -2.4],
  ],
} as const satisfies Record<string, Front>

/** Former Prince of Wales: main walls, cut corner and the low wing on Gwydir Street. */
export const wales = {
  front: -1.5,
  back: -8.6,
  ring: [
    [-0.55, -1.5],
    [6.22, -1.5],
    [6.33, -8.6],
    [0.94, -8.6],
    [0.62, -9.78],
    [-0.68, -14.59],
    [-4.69, -13.37],
    [-1.87, -2.72],
  ] as Vec2[],
}
export const bakery = {
  ring: [
    [0, -1.5],
    [3.78, -1.5],
    [3.8, -9.75],
    [-0.12, -9.74],
  ] as Vec2[],
}
/** Schoolroom with the teacher's house, the boys' porch, the boarded store and the rooms behind. */
export const school = {
  ring: [
    [-2.02, -10.8],
    [-2.06, -4.4],
    [-5.75, -4.4],
    [-5.75, 4.95],
    [0, 4.93],
    [0, 0],
    [15.1, 0],
    [15.1, 2.3],
    [17.7, 2.3],
    [17.7, 0],
    [19.6, 0],
    [19.6, -0.9],
    [22.1, -0.9],
    [22.1, -8.4],
    [19.7, -8.4],
    [19.7, -8.6],
    [17.7, -8.6],
    [17.7, -12.6],
    [3.2, -12.6],
    [3.2, -10.8],
  ] as Vec2[],
  hedges: [
    [
      [0.7, 4.75],
      [15.5, 4.75],
    ],
    [
      [17.3, 4.75],
      [22.3, 4.75],
    ],
  ] as Vec2[][],
  hedge: { high: 1.65, deep: 0.8 },
  /** Climbers at the wall and shrubs behind the hedge: place, half width and height. */
  shrubs: [
    [18.6, 0.5, 0.85, 2.5],
    [13.9, 0.45, 0.7, 2.1],
    [6, 3.7, 0.9, 1.5],
    [9.8, 3.9, 1.1, 1.9],
    [2, 4, 0.7, 1.3],
  ] as [number, number, number, number][],
  gate: [
    [-6.55, 4.35],
    [-5.75, 4.35],
  ] as [Vec2, Vec2],
}
/** Former White Swan. The door stands across the corner below the first floor. */
export const swan = {
  ring: [
    [4.46, -14.22],
    [4.5, -8.8],
    [-0.1, -8.8],
    [0, 0],
    [8.5, 0],
    [9.36, -0.86],
    [9.3, -14.19],
  ] as Vec2[],
  bollard: [9.1, 1.1] as Vec2,
}
export const matthew = {
  ring: [
    [-1.75, -1.6],
    [6.62, -1.6],
    [6.48, -8.04],
    [-3.88, -7.89],
    [-3.85, -4.9],
  ] as Vec2[],
}
export const flats = {
  front: 1.9,
  back: -9.4,
  ring: [
    [0, 1.9],
    [20.25, 1.9],
    [20.25, -9.4],
    [0, -9.4],
  ] as Vec2[],
}
const plots: [string, Front, Vec2[]][] = [
  ['w52114032', fronts.wales, wales.ring],
  ['w865475141', fronts.bakery, bakery.ring],
  ['w134381438', fronts.school, school.ring],
  ['w134381428', fronts.swan, swan.ring],
  ['w52115107', fronts.matthew, matthew.ring],
  ['w48472492', fronts.flats, flats.ring],
]
/** Outlines for the walk, by map ID. */
export const norfolkRings: [string, Vec2[]][] = plots.map(([id, front, ring]) => [
  id,
  ring.map((p) => before(front, p)),
])
const onSchool = (p: Vec2) => before(fronts.school, p)
export const norfolkCornerEdges: Solid[] = [
  ...school.hedges.flatMap((line, i) =>
    solidLine('old-school-hedge-' + i, line.map(onSchool), school.hedge.deep, school.hedge.high)
  ),
  ...school.shrubs.flatMap(([x, z, r, high], i) =>
    solidShrub('old-school-shrub-' + i, onSchool([x, z]), 2 * r, high)
  ),
  {
    ...boundarySpan(onSchool(school.gate[0]), onSchool(school.gate[1]), 0.08),
    id: 'old-school-gate',
    height: 2,
  },
  solidPost('white-swan-bollard', before(fronts.swan, swan.bollard), 0.16, 1),
]
