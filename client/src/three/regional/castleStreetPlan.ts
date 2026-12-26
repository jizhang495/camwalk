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

export const castleStreetEdges: Solid[] = [
  ...churchRails.flatMap((points, i) => solidLine('castle-church-rail-' + i, points, 0.1, railHeight)),
  ...solidLine('castle-church-kerb', churchKerb, 0.34, 1.35),
]
