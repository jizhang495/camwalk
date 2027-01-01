import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot, post, type Quad } from '../../yardPlan'

// Street edge 4 at 205 Milton Road. The entrance drive w104927167
// remains open to the east. Cycleway w53162390 runs beyond the hedge.
export const yaw = Math.atan2(9.7, 10.2)
export const patio = (u: number, v: number): Vec2 => [
  1292.7 + u * Math.cos(yaw) + v * Math.sin(yaw),
  -2070.8 - u * Math.sin(yaw) + v * Math.cos(yaw),
]
export const poles = [0.472, 4.824, 9.176, 13.528].map((x) => patio(x, 2.649))
export const tables = [1.674, 5.758, 10.281, 12.672].map((x) => patio(x, 1.36))
export const barrels = [15.841, 18.147].map((x) => patio(x, -3.831))
export const hedges = [
  [patio(-3.447, 7.764), patio(20.523, 7.764)],
  [patio(19.928, -1.778), patio(19.928, 2.55)],
]
export const fence = [
  [patio(20.09, -4.09), patio(20.09, -2.896)],
  [patio(20.09, 2.773), patio(23.319, 2.773), patio(23.319, 7.81), patio(20.422, 7.81)],
]
export const rack = patio(20.825, 0.329)
export const sign = patio(28.408, 7.479)
type Solid = [string, Quad, number]
export default {
  bounds: [1290, -2097, 1321, -2062],
  walls: [
    ...hedges.map((line, i): [string, Vec2[], number, number] => ['hedge-' + i, line, 0.92, i ? 1.393 : 1.072]),
    ...fence.map((line, i): [string, Vec2[], number, number] => ['pickets-' + i, line, 0.103, 1.126]),
  ],
  solids: [
    ['porch', plot(patio(27.026, -3.393), yaw, 2.966, 1.819), 2.56],
    ['lobby', plot(patio(27.539, -5.631), yaw, 2.025, 2.597), 2.56],
    ['east', plot(patio(27.556, -10.247), yaw, 2.601, 6.584), 5.56],
    ['bay', plot(patio(23.457, -4.008), yaw, 2.936, 0.549), 5.917],
    ['cycles', plot(rack, yaw, 1.002, 3.836), 0.512],
    ['bike', plot(patio(21.448, 0.959), yaw, 1.723, 0.427), 1.062],
    ['board', post(sign, 0.21), 5.364],
    ...poles.map((point, i): Solid => ['post-' + i, post(point, 0.156), 2.776]),
    ...tables.map((point, i): Solid => ['table-' + i, plot(point, yaw, 1.621, 0.764), 0.841]),
    ...barrels.map((point, i): Solid => ['barrel-' + i, plot(point, yaw, 0.931, 0.931), 0.993]),
  ],
} satisfies PlacePlan
