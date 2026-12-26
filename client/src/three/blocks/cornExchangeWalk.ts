import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'

export const buff = 'stock:#e1bf8f'
export const concrete = 'portland:#c2b9a7'
export const plinth = 'stone:#a19b8c'
export const iron = 'enamel:#242e39'
export const zinc = 'metal:#a9b4b9'
export const blue = 'enamel:#20396a'
export const walk = 3.81

// Both outlines contain the same three long edges. Put the origin at the
// shared northern end of the straight, with +X towards the hotel.
export function cornExchange(k: Kit, points: Vec2[], start: number, end: number, build: (p: Vec2[]) => void) {
  const [x, z] = points[start]
  const yaw = Math.atan2(z - points[end][1], points[end][0] - x)
  const c = Math.cos(yaw),
    s = Math.sin(yaw)
  const p = points.map<Vec2>(([u, v]) => [(u - x) * c - (v - z) * s, (u - x) * s + (v - z) * c])
  k.at(x, 0, z, yaw, () => build(p))
}

export function along(k: Kit, [x, z]: Vec2, [u, v]: Vec2, build: (w: number) => void) {
  k.at(x, 0, z, Math.atan2(z - v, u - x), () => build(Math.hypot(u - x, v - z)))
}

// Lay out the stock bond continuously around the two curved ends. Use the
// same perimeter for the soffit and roof, even where the walk narrows.
export function storey(k: Kit, p: Vec2[], low: number, high: number, tint: string, roof = tint) {
  const contour = p.map(([x, z]) => new Vector2(x, z))
  const clockwise = ShapeUtils.isClockWise(contour)
  const vertices = (y: number) => p.map<[number, number, number]>(([x, z]) => [x, y, z])
  const base = vertices(low),
    top = vertices(high)
  for (const [a, b, c] of ShapeUtils.triangulateShape(contour, [])) {
    k.tri(top[a], top[c], top[b], roof)
    k.tri(base[a], base[b], base[c], tint)
  }
  let u = 0
  for (let i = 0; i < p.length; ++i) {
    const j = (i + 1) % p.length
    const a = clockwise ? i : j,
      b = clockwise ? j : i
    const v = u + Math.hypot(p[i][0] - p[j][0], p[i][1] - p[j][1])
    k.tri(base[a], base[b], top[b], tint, [
      [u, low],
      [v, low],
      [v, high],
    ])
    k.tri(top[b], top[a], base[a], tint, [
      [v, high],
      [u, high],
      [u, low],
    ])
    u = v
  }
}

// Inclined faces of the vertical screens. A narrow return catches daylight
// on the leading edge without a separate metal box for every louvre.
export function louvres(k: Kit, w: number, low: number, high: number, z: number, tint: string, edge: string) {
  const n = Math.round(w / 0.344)
  const pitch = w / n
  for (let i = 0; i < n; ++i) {
    const x = i * pitch,
      u = x + pitch - 0.052
    k.tri([x, low, z], [u, low, z + 0.094], [x, high, z], tint, undefined, [0.84, 1, 0.84])
    k.tri([x, high, z], [u, low, z + 0.094], [u, high, z + 0.094], tint, undefined, [0.84, 1, 1])
    k.tri([u, low, z + 0.094], [x + pitch, low, z], [u, high, z + 0.094], edge)
    k.tri([u, high, z + 0.094], [x + pitch, low, z], [x + pitch, high, z], edge)
  }
}

// Square stanchions and a continuous steel handrail. The much finer flats
// between them only need the two visible faces.
export function rail(k: Kit, w: number, y = walk, rise = 0) {
  const n = Math.ceil(w / 2.3)
  const run = Math.hypot(w, rise)
  for (const h of [0.13, 1.085])
    k.box(w / 2, y + rise / 2 + h, -0.064, run + 0.025, 0.063, 0.083, iron, 0, 0, Math.atan2(rise, w))
  for (let i = 0; i < n; ++i) {
    k.box((i * w) / n, y + (i * rise) / n + 0.534, -0.064, 0.083, 1.125, 0.101, iron)
    const bars = Math.ceil(w / n / 0.154)
    for (let j = 1; j < bars; ++j) {
      const t = (i + j / bars) / n
      const x = w * t,
        h = y + rise * t
      for (const s of [-1, 1]) {
        const a = x - 0.016 * s,
          b = x + 0.016 * s
        k.tri([a, h + 0.12, -0.04], [b, h + 0.12, -0.04], [b, h + 1.09, -0.04], iron)
        k.tri([a, h + 0.12, -0.04], [b, h + 1.09, -0.04], [a, h + 1.09, -0.04], iron)
      }
    }
  }
}
