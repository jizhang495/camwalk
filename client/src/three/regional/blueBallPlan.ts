import type { Vec2 } from '../../geo'
import { frameAt } from './solidSpans'

// The eastern face of w201115621 fronts Broadway, w4159702.
// X increases northwards. The side passage and the front terrace stay open.
export const origin: Vec2 = [-1600.4, 2305.7]
export const yaw = Math.atan2(8.1, 1.3)
export const blueBallPoint = frameAt(origin, yaw)
export const door = 4.95
export const rails = [4.31, 5.59]
export const bay: Vec2[] = [
  [1.66, 0],
  [2.26, 0.78],
  [3.5, 0.78],
  [4.03, 0],
]
export const tables: Vec2[] = [
  [1.42, 1.59],
  [6.94, 1.27],
  [2.38, -1.05],
]
export const seat: Vec2 = [7.37, -2.22]

// The two public rooms share a curved timber counter, as recorded by CAMRA.
// These same chords bound both the worktop and the space behind it.
export const counter: Vec2[] = Array.from({ length: 9 }, (_, i) => {
  const a = (i * Math.PI) / 16
  return [5.24 - 2.21 * Math.cos(a), -5.18 + 2.21 * Math.sin(a)]
})
const ring = (...points: Vec2[]) => points.flatMap(([x, z]) => blueBallPoint(x, z))
const rect = (left: number, right: number, back: number, front: number) =>
  ring([left, front], [right, front], [right, back], [left, back])

export const blueBallWalls = {
  corners: 6,
  parts: [
    // Kitchen, guest rooms and the rear range are outside the public bar.
    ring([0.2, -5.56], [8.4, -5.56], [8.48, -9.67], [0.35, -9.78]),
    ring([4.12, -9.67], [8.48, -9.67], [8.57, -14.14], [4.2, -14.24]),
    rect(5.29, 8.35, -5.56, -3.82),
    ring([0, 0], [0.22, 0], [0.41, -5.56], [0.2, -5.56]),
    ring([8.02, 0], [8.2, 0], [8.4, -5.56], [8.1, -5.56]),
    rect(0, door - 0.54, -0.16, 0),
    rect(door + 0.54, 8.2, -0.16, 0),
    ring(...bay),
    ...rails.map((x) => rect(x - 0.027, x + 0.027, 0, 1.12)),
    // Pickets round the right-hand terrace, with a clear route from the kerb.
    rect(5.91, 8.17, 2.57, 2.66),
    rect(8.08, 8.17, 0, 2.58),
    rect(0.11, 1.41, 0.02, 0.6),
    ...tables.map(([x, z]) => rect(x - 0.82, x + 0.82, z - 0.37, z + 0.37)),
    // The former door between the two rooms has been removed.
    rect(5.47, 5.62, -1.13, -0.16),
    rect(5.36, 5.54, -3.82, -2.39),
    ring([3.03, -5.56], ...counter, [5.29, -2.97], [5.29, -5.56]),
    rect(0.33, 0.94, -4.11, -2.54),
    rect(0.43, 2.67, -5.56, -4.98),
    rect(seat[0] - 0.72, seat[0] + 0.72, seat[1] - 1.07, seat[1] + 1.07),
  ],
  above: [[2.6, 3.04] as [number, number]],
}
