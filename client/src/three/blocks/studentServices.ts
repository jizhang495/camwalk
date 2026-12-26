import type { Kit } from '../kit'
import { panel } from '../wallPanel'

type Point = [number, number, number]

export const limestone = 'portland:#ddcaae'
export const weathered = 'portland:#bcaa93'

// The stone doorcases in the two buildings have a shallow curved hood.
// The lunettes in the lecture theatre use the same profile on a full semicircle.
export function arch(
  k: Kit,
  x: number,
  spring: number,
  z: number,
  radius: number,
  rise: number,
  band: number,
  trim: string,
  infill?: string
) {
  const steps = rise < radius / 2 ? 10 : 16
  function edge(i: number, width: number, depth: number): Point {
    const t = (Math.PI * i) / steps
    return [x + (radius + width) * Math.cos(t), spring + (rise + width) * Math.sin(t), z + depth]
  }
  // Unroll the two returns separately. The outer curve is longer, and
  // its depth axis runs the opposite way to the inside of the arch.
  let outerLength = spring
  let innerLength = spring
  for (let i = 0; i < steps; i++) {
    const a = edge(i, 0, 0),
      b = edge(i + 1, 0, 0)
    const c = edge(i, band, 0),
      d = edge(i + 1, band, 0)
    k.tri(a, c, d, trim)
    k.tri(a, d, b, trim)
    if (band < 0.05) continue
    const outer = edge(i, band, -0.127),
      next = edge(i + 1, band, -0.127)
    const outerEnd = outerLength + Math.hypot(d[0] - c[0], d[1] - c[1])
    k.tri(c, outer, next, trim, [
      [0, outerLength],
      [0.127, outerLength],
      [0.127, outerEnd],
    ])
    k.tri(c, next, d, trim, [
      [0, outerLength],
      [0.127, outerEnd],
      [0, outerEnd],
    ])
    outerLength = outerEnd
    const p = edge(i, 0, -0.045),
      q = edge(i + 1, 0, -0.045)
    const innerEnd = innerLength + Math.hypot(b[0] - a[0], b[1] - a[1])
    k.tri(p, a, b, trim, [
      [-0.045, innerLength],
      [0, innerLength],
      [0, innerEnd],
    ])
    k.tri(p, b, q, trim, [
      [-0.045, innerLength],
      [0, innerEnd],
      [-0.045, innerEnd],
    ])
    innerLength = innerEnd
    if (infill) k.tri([x, spring, z - 0.045], p, q, infill)
  }
}

// Raised panels, meeting stiles and paired pulls on the two sets of oak doors.
export function doubleDoor(k: Kit, x: number, z: number, w: number, h: number, oak: string, recess: string) {
  k.box(x, h / 2, z, w + 0.13, h + 0.1, 0.085, '#423327')
  for (const side of [-1, 1]) {
    const u = x + (side * w) / 4
    panel(k, u, h / 2, z + 0.05, w / 2 - 0.018, h, oak)
    for (const row of [0, 1, 2]) {
      const y = (h * (row + 0.5)) / 3
      panel(k, u, y, z + 0.06, w / 2 - 0.16, h / 3 - 0.13, recess)
      panel(k, u, y, z + 0.07, w / 2 - 0.23, h / 3 - 0.2, oak)
    }
    k.box(x + side * 0.083, 1.17, z + 0.11, 0.027, 0.34, 0.045, 'metal:#796047')
  }
  k.box(x, 0.035, z + 0.063, w + 0.2, 0.07, 0.16, weathered)
}
