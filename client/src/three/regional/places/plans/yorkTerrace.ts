import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { wayFrame, type Edge } from '../../sturtonEdges'

// York Terrace: its kerbs, the garden wall in the south and a lamp.
//
// The fronts stand only 6 m apart in the south and the mapped line runs 2.3 m from those on
// the east side. So the road is narrower there than the map would draw it, which leaves a
// pavement on both sides. Photographs are in ../yorkTerrace.ts.

export const line = wayFrame([
  [1632, 44.6],
  [1595.9, -75.6],
])
/** Metres along the way, to the kerb and to the back of the pavement, on the west (-1) and east side. */
export const kerbs: Record<-1 | 1, Edge> = {
  [-1]: [
    [0, 2.95, 4.5],
    [5, 2.95, 4.45],
    [30.4, 2.95, 4.35],
    [31.6, 2.8, 3.82],
    [48.6, 2.8, 3.8],
    [58, 2.95, 4.45],
    [125.5, 2.95, 4.45],
  ],
  1: [
    [0, 2.95, 4],
    [5.3, 1.75, 2.8],
    [13.2, 1.7, 2.86],
    [32.9, 1.35, 2.42],
    [52.4, 1.5, 2.55],
    [68.3, 1.65, 2.65],
    [81.3, 1.75, 2.77],
    [94.3, 1.9, 2.92],
    [107.3, 2.05, 3.07],
    [119.8, 2.25, 3.28],
    [125.5, 2.4, 3.42],
  ],
}
/** The way in to the yard behind 15, and the drive of 21. */
export const mouth: Vec2 = [57.6, 63.4],
  drive: Vec2 = [75.2, 82.6]
export const lines: [side: -1 | 1, from: number, to: number][] = [
  [-1, 5, 57],
  [-1, 64, 74.6],
  [-1, 83.2, 124.5],
]
/** Gault, 2 m high, from the back of the corner house to 2, with a boarded gate. */
export const wall = [line(13.4, 2.6).at, line(27.4, 2.56).at],
  gate = [line(27.4, 2.56).at, line(28.5, 2.55).at],
  wallEnd = [line(28.5, 2.55).at, line(32.8, 2.5).at]
export const lamp = line(24, 2.2)

const [x, z] = lamp.at,
  r = 0.08
export default {
  bounds: [1591, -78, 1637, 45],
  ways: ['w3987067'],
  walls: [['garden', [wall[0], wallEnd[1]], 0.24, 2]],
  solids: [
    [
      'lamp',
      [
        [x - r, z - r],
        [x + r, z - r],
        [x + r, z + r],
        [x - r, z + r],
      ],
      3,
    ],
  ],
} satisfies PlacePlan
