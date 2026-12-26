import type { Vec2 } from '../../geo'
import { solidLine, type Solid } from './solidSpans'

// Railings and low walls of lower Castle Street: the Methodist church, the
// pair of houses above its car park, St Giles Court and No. 42. The painters
// and the route planner both read these lines. Gaps are gates and doorways.
// Lines follow the mapped fences w146202986 and w146202981 where there is one.
const origin: Vec2 = [-247.1, -829.5],
  c = -16.5 / Math.hypot(16.5, 18.9),
  s = 18.9 / Math.hypot(16.5, 18.9)
/** Metres along the church front from its left end, then out towards the street. */
export const churchPoint = (u: number, v: number): Vec2 => [
  origin[0] + u * c + v * s,
  origin[1] - u * s + v * c,
]
const line = (...points: Vec2[]) => points.map(([u, v]) => churchPoint(u, v))
export const churchRails: Vec2[][] = [
  line([0.15, 0.2], [0.15, 1.15], [9.7, 1.15]),
  line([11.7, 1.15], [16.55, 1.15]),
  line([20.45, 1.15], [25.7, 1.15]),
]
export const railHeight = 1.32
/** Low wall with railings on top, beside the car park. */
export const churchKerb: Vec2[] = line([27.3, 1.3], [29.15, 1.43], [39.6, 1.85], [39.75, 0.35])
export const kerbHeight = 0.5

/** Walls before no. 37 and its neighbour. The gaps between them hold the steps. */
const start: Vec2 = [-271.9, -860.55],
  stop: Vec2 = [-277.35, -867.95],
  run = Math.hypot(stop[0] - start[0], stop[1] - start[1]),
  spot = (d: number): Vec2 => [
    start[0] + ((stop[0] - start[0]) * d) / run,
    start[1] + ((stop[1] - start[1]) * d) / run,
  ]
export const frontWalls: [Vec2, Vec2][] = [
  [spot(0), spot(0.75)],
  [spot(1.95), spot(7.05)],
  [spot(8.25), spot(run)],
]

/** Railings round the garden of no. 42, with its gate opposite the door. */
export const lodgeRails: Vec2[][] = [
  [
    [-249.43, -910.66],
    [-250.53, -912.44],
    [-255.25, -909.54],
  ],
  [
    [-256.19, -908.96],
    [-260.83, -906.1],
    [-259.73, -904.32],
  ],
]

export const castleStreetEdges: Solid[] = [
  ...frontWalls.flatMap((points, i) => solidLine('castle-37-wall-' + i, points, 0.3, 1.45)),
  ...lodgeRails.flatMap((points, i) => solidLine('castle-42-rail-' + i, points, 0.1, 1.1)),
  ...churchRails.flatMap((points, i) => solidLine('castle-church-rail-' + i, points, 0.1, railHeight)),
  ...solidLine('castle-church-kerb', churchKerb, 0.34, 1.35),
]
