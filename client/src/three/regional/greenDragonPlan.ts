import type { Vec2 } from '../../geo'
import { frameAt } from './solidSpans'

// The complete listed row at 5–11 Water Street occupies one mapped outline,
// w135978066. Local X runs east along the front and Z towards the river.
// Only the left-hand pub door, between two projecting bays, is open.
export const origin: Vec2 = [1906.3, -1540.1]
export const yaw = Math.atan2(13.7, 25)
export const dragonPoint = frameAt(origin, yaw)
export const door = 4.04
export const end = 14.16
export const bays = [1.95, 5.82]
export const rails = [door - 0.67, door + 0.67]
export const fire: Vec2 = [8.68, -3.06]
export const bar = { x: 4.44, z: -8.29, width: 5.12 }
export const ledge = { x: 9.35, z: -5.935, width: 1.94 }
export const highSeats = [8.83, 9.87]
export const posts = [1.74, 7.08]
export const seats: [number, number, number][] = [
  [1.06, -1.43, 1],
  [6.3, -0.98, 2],
  [11.66, -0.98, 2],
  [12.26, -5.45, 0],
  [1.08, -4.27, 1],
]

export function bay(x: number): Vec2[] {
  return [
    [x - 1.03, 0],
    [x - 0.65, 0.49],
    [x + 0.65, 0.49],
    [x + 1.03, 0],
  ]
}

const ring = (...points: Vec2[]) => points.flatMap(([x, z]) => dragonPoint(x, z))
const rect = (left: number, right: number, back: number, front: number) =>
  ring([left, front], [right, front], [right, back], [left, back])

export const greenDragonWalls = {
  corners: 8,
  parts: [
    // Nos. 7–11, including the closed carriage doors, and the service wing.
    ring([end, 0], [28.51, 0], [28.2, -6.37], [end, -6.37]),
    ring([22.08, -6.37], [28.2, -6.37], [27.93, -12.06], [21.8, -11.89]),
    ring([0.3, -9.77], [13.49, -9.77], [13.47, -11.89], [0.36, -11.89]),
    rect(7.39, 13.52, -9.77, -6.22),
    rect(7.39, end, -6.38, -6.21),
    rect(0, 0.27, -9.77, 0),
    rect(-0.51, 0, -2.691, -1.612),
    rect(end - 0.15, end, -6.3, 0),
    rect(0, door - 0.56, -0.16, 0),
    rect(door + 0.56, end, -0.16, 0),
    rect(door - 0.63, door - 0.54, -1.21, -0.16),
    ...rails.map((x) => rect(x - 0.026, x + 0.026, 0, 1.16)),
    rect(12.889, 14, -0.025, 0.835),
    ...bays.map((x) => ring(...bay(x))),
    rect(bar.x - bar.width / 2, bar.x + bar.width / 2, -9.77, bar.z + 0.38),
    rect(ledge.x - ledge.width / 2, ledge.x + ledge.width / 2, -6.22, ledge.z + 0.223),
    ...highSeats.map((x) => rect(x - 0.172, x + 0.172, -5.782, -5.438)),
    ...posts.map((x) => rect(x - 0.131, x + 0.131, -6.21, -5.94)),
    rect(fire[0] - 0.85, fire[0] + 0.85, fire[1] - 1.13, fire[1] + 1.13),
    ...seats.map(([x, z, quarter]) =>
      quarter === 1
        ? rect(x - 0.72, x + 0.72, z - 1.07, z + 1.07)
        : rect(x - 1.07, x + 1.07, z - 0.72, z + 0.72)
    ),
  ],
  above: [[2.58, 3.02] as [number, number]],
}
