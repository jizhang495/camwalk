import type { Vec2 } from '../../../../geo'
import { frontOf } from '../../catharinePlan'
import type { PlacePlan } from '../../places'
import { thodaySchool } from '../../thodayCourtsPlan'

// The court and the south side of School Court: paths from the mapped way to every door, slabs
// before the doors and beds along the walls. ../schoolGarden.ts draws them.
// U runs along Thoday Street from the south corner of the site, v into the plot, in metres.
const frame = frontOf(thodaySchool.id, thodaySchool.edge)
export const at = (u: number, v: number): Vec2 => frame!(u, v)

export type Area = [u: Vec2, v: Vec2]
/** The path runs round the three storeys and on to the shared path behind 13 to 39. */
export const paths: Area[] = [
  [
    [-8.3, -0.95],
    [7.9, 9.4],
  ],
  [
    [-2.45, -0.95],
    [9.4, 28.4],
  ],
  [
    [-0.95, 47],
    [26.9, 28.4],
  ],
  [
    [18.2, 19.7],
    [17.5, 26.9],
  ],
  [
    [13.7, 23],
    [16.1, 17.5],
  ],
  [
    [21.3, 22.7],
    [12.2, 16.1],
  ],
  [
    [39.3, 40.7],
    [9.7, 26.9],
  ],
]
/** Slabs before the doors. */
export const slabs: Area[] = [
  [
    [-0.84, 4.24],
    [16.8, 18.2],
  ],
  [
    [14.2, 15.7],
    [15.05, 15.99],
  ],
  [
    [21.3, 22.7],
    [11, 12.09],
  ],
  [
    [19.81, 28.55],
    [17.6, 18.8],
  ],
  [
    [39.3, 40.7],
    [8.5, 9.59],
  ],
]
/** Beds along the walls, open under every door. */
export const beds: Area[] = [
  [
    [11.45, 12.35],
    [16.2, 25.8],
  ],
  [
    [11.45, 14.1],
    [15.03, 15.95],
  ],
  [
    [15.8, 17.45],
    [15.03, 15.95],
  ],
  [
    [17.6, 21.15],
    [10.98, 11.9],
  ],
  [
    [22.85, 25.7],
    [10.98, 11.9],
  ],
  [
    [24.85, 25.72],
    [19.5, 22.1],
  ],
  [
    [36.35, 39.15],
    [8.52, 9.4],
  ],
]

export default {
  bounds: [1945, 599, 1982, 661],
} satisfies PlacePlan
