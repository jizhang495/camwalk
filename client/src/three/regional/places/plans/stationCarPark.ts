import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Coordinates relative to the north service aisle w449098860. The parallel
// aisles w373697152, w373697150 and w373697148 lie 15.3, 31.3 and 47.4 m
// to its right. Stop short of w1212222951 (footway) and w45275300.
const yaw = Math.atan2(-13.8, 32.6),
  dx = Math.cos(yaw),
  dz = -Math.sin(yaw)
function at(u: number, v: number): Vec2 {
  return [1394.7 + dx * u - dz * v, 897.9 + dz * u + dx * v]
}
export function bay(left: number, right: number, from: number, to: number): [Vec2, Vec2, Vec2, Vec2] {
  return [at(left, from), at(right, from), at(right, to), at(left, to)]
}
export const rows = [7.65, 23.3, 39.35]
export const first = 6.5,
  pitch = 2.45
// Leave an aisle between each pair of parked rows. All physical cars have
// a guard and all four tyres use the road material level.
export const cars = [
  // Leave the approach from w1217506774 clear where cycles join the first aisle.
  [0, 5, -1, 7],
  [0, 6, 1, 0],
  [0, 8, -1, 3],
  [1, 1, 1, 6],
  [1, 5, -1, 4],
  [1, 7, 1, 3],
  [2, 3, -1, 5],
  [2, 4, -1, 1],
  [2, 7, 1, 2],
].map(([row, slot, side, paint]) => {
  const u = first + pitch * (slot + 0.5),
    v = rows[row] + side * 2.45
  const scale = 1 - (paint % 3) * 0.058
  return {
    centre: at(u, v),
    yaw: yaw + (side < 0 ? Math.PI : 0),
    paint,
    scale,
    height: 1,
    outline: bay(u - 0.9, u + 0.9, v - 2.2 * scale, v + 2.2 * scale),
  }
})
export default {
  bounds: [1382, 900, 1424, 954],
  solids: cars.map(({ outline }, i): [string, typeof outline, number] => ['car-' + i, outline, 1.47]),
} satisfies PlacePlan
