import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { wayFrame, type Edge } from '../../sturtonEdges'
import { guards, type Yard } from '../../yardPlan'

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
    [13, 1.45, 2.86],
    [13.2, 1.4, 2.5],
    [24, 1.25, 2.46],
    [32.9, 1.3, 2.42],
    [35, 1.3, 2.36],
    [39, 1.3, 2.37],
    [52.4, 1.45, 2.55],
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
export const wall = [line(13.4, 2.6).at, line(27.4, 2.53).at],
  gate = [line(27.4, 2.53).at, line(28.5, 2.52).at],
  wallEnd = [line(28.5, 2.52).at, line(32.8, 2.5).at]
export const lamp = line(24, 2.34)

/** Beside the doors of 23 to 35. A walker keeps off all but their outer leaves. */
export const shrubs = (
  [
    [85.6, 1.25],
    [90, 1.3],
    [91.6, 1.1],
    [95.6, 1.2],
    [101, 1.35],
    [107.6, 1.2],
    [114.6, 1.1],
    [123.6, 1.25],
  ] as Vec2[]
).map(([s, size]) => ({ at: line(s, -5.2).at, size, tint: s % 2 > 1 ? '#5d7f45' : '#6d8a4a' }))

/** Wheeled bins under the windows of 23 to 29. Whose they are was not read. */
const [black, green, blue] = ['#24272b', '#4f8a35', '#2b4f8f']
export const bins: NonNullable<Yard['bins']> = (
  [
    [86.75, green],
    [87.38, black],
    [92.3, black],
    [96.7, blue],
    [97.34, black],
    [97.98, green],
    [102.1, blue],
    [102.75, black],
  ] as [s: number, tint: string][]
).map(([s, tint]) => {
  const {
    at,
    along: [dx, dz],
  } = line(s, -5.45)
  return [...at, Math.atan2(-dz, dx), tint]
})

const square = ([x, z]: Vec2, r: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - r, z - r],
  [x + r, z - r],
  [x + r, z + r],
  [x - r, z + r],
]
export default {
  bounds: [1589, -79, 1638, 48],
  ways: ['w3987067'],
  kerbs: { w3987067: kerbs },
  walls: [['garden', [wall[0], wallEnd[1]], 0.24, 2]],
  solids: [
    ...guards({ bins }).solids,
    ['lamp', square(lamp.at, 0.08), 3],
    ...shrubs.map(({ at, size }, i): [string, ReturnType<typeof square>, number] => [
      'shrub-' + i,
      square(at, 0.36 * size),
      size,
    ]),
  ],
} satisfies PlacePlan
