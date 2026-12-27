import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length, yawOf } from '../roadPlan'

// King's College School. Draw each section in order along the outside
// wall. X runs from the left corner, so the roof and wall use the same ends.
export function section(k: Kit, a: Vec2, b: Vec2, draw: (w: number) => void) {
  k.at(a[0], 0, a[1], yawOf(a, b), () => draw(length(a, b)))
}

export function between(a: Vec2, b: Vec2, t: number): Vec2 {
  return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
}

export function wall(k: Kit, w: number, h: number, finish: string) {
  // The lowest point here is 20 cm below the foundation datum.
  k.box(w / 2, (h - 0.36) / 2, -0.105, w + 0.015, h + 0.36, 0.21, finish)
}

export function lights(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  cols: number,
  rows: number,
  frame: string,
  glass = 'glass:#455567'
) {
  k.box(x, y, 0.018, w + 0.09, h + 0.1, 0.068, frame)
  k.box(x, y, 0.061, w, h, 0.028, glass)
  // Stand the sides and head of larger frames proud of the pane.
  if (w > 1.1) {
    for (const s of [-1, 1]) k.box(x + s * (w / 2 + 0.012), y, 0.084, 0.076, h + 0.044, 0.109, frame)
    k.box(x, y + h / 2 + 0.023, 0.078, w + 0.126, 0.077, 0.132, frame)
  }
  for (let i = 1; i < cols; i++) k.box(x + w * (i / cols - 0.5), y, 0.095, 0.052, h, 0.064, frame)
  for (let j = 1; j < rows; j++) k.box(x, y + h * (j / rows - 0.5), 0.087, w, 0.056, 0.048, frame)
  k.box(x, y - h / 2 - 0.048, 0.069, w + 0.17, 0.077, 0.16, frame)
}

export function doors(k: Kit, x: number, step: number, w: number, h: number, frame: string, panel: string) {
  k.box(x, step + h / 2, 0.025, w + 0.17, h + 0.12, 0.082, frame)
  for (const side of [-1, 1]) {
    const u = x + (w * side) / 4
    k.box(x + side * (w / 2 + 0.043), step + h / 2, 0.087, 0.093, h + 0.092, 0.173, frame)
    k.box(u, step + h / 2, 0.077, w / 2 - 0.046, h, 0.055, panel)
    k.box(u, step + h * 0.6, 0.112, w / 2 - 0.19, h * 0.69, 0.034, 'glass:#304252')
    k.box(u, step + 0.126, 0.114, w / 2 - 0.084, 0.145, 0.036, 'metal:#918e83')
    k.box(x + side * 0.107, step + 1.14, 0.152, 0.036, 0.52, 0.054, 'metal:#dbd7cc')
  }
  k.box(x, step - 0.028, 0.089, w + 0.21, 0.114, 0.268, 'stone:#b5ab9b')
}

type Point = [number, number, number]

export const at = ([x, z]: Vec2, h: number): Point => [x, h, z]

// The paired slopes can have different pitches. Explicit distances run
// from one verge to the other and up the fall of the roof in metres.
export function sheet(k: Kit, a: Point, b: Point, c: Point, d: Point, finish: string) {
  const span = (p: Point, q: Point) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2])
  const u = span(a, b),
    v = span(a, d)
  k.tri(a, b, c, finish, [
    [0, 0],
    [u, 0],
    [u, span(b, c)],
  ])
  k.tri(a, c, d, finish, [
    [0, 0],
    [u, span(b, c)],
    [0, v],
  ])
}

export function pitch(
  k: Kit,
  [a, b, c, d]: Vec2[],
  h: number,
  rise: number,
  finish: string,
  cover: string,
  trim: string,
  axis = 0.5
) {
  const l = at(between(a, d, axis), h + rise),
    r = at(between(b, c, axis), h + rise)
  const A = at(a, h),
    B = at(b, h),
    C = at(c, h),
    D = at(d, h)
  sheet(k, A, B, r, l, cover)
  sheet(k, C, D, l, r, cover)
  const west = length(a, d),
    east = length(b, c)
  k.tri(D, A, l, finish, [
    [0, h],
    [west, h],
    [west * (1 - axis), h + rise],
  ])
  k.tri(B, C, r, finish, [
    [0, h],
    [east, h],
    [east * axis, h + rise],
  ])
  for (const [p, q] of [
    [D, l],
    [A, l],
    [B, r],
    [C, r],
    [l, r],
    [A, B],
    [D, C],
  ])
    k.rod(...p, ...q, 0.095, trim, 5)
}
