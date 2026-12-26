import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { archBricks, plane, type Item } from './catharineParts'
import { door, lights, sash, sill, verge, type Opening, type Site } from './gwydirParts'
import { coat, dim, panel, type Coat, type Point } from './homeFinish'

// Parts shared by the brick flats and houses of about 1980 round Castle Row and at
// 14 and 15 St Peter's Street: buff brick with cambered heads and bricks on edge for
// sills, white casements, brown tiles on dark rafter feet and gables with brick copings.
// Seen in the sale pictures of a flat there, September 2024:
// https://www.rightmove.co.uk/properties/150797357
export const buff = coat('gault:#b29b76'),
  brownTiles = coat('plain:#57483d'),
  edgeBrick = '#8a7658',
  coping = '#94805f',
  dark = '#2a2726',
  frame = '#eceae4',
  lead = '#7b8489'

export const bands = (c: Coat): [number, Coat][] => [[99, c]]

/** White casement under a cambered head, on a sill of bricks on edge. */
export const casement = (
  at: number,
  w: number,
  low: number,
  top: number,
  parts = 2,
  { level = false, transom }: { level?: boolean; transom?: number } = {}
): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.08,
  arch: level ? undefined : 0.05,
  paint: (k, o, own) => {
    lights(k, o, { frame, parts, transom })
    // Opening lights stand a little proud of the fixed ones.
    k.box(o.x - o.w / 2 + o.w / parts / 2, (low + top) / 2, -0.03, o.w / parts - 0.13, 0.035, 0.03, '#d8d6d0')
    if (!level) archBricks(k, o, 0.05, own, 0.2, dim(edgeBrick, 0.95))
    brickSill(k, o)
  },
})
export function brickSill(k: Kit, o: Opening) {
  const w = o.w + 0.24,
    n = Math.max(3, Math.round(w / 0.115))
  k.box(o.x, o.low - 0.08, 0.02, w, 0.15, 0.16, dim(edgeBrick, 0.62))
  for (let i = 0; i < n; i++)
    k.box(o.x + ((i + 0.5) / n - 0.5) * w, o.low - 0.075, 0.035, w / n - 0.014, 0.155, 0.17, i % 3 ? edgeBrick : dim(edgeBrick, 0.88)) // prettier-ignore
}
/** Boarded or glazed door of the flats. */
export const flatDoor = (at: number, w: number, top: number, paint: string, low?: number): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.12,
  // The step stands a little over the reveal below it.
  paint: (k, o) => door(k, { ...o, low: o.low + 0.012 }, { paint, frame: '#e6e3da', kind: 'glazed', step: '#a7a196' }), // prettier-ignore
})
/** Dark garage doors under a segmental arch. */
export const garage = (at: number, w: number, top: number, paint = '#35322f'): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  top,
  deep: 0.22,
  arch: 0.26,
  paint: (k, o, own) => {
    archBricks(k, o, 0.26, own, 0.215, dim(edgeBrick, 0.95))
    const h = o.top - o.low
    k.box(o.x, o.low + h / 2, -o.deep - 0.03, w, h, 0.05, paint)
    for (const t of [-1, 1]) k.box(o.x + (t * w) / 4, o.low + (h - 0.45) / 2 + 0.03, -o.deep + 0.015, w / 2 - 0.05, h - 0.5, 0.04, dim(paint, 1.12)) // prettier-ignore
    const n = Math.round(w / 0.13)
    for (let i = 1; i < n; i++) k.box(o.x - w / 2 + (i * w) / n, o.low + (h - 0.45) / 2 + 0.03, -o.deep + 0.037, 0.012, h - 0.5, 0.004, dim(paint, 0.6)) // prettier-ignore
    for (let i = 0; i < 3; i++) k.box(o.x, o.top - 0.4 + i * 0.13, -o.deep + 0.02, w, 0.11, 0.03, dim(paint, 1.05))
    k.box(o.x + 0.1, o.low + 1.05, -o.deep + 0.06, 0.05, 0.16, 0.05, '#b9b6ad')
  },
})

/** Dark feet of the rafters below the gutter, from A to B along the wall. */
export function rafterFeet(k: Kit, from: number, to: number, y: number, out = 0.3) {
  const n = Math.max(1, Math.round((to - from) / 0.42))
  for (let i = 0; i <= n; i++) k.box(from + ((to - from) * i) / n, y - 0.12, out / 2, 0.05, 0.13, out, dark, 0.35)
  k.box((from + to) / 2, y - 0.07, out + 0.02, to - from + 0.1, 0.1, 0.11, '#26282a')
}

/** Brick coping along a gable that stands above the tiles, with corbelled bricks at its feet. */
export function coped(k: Kit, line: Vec2[], z = -0.1) {
  const up = line.map(([x, y]): Vec2 => [x, y + 0.3])
  verge(k, up, z, coping, 0.34, 0.32)
  verge(k, line.map(([x, y]): Vec2 => [x, y + 0.39]), z, dim(coping, 1.14), 0.07, 0.37)
  for (const [x, y] of [line[0], line[line.length - 1]]) {
    const t = x === Math.min(...line.map((p) => p[0])) ? 1 : -1
    for (let i = 0; i < 4; i++) k.box(x - t * (0.03 + i * 0.045) + t * 0.14, y - 0.42 + i * 0.15, z, 0.34, 0.14, 0.32, i % 2 ? coping : dim(coping, 0.92)) // prettier-ignore
  }
}
export const roofOf =
  (k: Kit, s: Site, paint: Coat, start: number) =>
  (...p: Point[]) =>
    plane(k, s, paint, start, ...p)

/** Boxed window with a small gable on a bracket, high on the flats. */
export function oriel(k: Kit, x: number, low: number, top: number, w = 1.3, out = 0.42) {
  const h = top - low
  for (const t of [-1, 1]) {
    k.box(x + t * (w / 2 - 0.05), low + h / 2, out / 2, 0.1, h, out, frame)
    k.box(x + t * (w / 2 - 0.16), low + h / 2, out + 0.005, 0.05, h - 0.18, 0.03, frame)
  }
  k.box(x, low - 0.04, out / 2 + 0.02, w + 0.1, 0.12, out + 0.08, frame)
  k.box(x, low - 0.25, 0.14, 0.13, 0.34, 0.28, frame, 0.32)
  lights(k, { x, w: w - 0.18, low: low + 0.03, top: top - 0.02, deep: -out + 0.04 }, { frame, parts: 2 })
  const peak = top + w * 0.42,
    o = out + 0.02
  k.tri([x - w / 2, top, o], [x + w / 2, top, o], [x, peak, o], '#dddbd4')
  k.box(x, top, out / 2, w, 0.06, out, frame)
  for (const t of [-1, 1]) {
    const run = Math.hypot(w / 2 + 0.08, peak - top + 0.06)
    k.box(x + (t * (w / 2 + 0.08)) / 2, (top + peak) / 2 + 0.03, out / 2 - 0.55, run, 0.05, out + 1.24, '#8d8f8e', 0, 0, -t * Math.atan2(peak - top, w / 2)) // prettier-ignore
    k.box(x + (t * (w / 2 + 0.04)) / 2, (top + peak) / 2, o + 0.02, run, 0.1, 0.05, frame, 0, 0, -t * Math.atan2(peak - top, w / 2)) // prettier-ignore
  }
}

/** Canted window under a lead hood, standing on brick or hung on the wall. */
export function cantedBay(
  k: Kit,
  x: number,
  low: number,
  top: number,
  { w = 1.7, out = 0.5, foot, hood = 0.42 }: { w?: number; out?: number; foot?: number; hood?: number } = {}
) {
  const front = w - 2 * out,
    h = top - low
  const ring: Vec2[] = [
    [x - w / 2, 0],
    [x - front / 2, out],
    [x + front / 2, out],
    [x + w / 2, 0],
  ]
  for (let i = 0; i < 3; i++) {
    const [a, b] = [ring[i], ring[i + 1]],
      wide = Math.hypot(b[0] - a[0], b[1] - a[1])
    k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      lights(k, { x: wide / 2, w: wide, low, top, deep: 0.03 }, { frame, parts: i === 1 && front > 0.9 ? 2 : 1 })
      if (foot !== undefined) {
        panel(k, 0, wide, foot, low - 0.1, 0, buff)
        k.box(wide / 2, low - 0.05, 0, wide + 0.06, 0.12, 0.14, edgeBrick)
      } else k.box(wide / 2, low - 0.06, -0.04, wide, 0.14, 0.12, frame)
    })
  }
  if (foot === undefined) {
    const y = low - 0.13
    k.tri([ring[0][0], y, 0], [ring[1][0], y, out], [ring[2][0], y, out], '#8f8c84')
    k.tri([ring[0][0], y, 0], [ring[2][0], y, out], [ring[3][0], y, 0], '#8f8c84')
  }
  const o = 1.1,
    rim = ring.map(([u, v]): Point => [x + (u - x) * o, top + 0.02, v * o + (v ? 0.03 : 0)]),
    peak: Point = [x, top + hood, 0]
  for (let i = 0; i < 3; i++) k.tri(rim[i], rim[i + 1], peak, lead)
  k.box(x, top + 0.02, out / 2, front + 0.1, 0.05, out + 0.1, lead)
  return h
}

/** Sash of an older house with a cambered brick head and a stone sill. */
export const oldSash = (
  at: number,
  w: number,
  low: number,
  top: number,
  look: { lights?: number; rows?: number; frame?: string; head?: Coat; sill?: string; rise?: number } = {}
): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  low,
  top,
  deep: 0.1,
  arch: look.rise ?? 0.08,
  paint: (k, o, own) => {
    sash(k, o, { frame: look.frame ?? '#f0eee7', lights: look.lights ?? 2, rows: look.rows ?? 2 })
    archBricks(k, o, look.rise ?? 0.08, look.head ?? own, 0.215)
    sill(k, o, look.sill ?? '#dcd8cc', 0.08, 0.1, 0.1)
  },
})

/** Flat roof inside a low parapet with a coping. RING runs with the outline. */
export function flatRoof(k: Kit, ring: Vec2[], y: number, cap: string, felt = '#6b6d6c', wide = 0.24) {
  for (let i = 2; i < ring.length; i++) {
    const [a, b, c] = [ring[0], ring[i - 1], ring[i]].map(([x, z]): Point => [x, y - 0.14, z])
    k.tri(a, b, c, felt)
  }
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length],
      n = Math.hypot(q[0] - p[0], q[1] - p[1])
    k.at(p[0], 0, p[1], Math.atan2(p[1] - q[1], q[0] - p[0]), () =>
      k.box(n / 2, y + 0.02, -wide / 2 + 0.03, n + 0.06, 0.09, wide, cap)
    )
  })
}

/** Outline moved OUT to the line of the gutters. The ring runs with the site ring. */
export function eavesRing(ring: Vec2[], out: number): Vec2[] {
  const n = ring.length
  return ring.map((p, i) => {
    const o = ring[(i + n - 1) % n],
      q = ring[(i + 1) % n]
    const unit = (a: Vec2, b: Vec2): Vec2 => {
      const d = Math.hypot(b[0] - a[0], b[1] - a[1])
      return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]
    }
    const [a, b] = unit(o, p),
      [c, d] = unit(p, q),
      det = a * d - b * c
    if (Math.abs(det) < 0.05) return [p[0] + a * out, p[1] + b * out]
    return [p[0] + (out * (d - b)) / det, p[1] + (out * (a - c)) / det]
  })
}

/** Free wall of brick from P to Q in place, HIGH over the ground, with a coping of bricks on edge. */
export function brickRun(k: Kit, p: Vec2, q: Vec2, high: number, wide: number, c: Coat, cap = edgeBrick) {
  const n = Math.hypot(q[0] - p[0], q[1] - p[1]),
    yaw = Math.atan2(p[1] - q[1], q[0] - p[0]),
    m = Math.max(1, Math.round(n / 1.4))
  k.at((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, yaw, () => {
    for (const turn of [0, Math.PI])
      k.at(0, 0, 0, turn, () => {
        for (let i = 0; i < m; i++) panel(k, -n / 2 + (i * n) / m, -n / 2 + ((i + 1) * n) / m, -0.3, high, wide / 2, c)
        panel2(k, n / 2, wide, high, c)
      })
    for (let i = 0; i < m; i++) k.box(((i + 0.5) / m - 0.5) * n, high + 0.035, 0, n / m, 0.09, wide + 0.05, i % 2 ? cap : dim(cap, 0.94)) // prettier-ignore
  })
}
/** End of a free wall. */
const panel2 = (k: Kit, x: number, wide: number, high: number, c: Coat) =>
  k.at(x, 0, 0, Math.PI / 2, () => panel(k, -wide / 2, wide / 2, -0.3, high, 0, c))
