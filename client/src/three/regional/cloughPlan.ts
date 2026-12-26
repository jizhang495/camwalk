import type { Vec2 } from '../../geo'
import { frameAt, solidBox, solidLine, solidPost, type Solid } from './solidSpans'

// Railings, hedge, gate, seats and cycle stands around Clough Hall, for the
// painter in cloughGrounds.ts and for walkers and routes. The avenue side
// follows the views of 20 May 2017 and 16 October 2018. Its line is set
// between the footway and the building. The gate stands clear of the mapped
// way w160958977. Seats and stands are placed by eye.
// https://www.geograph.org.uk/photo/5525358
// https://www.geograph.org.uk/photo/6433909
export const railTop = 1.85
export const rails: Vec2[][] = [
  [
    [-766.2, 405.5],
    [-766.2, 402.35],
    [-749, 402.7],
    [-728, 402.85],
  ],
  [
    [-723, 402.85],
    [-712.75, 402.85],
  ],
]
/** Both leaves of the gate stand open towards the court. */
export const leaves: Vec2[][] = [
  [
    [-728, 402.85],
    [-728.15, 405.15],
  ],
  [
    [-723, 402.85],
    [-722.85, 405.15],
  ],
]
export const hedgeRun = {
  height: 1.75,
  depth: 0.42,
  lines: [
    [
      [-764.6, 402.75],
      [-749.6, 403.05],
    ],
  ] as [Vec2, Vec2][],
}

// The straight frame of the building, as in the model.
export const cloughFrame = { at: [-746.9, 428.4] as Vec2, yaw: Math.atan2(428.4 - 430.1, 27.4) }
export const inPlan = frameAt(cloughFrame.at, cloughFrame.yaw)
/** Garden seats, their backs to the wall: along the front and out from it. */
export const seats: Vec2[] = [
  [3.4, 2.3],
  [40.4, 2.55],
  [57.1, 4.15],
]
/** Shrubs of the front: place, width and height. */
export const shrubs: [u: number, v: number, w: number, h: number][] = [
  [-6.2, 3.5, 1.5, 1.4],
  [-1, 3.6, 1.3, 1.1],
  [8.9, 1.3, 1.4, 1.5],
  [10.2, 2.4, 1.3, 1.7],
  [16.8, 2.2, 1.1, 1.2],
  [21.2, 1.3, 1.4, 1.5],
  [25.6, 1.4, 1.5, 1.3],
  [29, 3.7, 1.5, 1.1],
  [33.2, 3.6, 1.2, 0.9],
  [44.3, 4, 1.2, 1.2],
  [54, 3.7, 1.2, 0.9],
  [60.6, 3.7, 1.2, 1],
  [68, 4.1, 2.1, 3.3],
]
/** Hoops before the court front, given by the first and last one. */
export const hoops: { from: Vec2; to: Vec2; count: number }[] = [
  { from: [25.2, -14.75], to: [17.2, -14.75], count: 6 },
  { from: [11, -14.6], to: [3.4, -14.6], count: 6 },
]

export const cloughSolids: Solid[] = [
  ...rails.flatMap((line, i) => solidLine('clough-rail-' + i, line, 0.08, railTop)),
  ...leaves.flatMap((line, i) => solidLine('clough-gate-' + i, line, 0.08, railTop)),
  ...hedgeRun.lines.flatMap((line, i) => solidLine('clough-hedge-' + i, line, hedgeRun.depth, hedgeRun.height)),
  ...seats.map(([u, v], i) => solidBox('clough-seat-' + i, inPlan, u, v, 1.8, 0.62, 0.8)),
  ...shrubs
    .filter(([, , , h]) => h > 1.05)
    .map(([u, v, w, h], i) => solidPost('clough-shrub-' + i, inPlan(u, v), w * 0.66, h * 0.8, cloughFrame.yaw)),
  ...hoops.flatMap(({ from, to, count }, i) =>
    Array.from({ length: count }, (_, j) => {
      const t = (j + 0.5) / count
      return solidPost(
        'clough-hoop-' + i + '-' + j,
        inPlan(from[0] + (to[0] - from[0]) * t, from[1]),
        0.7,
        0.8,
        cloughFrame.yaw
      )
    })
  ),
]
