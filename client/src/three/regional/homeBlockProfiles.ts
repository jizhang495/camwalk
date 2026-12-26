import type { Kit } from '../kit'
import { sheet, type Point } from './homeFinish'

function strip(k: Kit, a: Point, b: Point, c: Point, d: Point, tint: string) {
  k.tri(a, b, c, tint)
  k.tri(a, c, d, tint)
}

/** Fold the fascia back to the wall under the eaves, or over the top of a coping. */
export function flashing(
  k: Kit,
  l: number,
  r: number,
  low: number,
  top: number,
  back: number,
  front: number,
  tint: string,
  cap = false
) {
  sheet(k, l, r, low, top, front, tint)
  const [y, a, b] = cap ? [top, front, back] : [low, back, front]
  strip(k, [l, y, a], [r, y, a], [r, y, b], [l, y, b], tint)
}

/** Two pitches of a ridge tile, including the exposed ends at hips. */
export function ridgeCap(k: Kit, p: Point, q: Point, tint: string) {
  const dx = q[0] - p[0],
    dz = q[2] - p[2]
  const length = Math.hypot(dx, dz)
  if (length < 0.001) return
  const cap = ([x, y, z]: Point): Point[] => {
    const u = (dz * 0.09) / length,
      v = (dx * 0.09) / length
    return [
      [x + u, y - 0.07, z - v],
      [x, y + 0.11, z],
      [x - u, y - 0.07, z + v],
    ]
  }
  const [a, b, c] = cap(p),
    [d, e, f] = cap(q)
  strip(k, a, b, e, d, tint)
  strip(k, b, c, f, e, tint)
  k.tri(a, c, b, tint)
  k.tri(d, e, f, tint)
}

/** The downpipes and tapered pots are hollow. */
export function tube(
  k: Kit,
  x: number,
  z: number,
  low: number,
  top: number,
  base: number,
  rim: number,
  sides: number,
  tint: string
) {
  const edge = (i: number): Point[] => {
    const a = (i * 2 * Math.PI) / sides
    const u = Math.sin(a),
      v = Math.cos(a)
    return [
      [x + base * u, low, z + base * v],
      [x + rim * u, top, z + rim * v],
    ]
  }
  let left = edge(0)
  for (let i = 1; i <= sides; i++) {
    const right = edge(i)
    strip(k, left[0], right[0], right[1], left[1], tint)
    left = right
  }
}
