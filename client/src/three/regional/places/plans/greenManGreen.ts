import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot, post } from '../../yardPlan'

// High Street. Mapped tree n3908795056 between w4159694, w4159697 and w48654407.
// Match the tables to the line of the north bay of w154730026 (edge 6).
export const tree: Vec2 = [-1545.8, 2669.9]
export const yaw = Math.atan2(-4.4, -1.2)
export const front = (along: number, out: number): Vec2 => [
  -1533.4 + along * Math.cos(yaw) + out * Math.sin(yaw),
  2657.1 - along * Math.sin(yaw) + out * Math.cos(yaw),
]
export const menu = front(7.41, 0.46)
export const pot = front(11.28, 0.17)
export const barrel = front(4.97, -0.53)
export const bin = front(15.94, 0.06)
export const tables = [
  { at: front(9.01, -0.61), angle: Math.PI / 2 },
  { at: front(13.25, 0.245), angle: 0 },
]
export const markers: Vec2[] = [
  [-1545.44, 2666.9],
  [-1544.03, 2674.31],
]
export const boundary: Vec2[] = [
  [-1545.21, 2656.6],
  [-1542.56, 2658.26],
  [-1539.74, 2654.73],
]
export const garden: Vec2[] = [
  [-1536.9, 2684.7],
  [-1536.23, 2688.25],
]
export default {
  homes: ['w200837805'],
  bounds: [-1550, 2653, -1531, 2691],
  // Match the summer outline as seen beyond the small ring seat. The
  // renderer trims the lower sprays over each of the three lanes.
  trees: [
    [...tree, 10.03, 17.4],
    [-1542.1, 2655.4, 8.1, 10.4],
    [-1533.35, 2688.52, 7.35, 7.84],
  ],
  walls: [
    ['hedge', boundary, 0.72, 1.36],
    ['garden', garden, 0.115, 1.83],
  ],
  solids: [
    ['seat', plot(tree, 0.34, 1.96, 1.96), 0.94],
    ['menu', plot(menu, yaw, 0.74, 0.54), 1.08],
    ['planter', plot(pot, yaw, 1.47, 1.16), 0.7],
    ['barrel', plot(barrel, yaw, 0.66, 0.66), 0.93],
    ['bin', plot(bin, yaw, 0.58, 0.68), 1.05],
    ...tables.map(({ at, angle }, i): [string, ReturnType<typeof plot>, number] => [
      'table-' + i,
      plot(at, yaw + angle, 1.7, 1.47),
      0.76,
    ]),
    ...markers.map((at, i): [string, ReturnType<typeof plot>, number] => ['post-' + i, post(at, 0.12), 0.86]),
  ],
} satisfies PlacePlan
