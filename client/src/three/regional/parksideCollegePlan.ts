import type { Vec2 } from '../../geo'
import { frameAt, solidBox, solidLine, type Frame, type Solid } from './solidSpans'

// Lines shared by the painters and the route planner for Parkside College and the red brick
// block east of it. Distances run east along the south front and out towards Parkside. The
// ranges, corner pavilions and hall follow the 2022 height survey, which shows the north
// range about 3 m further out than the map. This file holds no drawing code.
export const collegeId = 'r2279494'
export const collegeFrom: Vec2 = [733.8, -59.3]
export const collegeYaw = -Math.atan2(0.429, 0.9033)
export const collegeAt: Frame = frameAt(collegeFrom, collegeYaw)

/** Corners of the two-storey pavilions, each side with its left end first as seen from outside. */
export const pavilions: { ring: [Vec2, Vec2, Vec2, Vec2]; ridge: number }[] = [
  // South-east, south-west, north-east and north-west.
  {
    ring: [
      [40.5, 4],
      [45.7, 9.4],
      [51.2, 3.7],
      [46, -1.7],
    ],
    ridge: 9.3,
  },
  {
    ring: [
      [-2.4, 2.4],
      [1.5, 6.8],
      [5.3, 3],
      [1.4, -1.4],
    ],
    ridge: 8.4,
  },
  {
    ring: [
      [46.1, -57.4],
      [52.3, -63.4],
      [47.4, -69],
      [41.2, -63],
    ],
    ridge: 9.3,
  },
  {
    ring: [
      [-2.5, -62],
      [1.7, -57.4],
      [6.2, -61.4],
      [2, -66],
    ],
    ridge: 9.2,
  },
]
/** Porch of 2018 or earlier before the south front. */
export const collegePorch = { l: 20.4, r: 25.3, from: 4.7, to: 8.8 }

const outline: Vec2[] = [
  [-2.4, 2.4],
  [1.5, 6.8],
  [5.3, 3],
  [7.95, 4.7],
  [20.4, 4.7],
  [20.4, 8.8],
  [25.3, 8.8],
  [25.3, 4.7],
  [37.75, 4.7],
  [40.5, 4],
  [45.7, 9.4],
  [51.2, 3.7],
  [46.6, -1.08],
  [46.6, -20.3],
  [49.6, -20.3],
  [49.6, -26.9],
  [53.6, -26.9],
  [53.6, -30.9],
  [49.6, -30.9],
  [49.6, -40.3],
  [46.6, -40.3],
  [46.6, -57.88],
  [52.3, -63.4],
  [47.4, -69],
  [41.2, -63],
  [38.4, -61],
  [38.4, -67.6],
  [9, -67.6],
  [9, -61.4],
  [6.2, -61.4],
  [2, -66],
  [-2.5, -62],
  [1.7, -57.4],
  [0, -55.9],
  [0, -37],
  [-0.6, -37],
  [-0.6, -23.3],
  [0, -23.3],
  [0, 0.05],
]
export const collegeRings: [string, Vec2[]][] = [[collegeId, outline.map(([u, v]) => collegeAt(u, v))]]

/** The block and its tall railings, from the south end of its front and out from it. */
const block = frameAt([811.2, -101.2], -Math.atan2(-13.1, 6))
export const blockRail: Vec2[] = [
  [-0.4, 0.1],
  [-0.4, 1.3],
  [14.7, 1.3],
]
/** Piers between the tall windows of the hall, from the south end of its east wall. */
export const hallPiers = [0.25, 4, 12, 16, 19.75]
export const collegeSolids: Solid[] = [
  ...hallPiers.map((s, i) => solidBox('college-pier-' + i, collegeAt, 49.76, -20.3 - s, 0.34, 0.44, 4.5)),
  ...solidLine(
    'college-block',
    blockRail.map(([u, v]) => block(u, v)),
    0.16,
    1.9
  ),
  ...solidLine('college-stack', [block(5.5, 0.25), block(7.2, 0.25)], 0.5, 6.5),
]
export const blockRailAt = block
