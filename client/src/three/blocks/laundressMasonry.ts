import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'

export type Vertex = [number, number, number]
export const levelPoint = ([x, z]: Vec2, y: number): Vertex => [x, y, z]
export const along = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]

// Give each of the irregular pitches its own metre-scale axes, keeping the
// tile courses parallel to the eaves. Look uphill from a–b towards d–c.
export function pitch(k: Kit, a: Vertex, b: Vertex, c: Vertex, d: Vertex, finish: string) {
  const dx = b[0] - a[0],
    dz = b[2] - a[2]
  const run = Math.hypot(dx, dz)
  const uv = ([x, y, z]: Vertex): Vec2 => [
    ((x - a[0]) * dx + (z - a[2]) * dz) / run,
    Math.hypot(y - a[1], ((x - a[0]) * dz - (z - a[2]) * dx) / run),
  ]
  k.tri(a, b, c, finish, [[0, 0], [run, 0], uv(c)])
  k.tri(a, c, d, finish, [[0, 0], uv(c), uv(d)])
}

// Shallow segmental heads. Small changes in tint pick out the radial joints
// without needing an instanced box for every brick.
export function camber(
  k: Kit,
  x: number,
  head: number,
  z: number,
  w: number,
  rise: number,
  trim: string,
  brick: string,
  shade: string
) {
  const spring = head - rise
  const p = (t: number, h: number): Vertex => [x + t * (w / 2 + h * 0.22), head + h - rise * t * t, z]
  for (let i = 0; i < 9; i++) {
    const t = (i * 2) / 9 - 1,
      u = ((i + 1) * 2) / 9 - 1
    const a = p(t, 0),
      b = p(u, 0),
      c = p(u, 0.19),
      d = p(t, 0.19)
    const tint = i % 2 ? brick : shade
    k.tri(a, b, c, tint)
    k.tri(a, c, d, tint)
    k.tri([x, spring, z], b, a, trim)
  }
}
