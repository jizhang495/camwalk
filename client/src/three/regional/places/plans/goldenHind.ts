import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot, post, type Quad } from '../../yardPlan'

// The Golden Hind, edge 0 towards Milton Road. The gate splits the low
// brick wall well inside w222346397. The west door faces w121300423.
export const yaw = Math.atan2(25.1, 21)
export const garden = (u: number, v: number): Vec2 => [
  1917.3 + u * Math.cos(yaw) + v * Math.sin(yaw),
  -2647.1 - u * Math.sin(yaw) + v * Math.cos(yaw),
]
export const boundary = [
  [garden(-10.51, 3.388), garden(-5.132, 9.49)],
  [garden(-2.741, 9.567), garden(30.684, 10.437)],
]
export const tables = [
  [0.696, 3.923, 1],
  [3.251, 7.167, 1],
  [6.591, 4.683, 0],
  [9.719, 7.658, 1],
  [13.266, 4.066, 1],
  [16.365, 7.748, 0],
  [19.217, 4.241, 1],
  [23.13, 7.248, 1],
].map(([x, z, shade]) => ({ at: garden(x, z), shade }))
export const planters = [
  garden(-1.839, 3.939),
  garden(-1.839, 5.468),
  garden(-1.839, 6.997),
  garden(-1.839, 8.526),
  garden(25.784, 5.746),
  garden(25.784, 7.275),
  garden(25.784, 8.804),
]
export const borders = [
  [garden(-0.881, -21.914), garden(-0.881, -12.439)],
  [garden(-0.881, -8.497), garden(-0.881, -1.697)],
  [garden(-0.348, 0.892), garden(11.171, 0.892)],
  [garden(17.959, 0.892), garden(20.492, 0.892)],
  [garden(23.914, 0.892), garden(30.691, 0.892)],
]
export const sign = garden(0.117, 9.634)
export const notice = garden(-6.017, 7.767)
type Solid = [string, Quad, number]
export default {
  bounds: [1892, -2676, 1947, -2635],
  walls: [
    ...boundary.map((line, i): [string, Vec2[], number, number] => ['wall-' + i, line, 0.262, 0.534]),
    ...borders.map((line, i): [string, Vec2[], number, number] => ['border-' + i, line, 1.502, 1.43]),
  ],
  solids: [
    ['board', plot(notice, yaw - 0.949, 2.076, 0.118), 1.892],
    ['post', post(sign, 0.208), 5.621],
    ['bay', plot(garden(14.612, 0.597), yaw, 4.201, 1.162), 4.416],
    ...[-1, 1].map(
      (s, i): Solid => ['porch-' + i, plot(garden(-0.375, -10.363 + s * 1.311), yaw, 0.619, 0.741), 3.519]
    ),
    ...tables.map(({ at }, i): Solid => ['table-' + i, plot(at, yaw, 1.901, 1.901), 0.814]),
    ...planters.map((at, i): Solid => ['flowers-' + i, plot(at, yaw, 0.592, 1.524), 0.497]),
  ],
} satisfies PlacePlan
