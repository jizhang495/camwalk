import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { wayFrame, type Edge } from '../../sturtonEdges'

// York Street: the kerbs of its north end, and the lines, lamps and ivy along the west side.
//
// From the bend at 93 the mapped line runs 3.5 m from the fronts on the east side and
// 5.5 m from those on the west. So the road lies further west there than the line, which
// leaves a pavement on both sides. Photographs are in ../yorkStreetWest.ts.

export const south = wayFrame([
  [1698.8, 24.1],
  [1641.5, -154.3],
])
export const middle = wayFrame([
  [1641.5, -154.3],
  [1635.2, -173.9],
])
export const north = wayFrame([
  [1635.2, -173.9],
  [1606.2, -266],
])
/** Ways, with the distance to the kerb and to the back of the pavement on each side. */
export const kerbs: Record<string, Record<-1 | 1, Edge>> = {
  w1103282170: {
    [-1]: [
      [0, 2.95, 4.25],
      [6, 3.15, 4.25],
      [14, 3.35, 4.25],
      [20.7, 3.45, 4.25],
    ],
    1: [
      [0, 2.95, 3.66],
      [6, 2.15, 3.46],
      [20.7, 2.1, 3.56],
    ],
  },
  // The west kerb leaves the width between a parked car and the mapped footway that a route needs.
  w1103282181: {
    [-1]: [
      [0, 3.45, 4.6],
      [57, 3.5, 4.6],
      [89.6, 3.5, 4.6],
      [96.7, 2.95, 4.6],
    ],
    1: [
      [0, 2.1, 3.7],
      [8, 2.15, 3.86],
      [14, 2.05, 3.56],
      [60, 2.05, 3.56],
      [73, 1.95, 3.32],
      [80, 1.85, 3.2],
      [88.5, 1.8, 3],
      [96.7, 2.95, 4.43],
    ],
  },
}
/** The west side has double yellow lines as far as the parked cars in front of 101. */
export const lines: Record<string, [side: -1 | 1, from: number, to: number][]> = {
  w1103282170: [[-1, 0, 20.6]],
  w1103282181: [
    [-1, 0, 4.4],
    [1, 2.6, 96],
  ],
}
/** Way in to the houses behind, between 103a and 105. Rope Walk and Abbey Walk have no kerb. */
export const drive: Vec2 = [21.3, 24.2]

/** Lamps close to the walls, the last three with the metres along the north end. */
export const lamps: { at: Vec2; along: Vec2; limit?: boolean }[] = [
  south(39.4, -4.13),
  south(79.2, -4.37),
  { ...south(118, -4.36), limit: true },
  south(178.1, -4.68),
  north(89.7, -5.28),
]
/** Finger post beside the pipe between 99 and 99a. */
export const finger = middle(16.55, -4.75)
/** Where 49 and 51 meet. */
export const ivy = south(104.75, -4.4)

const square = ([x, z]: Vec2, r: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - r, z - r],
  [x + r, z - r],
  [x + r, z + r],
  [x - r, z + r],
]
export default {
  bounds: [1591, -269, 1696, 20],
  ways: ['w1103282170', 'w1103282181'],
  kerbs,
  solids: [
    ...lamps.map(({ at }, i): [string, ReturnType<typeof square>, number] => [
      'lamp-' + i,
      square(at, 0.08),
      3,
    ]),
    ['finger', square(finger.at, 0.05), 3],
  ],
} satisfies PlacePlan
