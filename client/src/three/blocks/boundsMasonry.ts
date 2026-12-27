import type { Kit } from '../kit'
import { panel, type Point } from './botolphMasonry'

// The Woolf Institute echoes the paired coped gables of the Bounds to its north.
export const clipsham = 'stone:#e8dfca'
export const iron = 'metal:#39383b'

export function copedGable(k: Kit, x: number, half: number, foot: number, top: number, wall: string) {
  k.tri([x - half, foot, 0], [x + half, foot, 0], [x, top, 0], wall)
  const rise = top - foot
  for (const s of [-1, 1]) {
    k.box(
      x + (s * half) / 2,
      (top + foot) / 2 + 0.06,
      -0.05,
      Math.hypot(half, rise) + 0.14,
      0.18,
      0.32,
      clipsham,
      0,
      0,
      -s * Math.atan2(rise, half)
    )
    k.box(x + s * (half - 0.13), foot + 0.035, -0.025, 0.39, 0.17, 0.35, clipsham)
  }
}

// Work in the eave frame. Measure the tiles up the slope so the rows stay
// level on the steep pitches, including where the two ranges turn the corner.
export function roofStrip(
  k: Kit,
  left: number,
  right: number,
  foot: number,
  top: number,
  depth: number,
  cover: string
) {
  const a: Point = [left, foot, 0],
    b: Point = [right, foot, 0],
    c: Point = [right, top, -depth],
    d: Point = [left, top, -depth]
  const length = Math.hypot(top - foot, depth)
  k.tri(a, b, c, cover, [
    [left, 0],
    [right, 0],
    [right, length],
  ])
  k.tri(a, c, d, cover, [
    [left, 0],
    [right, length],
    [left, length],
  ])
}

// Flush cheeks buried in the slope and a thin projecting cover over two lights.
export function casementDormer(
  k: Kit,
  x: number,
  foot: number,
  z: number,
  w: number,
  h: number,
  frame: string
) {
  const y = foot + h / 2
  k.box(x, y, z - h / 2, w, h, h, iron)
  k.box(x, foot + h, z - h / 2, w + 0.14, 0.09, h + 0.24, 'metal:#525055')
  k.box(x, foot, z + 0.03, w + 0.12, 0.09, 0.24, frame)
  panel(k, x, y, z + 0.012, w - 0.12, h - 0.14, 'glass:#607182', 1, 0.63)
  for (const s of [-1, 0, 1]) k.box(x + (s * (w - 0.09)) / 2, y, z + 0.036, 0.085, h, 0.084, frame)
  for (const s of [-1, 1]) panel(k, x, y + (s * (h - 0.085)) / 2, z + 0.042, w, 0.085, frame)
}
