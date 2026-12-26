import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { archBricks, side, type Item } from './catharineParts'
import { lights, onEdge, room, sill, type Bands, type Opening, type Site } from './gwydirParts'
import { coat, dim, face, sheet, type Coat, type Point } from './homeFinish'

// Steel windows, saw-tooth and sheet roofs, flat roofs and fences for Mackay's works, the flats
// and the halls beside them. Points are u along a front from its left end and v into the plot.
export const P = ([u, v]: Vec2): Vec2 => [u, -v]
export const up = ([u, v]: Vec2, y: number): Point => [u, y, -v]
/** A darker shade of a finish, such as metal:#b7bbba. */
const shade = (tint: string, by: number) => {
  const cut = tint.indexOf('#')
  return tint.slice(0, cut) + dim(tint.slice(cut), by)
}
export const one = (paint: Coat): Bands => [[99, paint]]

/** Window or door by its middle. */
export const item = (
  mid: number,
  w: number,
  low: number | undefined,
  top: number,
  paint: Item['paint'],
  more: Partial<Item> = {}
): Item => ({ from: mid - w / 2, to: mid + w / 2, low, top, deep: 0.1, paint, ...more })

/** Many small panes in thin steel bars. */
export function steel(
  k: Kit,
  { x, w, low, top, deep }: Opening,
  { cols = 3, rows = 4, tint = '#2b2d2f', glass }: { cols?: number; rows?: number; tint?: string; glass?: string } = {}
) {
  const z = -deep,
    h = top - low,
    y = low + h / 2,
    f = 0.05
  sheet(k, x - w / 2 + 0.01, x + w / 2 - 0.01, low + 0.01, top - 0.01, z + 0.004, glass ?? room(x * 1.3 + low))
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - f / 2), y, z + 0.03, f, h, 0.06, tint)
    k.box(x, y + s * (h / 2 - f / 2), z + 0.03, w - 2 * f, f, 0.058, tint)
  }
  for (let i = 1; i < cols; i++) k.box(x - w / 2 + (i * w) / cols, y, z + 0.022, 0.026, h - 2 * f, 0.036, tint)
  for (let i = 1; i < rows; i++) k.box(x, low + (i * h) / rows, z + 0.02, w - 2 * f, 0.026, 0.034, tint)
}
/** Large lights side by side in a grey metal frame. */
export const metalWindow =
  (parts: number, frame: string, transom?: number): Item['paint'] =>
  (k, o) => {
    lights(k, o, { frame, parts, transom, glass: room(o.x * 1.7 + o.low * 3) })
    k.box(o.x, o.low - 0.02, 0.02 - o.deep / 2, o.w + 0.02, 0.045, o.deep + 0.07, frame)
  }
/** Pair of flush doors with their frame, down to the ground. */
export const flushDoors =
  (leaves: number, paint: string, frame = dim(paint, 0.8)): Item['paint'] =>
  (k, { x, w, low, top, deep }) => {
    const z = -deep,
      f = 0.07,
      y = (low + top) / 2
    k.box(x, y, z + 0.02, w - 0.01, top - low, 0.04, paint)
    for (const s of [-1, 1]) k.box(x + s * (w / 2 - f / 2), y, z + 0.045, f, top - low, 0.05, frame)
    k.box(x, top - f / 2, z + 0.045, w - 2 * f, f, 0.05, frame)
    for (let i = 1; i < leaves; i++)
      k.box(x - w / 2 + (i * w) / leaves, y - f / 2, z + 0.043, 0.022, top - low - f, 0.01, dim(paint, 0.5))
    for (let i = 0; i < leaves; i++)
      k.box(x - w / 2 + ((i + (i % 2 ? 0.16 : 0.84)) * w) / leaves, low + 1.05, z + 0.055, 0.05, 0.16, 0.03, '#b7babb')
  }
/** Upright ribbed sheet over a stretch of wall. */
export function ribs(k: Kit, l: number, r: number, low: number, top: number, z: number, tint: string, step = 0.22) {
  sheet(k, l, r, low, top, z, tint)
  const n = Math.max(1, Math.round((r - l) / step))
  for (let i = 0; i <= n; i++)
    k.box(l + 0.02 + ((r - l - 0.04) * i) / n, (low + top) / 2, z + 0.012, 0.05, top - low, 0.024, dim(tint, 0.86))
}
/** Roller shutter in an opening. */
export const shutter =
  (tint: string): Item['paint'] =>
  (k, { x, w, low, top, deep }) => {
    sheet(k, x - w / 2, x + w / 2, low, top, -deep + 0.01, tint)
    const n = Math.round((top - low) / 0.16)
    for (let i = 1; i < n; i++)
      k.box(x, low + ((top - low) * i) / n, -deep + 0.016, w - 0.02, 0.03, 0.014, dim(tint, 0.76))
    for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.05), (low + top) / 2, -deep + 0.03, 0.1, top - low, 0.06, dim(tint, 0.65))
    k.box(x, top - 0.14, -deep + 0.09, w, 0.28, 0.17, dim(tint, 0.9))
  }

/** Level roof over any convex ring. */
export function flatRoof(k: Kit, ring: Vec2[], y: number, tint = '#74777a') {
  const top = ring.map((p) => up(p, y))
  for (let i = 2; i < top.length; i++) k.tri(top[0], top[i - 1], top[i], tint)
}
/** Capping along the top of a wall from P to Q. */
export function cap(k: Kit, p: Vec2, q: Vec2, y: number, tint: string, { high = 0.12, deep = 0.3, out = 0.05 } = {}) {
  onEdge(k, P(p), P(q), (w) => k.box(w / 2, y + high / 2, out - deep / 2, w + 2 * out, high, deep, tint))
}
/** Sheet from A-B at the eaves to D-C at the top, with raised seams `step` apart that run up the slope. */
export function metalSlope(k: Kit, a: Point, b: Point, c: Point, d: Point, tint: string, step = 0.9, rib = 0.035) {
  k.tri(a, b, c, tint)
  k.tri(a, c, d, tint)
  const long = Math.hypot(b[0] - a[0], b[2] - a[2]),
    n = Math.max(1, Math.round(long / step))
  const mix = (p: Point, q: Point, t: number) => p.map((v, i) => v + (q[i] - v) * t) as Point
  for (let i = 0; i <= n; i++) {
    const t = Math.min(0.998, Math.max(0.002, i / n)),
      [p, q] = [mix(a, b, t), mix(d, c, t)]
    k.rod(p[0], p[1] + 0.012, p[2], q[0], q[1] + 0.012, q[2], rib, shade(tint, 0.86), 4)
  }
}

/** Flat or low arch of red bricks over an opening. */
export const redArch = (rise: number, brick: Coat, high = 0.3) => (k: Kit, o: Opening) =>
  archBricks(k, o, rise, brick, high, '#c9a48e')
export { sill }

/** Four walls round a rectangle, each with its own openings. Edges in order: front, right, back, left. */
export function box(
  k: Kit,
  s: Site,
  [l, r]: Vec2,
  [f, b]: Vec2,
  paint: Coat,
  top: number,
  items: (Item[] | false)[] = []
) {
  const c: Vec2[] = [
    [l, f],
    [r, f],
    [r, b],
    [l, b],
  ]
  c.forEach((p, i) => {
    if (items[i] === false) return
    side(k, s, P(p), P(c[(i + 1) % 4]), { tops: top, bands: one(paint), items: items[i] || [], phase: i * 0.37 })
  })
}

/** Upright face through any points in the plane of a wall. */
export const plate = (k: Kit, line: Vec2[], z: number, paint: Coat) =>
  face(
    k,
    line.map(([x, y]): Point => [x, y, z]),
    paint,
    line
  )

/** The peaks of a wall over the level `from`, one flat piece each. A wall by itself takes only one peak. */
export function peaks(k: Kit, line: Vec2[], from: number, paint: Coat, phase = 0) {
  for (let i = 1; i < line.length - 1; i++)
    if (line[i][1] > from + 0.01) {
      const ring = [line[i - 1], line[i + 1], line[i]]
      face(
        k,
        ring.map(([x, y]): Point => [x, y, 0]),
        paint,
        ring.map(([x, y]): Vec2 => [x + phase, y])
      )
    }
}

/** Steel mesh between posts on uneven ground. */
export function meshFence(k: Kit, line: Vec2[], high: number, tint: string, wire = '#8a9196') {
  for (let j = 1; j < line.length; j++) {
    const [a, b] = [line[j - 1], line[j]],
      long = Math.hypot(b[0] - a[0], b[1] - a[1]),
      n = Math.max(1, Math.round(long / 2.6)),
      yaw = Math.atan2(a[1] - b[1], b[0] - a[0])
    for (let i = 0; i <= n; i++) {
      const [x, z] = [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]
      terrain(k, () => k.box(x, high / 2, z, 0.08, high + 0.1, 0.08, tint, 0, yaw))
      if (i === n) continue
      const [u, v] = [x + (b[0] - a[0]) / n / 2, z + (b[1] - a[1]) / n / 2],
        w = long / n
      terrain(k, () =>
        k.at(u, 0, v, yaw, () => {
          for (const y of [0.12, high - 0.04]) k.box(0, y, 0, w, 0.05, 0.05, tint)
          for (let m = 1; m < 11; m++) k.box(0, 0.12 + ((high - 0.16) * m) / 11, 0, w, 0.007, 0.007, wire)
        })
      )
      terrain(k, () =>
        k.at(u, 0, v, yaw, () => {
          const c = Math.round(w / 0.2)
          for (let m = 1; m < c; m++) k.box(-w / 2 + (w * m) / c, high / 2 + 0.04, 0, 0.007, high - 0.16, 0.007, wire)
        })
      )
    }
  }
}
/** Tubular gate leaf with a diagonal brace. */
export function gateLeaf(k: Kit, [a, b]: Vec2[], high: number, tint: string) {
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]),
    yaw = Math.atan2(a[1] - b[1], b[0] - a[0])
  terrain(k, () =>
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yaw, () => {
      for (const y of [0.18, high * 0.55, high]) k.box(0, y, 0, long, 0.06, 0.05, tint)
      for (let i = 0; i <= 4; i++) k.box(-long / 2 + (long * i) / 4, (high + 0.18) / 2, 0, 0.05, high - 0.18, 0.05, tint)
      k.box(0, high * 0.36, 0, Math.hypot(long, high * 0.37), 0.04, 0.03, tint, 0, 0, Math.atan2(high * 0.37, long))
    })
  )
}

export const white = coat('painted:#e8e7e1')
