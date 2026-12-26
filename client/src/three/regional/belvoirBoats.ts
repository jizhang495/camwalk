import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { stud } from './boathouseParts'
import { dim, ground, sheet, type Point } from './defrevilleParts'

// Parts of the two boathouses below Beaulands Close. All of them work in wall
// space, where X runs along the wall and +Z faces out.

const both = [-1, 1]

/** Painted trim which stands a little proud of the render, from corner to corner. */
export const trim = (k: Kit, [l, r]: Vec2, [low, top]: Vec2, tint: string, z = 0.012, deep = 0.05) =>
  k.box((l + r) / 2, (low + top) / 2, z, r - l, top - low, deep, tint)

export type Steel = {
  /** Middle, width, sill and head. */
  x: number
  w: number
  low: number
  top: number
  /** Places of the upright bars as shares of the width. */
  bars?: number[]
  rows?: number
  /** Small winged badge in the glass over the middle. */
  badge?: boolean
  /** One leaf from sill to head: its left and right edge as shares of the width. */
  door?: Vec2
  frame: string
  glass?: string
  z?: number
}
/** Steel window with wide middle panes and level bars. */
export function steelWindow(k: Kit, s: Steel) {
  const { x, w, low, top, bars = [0.25, 0.75], rows = 4, badge, door, frame, glass = 'glass:#414b55' } = s
  const z = s.z ?? -0.1,
    h = top - low,
    y = (low + top) / 2
  sheet(k, x - w / 2, x + w / 2, low, top, z, glass)
  for (const e of both) {
    k.box(x + e * (w / 2 - 0.03), y, z + 0.02, 0.06, h, 0.06, frame)
    k.box(x, y + e * (h / 2 - 0.03), z + 0.02, w, 0.06, 0.06, frame)
  }
  for (const t of bars) k.box(x + (t - 0.5) * w, y, z + 0.018, 0.055, h, 0.055, frame)
  for (let i = 1; i < rows; i++) k.box(x, low + (h * i) / rows, z + 0.012, w - 0.06, 0.024, 0.036, frame)
  if (door) {
    const [a, b] = door.map((t) => x + (t - 0.5) * w)
    k.box((a + b) / 2, low + 0.3, z + 0.02, b - a, 0.6, 0.05, frame)
    k.box(b - 0.1, low + 1.02, z + 0.06, 0.03, 0.18, 0.05, '#c9ccce')
  }
  if (badge)
    for (const e of both) {
      stud(k, [x, top - 0.23], [x + e * 0.17, top - 0.1], 0.07, frame, z + 0.02, 0.012)
      stud(k, [x, top - 0.17], [x + e * 0.1, top - 0.08], 0.05, frame, z + 0.02, 0.012)
    }
}

/** A shield in plain colours. The four quarters run left to right from the top. */
export function shield(k: Kit, x: number, y: number, z: number, w: number, tints: string[], edge: string) {
  const h = w * 1.06
  const line: Vec2[] = [
    [-w / 2, h / 2],
    [-w / 2, -h * 0.3],
    [-w * 0.36, -h * 0.42],
    [0, -h / 2],
    [w * 0.36, -h * 0.42],
    [w / 2, -h * 0.3],
    [w / 2, h / 2],
  ]
  const place = ([a, b]: Vec2, lift: number, by = 1): Point => [x + a * by, y + b * by, z + lift]
  for (let i = 1; i < line.length - 1; i++)
    k.tri(place(line[0], 0.03), place(line[i], 0.03), place(line[i + 1], 0.03), edge)
  // The rim gives it some depth when it is seen from the side.
  line.forEach((a, i) => {
    const b = line[(i + 1) % line.length]
    k.tri(place(a, 0), place(b, 0), place(b, 0.03), dim(edge, 0.7))
    k.tri(place(a, 0), place(b, 0.03), place(a, 0.03), dim(edge, 0.7))
  })
  tints.forEach((tint, i) => {
    const [s, t] = [i % 2 ? 1 : -1, i < 2 ? 1 : -1]
    k.box(x + s * w * 0.21, y + t * h * 0.19 + h * 0.03, z + 0.034, w * 0.36, h * 0.33, 0.012, tint)
    // A darker charge breaks up each quarter.
    k.box(
      x + s * w * 0.21,
      y + t * h * 0.19 + h * 0.03,
      z + 0.042,
      w * 0.16,
      h * 0.16,
      0.01,
      dim(tint, 0.66),
      0,
      0,
      0.78
    )
  })
}

/** White tube along a line of points, rounded at its bends. Points are (x, y, z). */
export function tube(k: Kit, points: Point[], r: number, tint: string) {
  for (let i = 1; i < points.length; i++) {
    k.rod(...points[i - 1], ...points[i], r, tint, 8)
    if (i < points.length - 1) k.ball(...points[i], r, r, r, tint)
  }
}

/** Round lamp on a wall with a hooded upper half. */
export function bulkhead(k: Kit, x: number, y: number, tint = '#2c2f33') {
  k.cyl(x, y, 0.05, 0.19, 0.19, 0.1, tint, 16, Math.PI / 2)
  k.cyl(x, y - 0.02, 0.075, 0.14, 0.14, 0.09, '#dfe1dc', 16, Math.PI / 2)
  k.box(x, y + 0.07, 0.1, 0.3, 0.13, 0.05, tint)
}

/** The apron between both boathouses and the river, cast in bays with dark joints. */
export const concrete = 'asphalt:#c6bfac'
export function joints(k: Kit, slip: number, [l, r]: Vec2, [low, top]: Vec2, places: number[]) {
  const line = (a: Vec2, b: Vec2) =>
    ground(
      k,
      [
        [a[0], a[1]],
        [b[0], a[1]],
        [b[0], b[1]],
        [a[0], b[1]],
      ],
      'asphalt:#6d6a60',
      -0.009
    )
  k.at(0, -slip, 0, 0, () => {
    for (const u of places) line([u - 0.02, low], [u + 0.02, top])
    line([l, -4.32], [r, -4.28])
  })
}
