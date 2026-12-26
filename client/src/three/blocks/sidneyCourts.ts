import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { at, panel, sheet, stroke, type Opening, type Point } from './botolphMasonry'

// Match the masonry that continues along the existing Sidney Street returns.
export const ketton = 'stone:#f9f1de'
export const honey = 'stone:#edddc0'
export const pale = 'stone:#fff7e7'
export const shadow = 'stone:#a48d70'
export const slate = 'slate:#8f929d'
export const iron = 'metal:#383a38'
export const both = [-1, 1] as const

export function flatRoof(k: Kit, ring: Vec2[], y: number, finish: string) {
  const contour = ring.map((p) => new Vector2(...p))
  for (const [a, b, c] of ShapeUtils.triangulateShape(contour, []))
    k.tri(at(ring[a], y), at(ring[c], y), at(ring[b], y), finish)
}

// Edge and ridge in the same left-to-right order as the elevation. Carry
// the slate courses up the pitch even at the oblique hipped ends.
export function pitch(
  k: Kit,
  a: Vec2,
  b: Vec2,
  left: Vec2,
  right: Vec2,
  y: number,
  peak: number,
  tint = slate
) {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const dx = (b[0] - a[0]) / w,
    dz = (b[1] - a[1]) / w
  const rx = right[0] - a[0],
    rz = right[1] - a[1],
    rise = peak - y
  const u = rx * dx + rz * dz,
    v = Math.hypot(rise, rz * dx - rx * dz)
  k.tri(at(a, y), at(b, y), at(right, peak), tint, [
    [0, 0],
    [w, 0],
    [u, v],
  ])
  if (left === right) return

  // The two facets can have different slopes at a hip. Unfold the ridge
  // about the shared diagonal (u,v), keeping its length in metres.
  const sx = left[0] - right[0],
    sz = left[1] - right[1]
  const diagonal2 = u * u + v * v
  const along = (rx * sx + rz * sz) / diagonal2
  const across = Math.hypot(rise * sx, rise * sz, rx * sz - rz * sx) / diagonal2
  const end: Vec2 = [u + along * u - across * v, v + along * v + across * u]
  k.tri(at(a, y), at(right, peak), at(left, peak), tint, [[0, 0], [u, v], end])
}

// Thin white glazing bars and separate recessed lights. The darkened underside
// of the head and reveal are part of the wall opening, not a painted backdrop.
export function casement(k: Kit, o: Opening, lights: number, transom = false, bars = true) {
  const { x, w, sill, head, depth } = o
  const h = head - sill,
    y = (head + sill) / 2,
    z = -depth,
    step = w / lights
  const rail = sill + h * 0.615
  const joinery = bars ? '#f1ebdd' : pale
  panel(k, x, y, z, w, h, 'glass:#394652', 0.95, 0.56)
  for (const s of both) {
    panel(k, x + s * (w / 2 - 0.033), y, z + 0.02, 0.066, h, joinery)
    panel(k, x, y + s * (h / 2 - 0.036), z + 0.021, w - 0.1, 0.072, joinery)
  }
  if (bars) {
    for (let i = 0; i < lights; i++)
      panel(k, x + step * (i + 0.5 - lights / 2), y, z + 0.011, 0.026, h - 0.1, joinery)
    const n = h > 1.7 ? 5 : 4
    for (let i = 1; i < n; i++)
      if (!transom || i !== 3) panel(k, x, sill + (i * h) / n, z + 0.015, w - 0.1, 0.025, joinery)
  }
  for (let i = 1; i < lights; i++)
    k.box(x + step * (i - lights / 2), y, z + 0.066, bars ? 0.091 : 0.118, h, 0.132, joinery)
  if (transom) k.box(x, rail, z + 0.069, w, bars ? 0.104 : 0.135, 0.147, joinery)
  k.box(x, sill - 0.042, 0.028 - depth / 2, w + 0.152, 0.11, 0.173 + depth, pale)
  if (transom) k.box(x, head + 0.048, 0.04, w + 0.19, 0.112, 0.158, ketton)
}

export function oak(k: Kit, x: number, y: number, z: number, w: number, h: number, glass = false) {
  const rim = '#7e482c'
  k.box(x, y + h / 2, z - 0.025, w, h, 0.058, '#543120')
  for (const s of both) {
    const u = x + s * w * 0.23
    for (const f of [0.23, 0.697]) {
      const v = y + h * f
      panel(k, u, v, z + 0.01, w * 0.392, h * (f > 0.5 ? 0.491 : 0.355), '#2c211b')
      if (glass && f > 0.5) {
        panel(k, u, v, z + 0.017, w * 0.348, h * 0.455, 'glass:#303640')
        panel(k, u, v, z + 0.025, 0.028, h * 0.466, rim)
        for (const t of both) panel(k, u, v + t * h * 0.08, z + 0.024, w * 0.364, 0.034, rim)
      } else panel(k, u, v, z + 0.015, w * 0.335, h * (f > 0.5 ? 0.448 : 0.307), '#70402a')
    }
    k.box(x + s * w * 0.471, y + h / 2, z + 0.02, 0.063, h, 0.063, rim)
  }
  k.box(x, y + h / 2, z + 0.018, 0.057, h, 0.05, rim)
  k.box(x, y + 0.422 * h, z + 0.028, w, 0.095, 0.055, rim)
  k.box(x + w * 0.104, y + 1.065, z + 0.06, 0.062, 0.174, 0.066, 'metal:#dcc28a')
}

// The head closes a rectangular opening, leaving the soffit and a band
// of dressed voussoirs around the void. Half arches meet on the mapped
// division through the centre of the Hall Court porch.
export function arch(
  k: Kit,
  x: number,
  r: number,
  y: number,
  rise: number,
  top: number,
  z: number,
  back: number,
  wall: string,
  trim: string,
  curve: 'round' | 'tudor' | 'pointed',
  half: -1 | 0 | 1 = 0
) {
  const n = curve === 'round' ? 7 : 5
  const point = (i: number, dy: number, d: number): Point => {
    const q = Math.sin((i * Math.PI) / (2 * n))
    const h =
      curve === 'round'
        ? Math.sqrt(1 - q * q)
        : Math.sqrt(1 - Math.abs(q)) * (1 + (curve === 'tudor' ? 0.29 : -0.18) * Math.abs(q))
    return [x + r * q, y + rise * h + dy, d]
  }
  for (let i = half === 1 ? 0 : -n; i < (half === -1 ? 0 : n); i++) {
    const a = point(i, 0, z),
      b = point(i + 1, 0, z)
    const t = Math.min((top - y - rise) * 0.8, 0.165)
    const c = point(i + 1, t, z),
      d = point(i, t, z)
    sheet(k, a, b, c, d, trim, i % 2 ? 0.94 : 1)
    sheet(k, d, c, [c[0], top, z], [d[0], top, z], wall)
    sheet(k, b, a, point(i, 0, back), point(i + 1, 0, back), '#a3937c', 0.88, 0.42)
    stroke(k, a[0], a[1] + 0.025, b[0], b[1] + 0.025, z + 0.011, 0.046, shadow)
  }
}

// Projecting coats of arms are indicated in their broad colours only.
export function escutcheon(k: Kit, x: number, y: number, z: number, field: string, band: string) {
  k.box(x, y + 0.02, z, 0.415, 0.44, 0.1, pale)
  const f = z + 0.056
  k.tri([x - 0.203, y - 0.186, f], [x, y - 0.375, f], [x + 0.203, y - 0.186, f], field)
  panel(k, x, y + 0.006, f, 0.376, 0.381, field)
  stroke(k, x - 0.169, y + 0.184, x + 0.156, y - 0.197, f + 0.009, 0.093, band)
  panel(k, x, y + 0.117, f + 0.012, 0.36, 0.062, band)
  panel(k, x - 0.097, y - 0.114, f + 0.013, 0.076, 0.074, band)
}

export function merlons(k: Kit, x: number, y: number, w: number, count: number, z = 0, tint = ketton) {
  k.box(x, y - 0.05, z - 0.047, w, 0.115, 0.34, pale)
  const step = w / count
  for (let i = 0; i < count; i++) {
    const u = x + step * (i + 0.5 - count / 2)
    k.box(u, y + 0.248, z - 0.057, step * 0.555, 0.502, 0.289, tint)
    k.box(u, y + 0.508, z - 0.05, step * 0.555 + 0.111, 0.097, 0.397, pale)
  }
}

export function crowsteps(k: Kit, x: number, y: number, w: number, n: number, z = 0) {
  const step = w / (2 * n - 1)
  for (let i = 0; i < n; i++) {
    const d = w - i * 2 * step,
      v = y + i * 0.411
    k.box(x, v + 0.185, z - 0.093, d, 0.451, 0.352, ketton)
    k.box(x, v + 0.397, z - 0.092, d + 0.106, 0.08, 0.454, pale)
  }
  const top = y + n * 0.411
  k.cyl(x, top + 0.427, z - 0.088, 0.177, 0.177, 0.897, ketton, 8)
  k.cyl(x, top + 0.836, z - 0.088, 0.237, 0.237, 0.11, pale, 8)
}

export function flues(k: Kit, x: number, y: number, z: number, n: number) {
  k.box(x, y + 0.651, z, n * 0.591 + 0.177, 1.356, 0.794, honey)
  k.box(x, y + 1.328, z, n * 0.591 + 0.262, 0.155, 0.898, pale)
  for (let i = 0; i < n; i++) {
    const u = x + (i + 0.5 - n / 2) * 0.596
    k.cyl(u, y + 2.348, z, 0.268, 0.268, 1.965, ketton, 8)
    k.cyl(u, y + 3.248, z, 0.32, 0.32, 0.145, pale, 8)
    k.cyl(u, y + 3.357, z, 0.278, 0.278, 0.083, shadow, 8)
  }
}

// The late Gothic paired lights recur on the Old Library and its chapel
// return. Draw the cusped heads and labels in relief around recessed glass.
export function pointedLights(k: Kit, o: Opening, n = 2) {
  const { x, w, sill, head, depth } = o
  const y = (head + sill) / 2,
    h = head - sill,
    z = -depth
  const mid = sill + h * 0.486
  panel(k, x, y, z, w, h, 'leaded:#45515f', 1, 0.59)
  const step = w / n
  for (let i = 0; i < n; i++) {
    const u = x + (i + 0.5 - n / 2) * step
    for (const a of [head, mid]) {
      for (const side of both) {
        const f = side * step * 0.5
        const p: Point = [u, a - 0.055, z + 0.038],
          q: Point = [u + f * 0.702, a - 0.111, z + 0.038],
          r: Point = [u + f, a - 0.224, z + 0.038]
        const corner: Point = [u + f, a, z + 0.038]
        const strip = side > 0 ? [p, q, r] : [r, q, p]
        k.tri(strip[0], strip[1], corner, honey)
        k.tri(strip[1], strip[2], corner, honey)
        if (side > 0) k.tri(p, corner, [u, a, z + 0.038], honey)
        else k.tri(p, [u, a, z + 0.038], corner, honey)
        stroke(k, p[0], p[1], q[0], q[1], z + 0.048, 0.044, pale)
        stroke(k, q[0], q[1], r[0], r[1], z + 0.048, 0.044, pale)
      }
    }
  }
  for (let i = 0; i <= n; i++) k.box(x + (i - n / 2) * step, y, z / 2 - 0.014, 0.09, h, depth + 0.065, ketton)
  k.box(x, mid, z / 2 + 0.017, w, 0.097, depth + 0.107, pale)
  k.box(x, head + 0.047, 0.053, w + 0.28, 0.102, 0.173, pale)
  k.box(x, sill - 0.073, 0.018, w + 0.201, 0.142, 0.212, ketton)
  for (const s of both) {
    const u = x + s * (w / 2 + 0.09)
    k.box(u, head - 0.206, 0.054, 0.069, 0.436, 0.135, ketton)
    k.box(u, head - 0.436, 0.064, 0.179, 0.118, 0.178, honey)
  }
}

export function spire(k: Kit, x: number, y: number, z: number) {
  k.box(x, y + 0.121, z, 0.343, 0.263, 0.348, pale)
  k.cyl(x, y + 0.757, z, 0.013, 0.213, 1.083, ketton, 8)
  k.cyl(x, y + 1.266, z, 0.068, 0.068, 0.186, pale, 8)
  k.cyl(x, y + 0.456, z, 0.216, 0.216, 0.077, pale, 8)
}

// The walk stops at the outer line of the real recessed arches. A low,
// slack visitor cord marks that boundary without filling the arch.
export function cord(k: Kit, start: number, end: number, half = false) {
  const height = (t: number) => 0.704 + 0.239 * (half ? t * t : (2 * t - 1) ** 2)
  const n = half ? 3 : 6
  for (let i = 0; i < n; i++) {
    const a = i / n,
      b = (i + 1) / n
    stroke(k, start + (end - start) * a, height(a), start + (end - start) * b, height(b), -0.087, 0.046, iron)
  }
  for (const x of half ? [end] : [start, end]) panel(k, x, 0.948, -0.073, 0.086, 0.114, 'metal:#ae9670')
}

export function roundLight(k: Kit, o: Opening, wall: string, rim: string) {
  const { x, w, head, sill, depth } = o
  const r = w / 2,
    spring = head - r - 0.167
  panel(k, x, (sill + head) / 2, -depth, w, head - sill, 'leaded:#394455', 0.933, 0.622)
  arch(k, x, r, spring, r, head, 0.038, -depth + 0.007, wall, rim, 'round')
  for (const s of both) {
    k.box(x + s * (r + 0.054), (spring + sill) / 2, 0.02, 0.131, spring - sill, 0.131, rim)
    k.box(x + s * (r + 0.117), head - 0.149, 0.046, 0.087, 0.436, 0.103, rim)
    k.box(x + s * (r + 0.117), head - 0.384, 0.069, 0.181, 0.09, 0.139, shadow)
  }
  k.box(x, sill - 0.051, 0.026, w + 0.306, 0.139, 0.205, rim)
  k.box(x, head + 0.054, 0.062, w + 0.366, 0.121, 0.149, rim)
}
