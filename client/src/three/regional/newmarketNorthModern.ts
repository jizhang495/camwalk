import type { Kit } from '../kit'
import { deck, type Vec2 } from './causewayParts'

/** Level slab over an outline of the plan, with its edge and its underside. */
export function convexSlab(k: Kit, outline: Vec2[], low: number, high: number, tint: string, under = tint) {
  deck(k, outline, high, tint)
  // The underside is the same outline seen from below.
  const points = outline.map(([u, v]): [number, number, number] => [u, low, -v])
  for (let i = 2; i < points.length; i++) {
    const [a, b, c] = [points[0], points[i - 1], points[i]]
    const up = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) > 0
    k.tri(a, up ? c : b, up ? b : c, under)
  }
  outline.forEach(([u, v], i) => {
    const [s, t] = outline[(i + 1) % outline.length],
      l = Math.hypot(s - u, t - v)
    k.at((u + s) / 2, (low + high) / 2, -(v + t) / 2, Math.atan2(t - v, s - u), () => k.box(0, 0, 0, l, high - low - 0.016, 0.07, tint)) // prettier-ignore
  })
}

/** White timber casement: outer frame, a post between the lights and a top light. */
export function casement(
  k: Kit,
  x: number,
  w: number,
  low: number,
  top: number,
  { lights = 1, transom = 0.74, z = -0.05, frame = '#f1f0eb', sill = true } = {}
) {
  // prettier-ignore
  const h = top - low,
    y = (low + top) / 2
  k.box(x, y, z - 0.02, w, h, 0.03, 'glass:#3b4751')
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.03), y, z + 0.02, 0.07, h + 0.01, 0.08, frame)
    k.box(x, y + s * (h / 2 - 0.035), z + 0.02, w - 0.12, 0.07, 0.08, frame)
  }
  for (let i = 1; i < lights; i++) k.box(x + (i / lights - 0.5) * w, y, z + 0.02, 0.07, h - 0.1, 0.07, frame)
  if (transom) k.box(x, low + h * transom, z + 0.02, w - 0.1, 0.065, 0.075, frame)
  if (sill) k.box(x, low - 0.03, z + 0.07, w + 0.08, 0.06, 0.16, frame)
}
/** Flat roof behind a white fascia with a dark lip. Drawn over the walls. */
export function fascia(k: Kit, w: number, low: number, high: number, tint = '#eeede8') {
  k.box(w / 2, (low + high) / 2, 0.06, w + 0.16, high - low, 0.16, tint)
  k.box(w / 2, high + 0.02, 0.05, w + 0.2, 0.05, 0.22, '#3b3e40')
}
