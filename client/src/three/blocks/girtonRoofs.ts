import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sheet, type P3 } from '../regional/placeParts'

export type Range = [Vec2, Vec2, Vec2, Vec2]

export function between(a: Vec2, b: Vec2, t: number): Vec2 {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
}

export function top([x, z]: Vec2, y: number): P3 {
  return [x, y, z]
}

// First side is the front eave. Keep every verge on the actual wall,
// including the two slightly skew party lines through the eastern offices.
// A zero hip stops at the ridge of the next range or a gable wall.
export function girtonRoof(
  k: Kit,
  range: Range,
  h: number,
  rise: number,
  hips: Vec2,
  finish: string,
  depth = 0.5
) {
  const [a, b, c, d] = range
  const [A, B, C, D] = range.map((p) => top(p, h))
  const left = between(a, d, depth),
    right = between(b, c, depth)
  const L = top(between(left, right, hips[0]), h + rise)
  const R = top(between(right, left, hips[1]), h + rise)
  sheet(k, [A, B, R, L], finish)
  if (depth < 1) sheet(k, [C, D, L, R], finish)
  if (hips[0]) sheet(k, [D, A, L], finish)
  if (hips[1]) sheet(k, [B, C, R], finish)
  const ridge = (p: P3, q: P3) => k.rod(...p, ...q, 0.075, '#76675a', 6)
  ridge(L, R)
  if (hips[0]) {
    ridge(A, L)
    ridge(D, L)
  }
  if (hips[1]) {
    ridge(B, R)
    ridge(C, R)
  }
}
