import type { Vec2 } from '../../geo'
import { frameAt } from './solidSpans'

// South front of w108883430, from the west gable to the end of the service wing.
// Z faces the lane. The public entrance opens into the central bar. The porch,
// service doors and the rooms behind the bar stay closed.
export const origin: Vec2 = [-1514.5, 2633.3]
export const yaw = -Math.atan2(2.6, 32.4)
export const pubPoint = frameAt(origin, yaw)
export const entrance = 16.76
export const porchPosts = [4.32, 7.29]
export const boards: Vec2[] = [
  [2.68, 1.56],
  [12.66, 1.04],
]
export const tables: Vec2[] = [
  [10.23, -1.17],
  [13.33, -1.17],
  [19.95, -0.64],
]
export const bar = { x: 14.69, z: -6.66, width: 5.04 }
export const stools: Vec2[] = [12.93, 13.88, 15.17, 16.09].map((x) => [x, -5.84])
export const snugs: Vec2[] = [
  [8.89, -5.21],
  [19.79, -7.47],
]
export const bay: Vec2[] = [
  [17.94, 0],
  [18.68, 0.85],
  [21.25, 0.85],
  [22, 0],
]

const ring = (...points: Vec2[]) => points.flatMap(([x, z]) => pubPoint(x, z))
const rect = (l: number, r: number, back: number, front: number) =>
  ring([l, front], [r, front], [r, back], [l, back])

export const redLionWalls = {
  corners: 14,
  parts: [
    // Side ranges, the rear cross-wing and the wall behind the bar.
    rect(0, 8.12, -8.3, 0),
    rect(22.18, 30.89, -8.3, 0),
    rect(30.89, 32.49, -6.13, 0),
    rect(8.12, 22.18, -8.3, -8.19),
    rect(8.46, 14.8, -15.45, -8.3),
    rect(8.12, entrance - 0.76, -0.18, 0),
    rect(entrance + 0.76, 22.18, -0.18, 0),
    rect(entrance - 0.89, entrance - 0.8, -0.92, -0.18),
    rect(entrance + 0.8, entrance + 0.89, -0.92, -0.18),
    ...[-1, 1].map((s) => rect(entrance + s * 0.93 - 0.02, entrance + s * 0.93 + 0.02, 0, 1.06)),
    ring(...bay),
    rect(11.13, 12.21, 0, 0.43), // fan beneath the middle sash
    ...porchPosts.map((x) => rect(x - 0.09, x + 0.09, 1.25, 1.43)),
    ...boards.map(([x, z]) => rect(x - 0.32, x + 0.32, z - 0.28, z + 0.28)),
    rect(bar.x - bar.width / 2, bar.x + bar.width / 2, -8.19, bar.z + 0.38),
    ...stools.map(([x, z]) => rect(x - 0.17, x + 0.17, z - 0.17, z + 0.17)),
    rect(21.63, 22.18, -5.03, -3.15), // hearth
    ...tables.map(([x, z]) => rect(x - 0.82, x + 0.82, z - 0.35, z + 0.35)),
    ...snugs.map(([x, z], i) =>
      i ? rect(x - 1.07, x + 1.07, z - 0.7, z + 0.72) : rect(x - 0.7, x + 0.72, z - 1.07, z + 1.07)
    ),
  ],
  above: [[2.68, 3.3] as [number, number]],
}
