import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { dim, sheet, type Coat, type Point } from './homeFinish'
import { pave } from './placeParts'
import {
  door,
  lights,
  onEdge,
  room,
  sash,
  sill,
  slope,
  wall,
  type Bands,
  type Leaf,
  type Opening,
  type Sash,
  type Site,
} from './gwydirParts'

// Parts shared by the pubs, the shop, the works and the flats around Ainsworth Street that
// the parts of Gwydir Street and Sturton Street do not have. Everything is drawn in the frame
// of one front: X from left to right as seen from outside, everything behind it has a negative Z.

/** Pieces of roof. A piece whose corners do not lie in one plane is laid in triangles. */
export function roofs(k: Kit, s: Site, pieces: Point[][], paint: Coat, eaves: number) {
  for (const p of pieces) {
    const [a, b, c] = p
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]],
      v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]],
      size = Math.hypot(...n)
    const off = (q: Point) =>
      Math.abs(n[0] * (q[0] - a[0]) + n[1] * (q[1] - a[1]) + n[2] * (q[2] - a[2])) / size
    if (p.every((q) => off(q) < 0.002)) slope(k, s, p, paint, eaves)
    else for (let i = 2; i < p.length; i++) slope(k, s, [a, p[i - 1], p[i]], paint, eaves)
  }
}
/** Sill a few millimetres above the floor of its opening, so that the two never share a plane. */
export const ledge = (k: Kit, o: Opening, tint: string, out = 0.07, high = 0.09, over = 0.09) =>
  sill(k, { ...o, low: o.low + 0.007 }, tint, out, high, over)
/** Door whose step lies just above the floor of its opening. */
export function leaf(
  k: Kit,
  o: Opening,
  { step = '#a9a397', ...look }: Omit<Leaf, 'step'> & { step?: string }
) {
  door(k, o, { ...look, step: false })
  k.box(o.x, o.low - 0.073, 0.02 - o.deep / 2, o.w + 0.12, 0.16, o.deep + 0.22, step)
}
/** Sashes with a painted block over each and a sill, as on the terraces of Stone Street. */
export function sashes(
  k: Kit,
  ops: Opening[],
  { stone, head = 0.24, ...look }: Sash & { stone: string; head?: number }
) {
  for (const o of ops) {
    sash(k, o, look)
    if (head) k.box(o.x, o.top + head / 2, 0.012, o.w + 0.3, head, 0.03, stone)
    ledge(k, o, stone, 0.06, 0.1, 0.08)
  }
}
/** Plastic window: narrow white frames with a dark gap round the lights that open. */
export function plastic(k: Kit, o: Opening, parts = 2, frame = '#eff0ee', out = 0.05) {
  lights(k, o, { frame, parts, glass: room(o.x * 1.7 + o.top) })
  const [l, r, z] = [o.x - o.w / 2, o.x + o.w / 2, -o.deep]
  const inner = (o.w - 0.12) / parts
  // Every light is a sash of its own in the frame.
  for (let i = 0; i < parts; i++) {
    const c = l + 0.06 + (i + 0.5) * inner
    for (const e of [-1, 1])
      sheet(
        k,
        c + e * (inner / 2 - 0.05) - 0.022,
        c + e * (inner / 2 - 0.05) + 0.022,
        o.low + 0.06,
        o.top - 0.06,
        z + 0.022,
        dim(frame, 0.94)
      )
    for (const y of [o.low + 0.08, o.top - 0.08])
      sheet(k, c - inner / 2 + 0.03, c + inner / 2 - 0.03, y - 0.022, y + 0.022, z + 0.023, dim(frame, 0.94))
  }
  k.box((l + r) / 2, o.low - 0.02, (out - o.deep) / 2, o.w + 0.06, 0.04, out + o.deep, frame)
}
/** Glazed doors over the whole width of an opening behind a railing which hangs on the wall. */
export function balconet(k: Kit, o: Opening, parts: number, paint: string) {
  plastic(k, o, parts)
  const [l, r] = [o.x - o.w / 2 - 0.07, o.x + o.w / 2 + 0.07],
    out = 0.13,
    top = o.low + 1.02
  const pale = '#dfe7e4'
  for (const [y, tint, size] of [
    [top, paint, 0.05],
    [o.low + 0.1, paint, 0.04],
  ] as const) {
    k.box(o.x, y, out, r - l, size, 0.045, tint)
    for (const x of [l, r]) k.box(x, y, out / 2, 0.04, size, out, tint)
  }
  const n = Math.round((r - l) / 0.115)
  for (let i = 0; i <= n; i++) k.box(l + (i * (r - l)) / n, o.low + 0.55, out, 0.014, 0.9, 0.014, pale)
}
/** Plain walls round a ring from one corner to another. `top` gives the height of the wall over a point. */
export function walls(
  k: Kit,
  s: Site,
  ring: Vec2[],
  { top, bands, base }: { top: (p: Vec2) => number; bands: Bands; base?: number }
) {
  for (let i = 1; i < ring.length; i++) {
    const [p, q] = [ring[i - 1], ring[i]]
    const w = Math.hypot(q[0] - p[0], q[1] - p[1])
    wall(k, s, p, q, {
      tops: [
        [0, top(p)],
        [w, top(q)],
      ],
      bands,
      base,
    })
  }
}
/** Railing of iron bars with spear heads along a line, on a kerb at the height `from`. */
export function spears(k: Kit, p: Vec2, q: Vec2, from: number, high: number, tint = '#17181a') {
  onEdge(k, p, q, (w) => {
    const n = Math.max(2, Math.round(w / 0.125))
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) * w) / n
      k.box(x, from + high / 2, 0, 0.018, high, 0.018, tint)
      k.cyl(x, from + high + 0.05, 0, 0.002, 0.026, 0.1, tint, 4)
      k.cyl(x, from + high - 0.02, 0, 0.026, 0.012, 0.03, tint, 4)
    }
    for (const y of [from + 0.1, from + high - 0.1]) k.box(w / 2, y, 0, w, 0.03, 0.034, tint)
    for (const x of [0, w]) {
      k.cyl(x, from + high / 2 + 0.03, 0, 0.028, 0.028, high + 0.06, tint, 8)
      k.ball(x, from + high + 0.1, 0, 0.045, 0.06, 0.045, tint)
    }
  })
}
/** Upright slab across X, `thick` metres wide round `x`. The points give the distance before the wall and the height, all convex. */
export function cheek(k: Kit, x: number, thick: number, points: Vec2[], tint: string) {
  const area = points.reduce((sum, [z, y], i) => {
    const [u, v] = points[(i + 1) % points.length]
    return sum + z * v - y * u
  }, 0)
  // Counter-clockwise as seen from the left.
  const ring = area > 0 ? points : points.slice().reverse()
  const [l, r] = [x - thick / 2, x + thick / 2]
  const at = (e: number, [z, y]: Vec2): Point => [e, y, z]
  for (let i = 1; i < ring.length - 1; i++) {
    k.tri(at(l, ring[0]), at(l, ring[i]), at(l, ring[i + 1]), tint)
    k.tri(at(r, ring[0]), at(r, ring[i + 1]), at(r, ring[i]), tint)
  }
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length]
    k.tri(at(l, p), at(r, p), at(r, q), tint)
    k.tri(at(l, p), at(r, q), at(l, q), tint)
  })
}
/** Paving between two lines of points on the map, in small pieces which follow the ground. */
export function floor(k: Kit, left: Vec2[], right: Vec2[], finish: string, wide = 4) {
  const mix = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
  for (let i = 1; i < left.length; i++) {
    const [a, b, c, d] = [left[i - 1], right[i - 1], right[i], left[i]]
    const span = Math.max(Math.hypot(a[0] - b[0], a[1] - b[1]), Math.hypot(c[0] - d[0], c[1] - d[1])),
      long = Math.max(Math.hypot(a[0] - d[0], a[1] - d[1]), Math.hypot(b[0] - c[0], b[1] - c[1]))
    const [n, m] = [Math.ceil(span / wide), Math.ceil(long / wide)]
    const at = (u: number, v: number) => mix(mix(a, b, u), mix(d, c, u), v)
    for (let p = 0; p < n; p++)
      for (let q = 0; q < m; q++)
        pave(k, [at(p / n, q / m), at((p + 1) / n, q / m), at((p + 1) / n, (q + 1) / m), at(p / n, (q + 1) / m)], 0.012, finish) // prettier-ignore
  }
}
