import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'

// All three outlines have their outside on local +Z, in survey order.
export function elevation(k: Kit, a: Vec2, b: Vec2, draw: (width: number) => void) {
  const dx = b[0] - a[0],
    dz = b[1] - a[1]
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(-dz, dx), () => draw(Math.hypot(dx, dz)))
}

export function pane(k: Kit, x: number, y: number, z: number, w: number, h: number, tint: string) {
  const l = x - w / 2,
    r = x + w / 2,
    b = y - h / 2,
    t = y + h / 2
  k.tri([l, b, z], [r, b, z], [r, t, z], tint)
  k.tri([l, b, z], [r, t, z], [l, t, z], tint)
}

// Roof plane with a horizontal low edge AB. Measure UVs across that edge
// and up the slope, including the short hips at the pavilion.
export function fall(k: Kit, a: Vec2, b: Vec2, c: Vec2, d: Vec2, low: number, high: number, tint: string) {
  const dx = b[0] - a[0],
    dz = b[1] - a[1],
    w = Math.hypot(dx, dz)
  function uv(p: Vec2): Vec2 {
    const x = p[0] - a[0],
      z = p[1] - a[1]
    return [(x * dx + z * dz) / w, Math.hypot(high - low, (x * dz - z * dx) / w)]
  }
  const left: [number, number, number] = [a[0], low, a[1]]
  const right: [number, number, number] = [c[0], high, c[1]]
  k.tri(left, [b[0], low, b[1]], right, tint, [[0, 0], [w, 0], uv(c)])
  if (c !== d) k.tri(left, right, [d[0], high, d[1]], tint, [[0, 0], uv(c), uv(d)])
}
