import type { Vec2 } from '../../geo'
import { avenueTree, stem } from './avenuePlan'
import { boundarySpan } from './boundarySpan'
import { frameAt } from './solidSpans'

// Local +Z faces the forecourt. The 1 m EA returns and the three street
// views place the hipped house further south than the 12-point map outline.
// The glazed addition reaches beyond the old parking cut-out.
export const origin: Vec2 = [-1645.3, 2540.6]
export const yaw = -Math.atan2(3.9, 19.1)
export const pubPoint = frameAt(origin, yaw)
export const entrance = 5.93
export const island = { x: 10.12, z: 0.55, width: 4.32 }
export const bays: Vec2[] = [
  [3.72, 4.64],
  [8.04, 4.64],
]
export const tables: Vec2[] = [
  [3.32, -2.46],
  [6.16, -2.46],
  [3.32, 1.31],
  [14.87, -2.46],
  [14.87, 1.31],
  [10.97, 4.34],
  [14.57, 4.34],
  [10.97, 7.06],
  [14.57, 7.06],
]
export const garden: Vec2[] = [
  [4.02, 9.03],
  [11.5, 9.91],
  [14.92, 9.91],
]
export const shrubs: Vec2[] = [
  [4.36, 7.51],
  [8.46, 7.57],
  [5.32, 11.24],
  [9.06, 11.22],
  [16.52, 11.24],
]
export const walls = [
  boundarySpan([1.84, 8.4], [5.06, 11.63], 0.25),
  boundarySpan([8.69, 11.63], [17.02, 11.63], 0.25),
]
export const signpost: Vec2 = [3.94, 18.18]
export const cars = [
  { x: 19.38, z: 5.42, paint: 0 },
  { x: 24.58, z: 5.42, paint: 3 },
]
export const trees = [
  avenueTree([31.74, -8.42], 14.85, 13.21, 'forked'),
  avenueTree([31.57, 2.98], 8.35, 7.12, 'upright'),
]

const ring = (...points: Vec2[]) => points.flatMap(([x, z]) => pubPoint(x, z))
const rect = (l: number, r: number, back: number, front: number) =>
  ring([l, front], [r, front], [r, back], [l, back])

export const rupertBrookeWalls = {
  corners: 12,
  parts: [
    // The rear ranges and upstairs stay closed. The island is clear
    // on all four sides, with a route from the entrance to both rooms.
    rect(3.3, 14.9, -14.12, -3.6),
    rect(1.3, 17.2, -3.6, -3.42),
    rect(1.3, 1.49, -3.42, 2.7),
    rect(17.01, 17.2, -3.42, 2.7),
    rect(1.49, 2.91, 2.51, 2.7),
    rect(16.33, 17.01, 2.51, 2.7),
    rect(2.7, 2.89, 2.7, 7.05),
    rect(2.89, entrance - 0.78, 6.86, 7.05),
    rect(entrance + 0.78, 9.05, 6.86, 7.05),
    rect(entrance - 0.82, entrance - 0.69, 6.12, 6.86),
    rect(entrance + 0.69, entrance + 0.82, 6.12, 6.86),
    rect(8.95, 9.15, 2.51, 2.79),
    rect(8.95, 9.15, 7.05, 8.18),
    rect(9.15, 16.52, 8, 8.18),
    rect(16.33, 16.52, 2.7, 8),
    rect(island.x - island.width / 2, island.x + island.width / 2, island.z - 1.49, island.z + 0.38),
    ...bays.map(([x, z]) => rect(x - 0.73, x + 0.73, z - 1.08, z + 1.08)),
    ...[...tables, ...garden].map(([x, z]) => rect(x - 0.82, x + 0.82, z - 0.35, z + 0.35)),
    ...shrubs.map(([x, z]) => rect(x - 0.24, x + 0.24, z - 0.24, z + 0.24)),
    ...walls.map((w) => ring(...w.points)),
    ...cars.map(({ x, z }) => rect(x - 0.905, x + 0.905, z - 2.2, z + 2.2)),
    ...trees.map((tree) => ring(...stem(tree))),
    rect(signpost[0] - 0.083, signpost[0] + 0.083, signpost[1] - 0.083, signpost[1] + 0.083),
  ],
  // Heights above the terrain at the first corner of each rectangle.
  // The room ceiling is at +2.62 and the deck soffit at +2.81.
  above: [
    [2.78, 3.03, rect(1.3, 17.2, -3.6, 2.7)],
    [3, 3.36, rect(2.7, 9.05, 2.7, 7.05)],
    [2.91, 3.27, rect(9.05, 16.52, 2.7, 8.18)],
    [2.3, 2.97, rect(entrance - 0.78, entrance + 0.78, 6.86, 7.05)],
  ] as [number, number, number[]][],
}
