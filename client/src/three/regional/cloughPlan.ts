import type { Vec2 } from '../../geo'
import { frameAt, solidBed, solidBox, solidLine, solidPost, solidShrub, type Solid } from './solidSpans'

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
/** Shallow borders under the windows, each with the seed of its planting. Doors keep their paths. */
export const beds: [Vec2, Vec2, number][] = [
  [[-6.9, 2.62], [-0.6, 4], 11],
  [[4.9, 0.12], [10.2, 1.75], 12],
  [[17, 0.12], [26.9, 1.7], 13],
  [[27.7, 2.62], [33.4, 4.1], 14],
  [[36.3, 0.4], [39.1, 1.5], 15],
  [[52.5, 2.6], [61.9, 3.75], 16],
  [[66, 2.65], [69.6, 4.5], 17],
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
  [37, 0.95, 1, 0.9],
  [38.4, 1, 0.9, 0.7],
  [44.3, 4, 1.2, 1.2],
  [54, 3.7, 1.2, 0.9],
  [60.6, 3.7, 1.2, 1],
  [68, 4.1, 2.1, 3.3],
]
/** Loose shrubs behind the railings of the court, on the map: place, width and height. See the view of 2017. */
export const courtShrubs: [x: number, z: number, w: number, h: number][] = [
  [-741.2, 403.7, 1.5, 1.35],
  [-739.6, 403.6, 1.3, 1.1],
  [-737.9, 403.75, 1.6, 1.5],
  [-736.3, 403.6, 1.2, 1],
  [-734.7, 403.7, 1.5, 1.3],
  [-733, 403.7, 1.4, 1.2],
  [-731.2, 403.75, 1.6, 1.55],
  [-729.8, 403.8, 1.1, 1.1],
  [-721.4, 403.7, 1.4, 1.3],
]
/** Hoops before the court front, given by the first and last one. */
export const hoops: { from: Vec2; to: Vec2; count: number }[] = [
  { from: [25.2, -14.75], to: [17.2, -14.75], count: 6 },
  { from: [11, -14.6], to: [3.4, -14.6], count: 6 },
]

/** Walls at the ground: the outline without the white oriel over the garden door. */
export const clough = 'w125079761'
export const cloughRing = (ring: Vec2[]): Vec2[] =>
  ring.filter(([x, z]) => !(Math.abs(z - 431.4) < 0.05 && x > -735 && x < -732))

export const cloughSolids: Solid[] = [
  ...rails.flatMap((line, i) => solidLine('clough-rail-' + i, line, 0.08, railTop)),
  ...leaves.flatMap((line, i) => solidLine('clough-gate-' + i, line, 0.08, railTop)),
  ...hedgeRun.lines.flatMap((line, i) => solidLine('clough-hedge-' + i, line, hedgeRun.depth, hedgeRun.height)),
  ...seats.map(([u, v], i) => solidBox('clough-seat-' + i, inPlan, u, v, 1.8, 0.62, 0.8)),
  ...beds.map(([a, b, seed]) => solidBed('clough-bed-' + seed, inPlan, a, b)),
  ...shrubs
    .filter(([, , , h]) => h > 1.05)
    .map(([u, v, w, h], i) => solidPost('clough-shrub-' + i, inPlan(u, v), w * 0.66, h * 0.8, cloughFrame.yaw)),
  ...courtShrubs.flatMap(([x, z, w, h], i) => solidShrub('clough-court-shrub-' + i, [x, z], w, h)),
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
