import type { Vec2 } from '../../geo'
import { rng } from '../../art/pixel'
import type { Kit } from '../kit'

// Large lapped tiles, metal-framed windows and corner windows of the flats at 31 Newnham Road.
export const metal = 'metal:#a9a6a2',
  pale = 'enamel:#b5aea8',
  dark = 'enamel:#3b3d3f',
  pane = 'glass:#3a4753',
  blind = '#c9cbc8'

type Point = [number, number, number]
/** Lowest course over the foundation, and the height of one course. */
export const low = 2.95,
  course = 0.265
export const row = (n: number) => low + n * course

/** Keep the part of a convex shape on the left of the line from a to b. */
function cut(shape: Vec2[], a: Vec2, b: Vec2): Vec2[] {
  const side = ([x, y]: Vec2) => (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0])
  return shape.flatMap((p, i) => {
    const q = shape[(i + 1) % shape.length],
      [s, t] = [side(p), side(q)]
    const out: Vec2[] = s >= 0 ? [p] : []
    if (s > 0 !== t > 0 && Math.abs(s - t) > 1e-9)
      out.push([p[0] + ((q[0] - p[0]) * s) / (s - t), p[1] + ((q[1] - p[1]) * s) / (s - t)])
    return out
  })
}

export type Hole = [left: number, right: number, from: number, to: number]
/**
 * Tiles on a wall or slope of the current frame. The plane starts at height `y` and distance
 * `z`, and leans back by `pitch` from the horizontal. The shape runs anticlockwise in metres along
 * it and up it. Holes give their courses.
 */
export function tiled(
  k: Kit,
  { y = low, z = 0, pitch = Math.PI / 2 }: { y?: number; z?: number; pitch?: number },
  shape: Vec2[],
  tints: string[],
  seed: number,
  holes: Hole[] = []
) {
  const rand = rng(seed * 811 + 3),
    [c, s] = [Math.cos(pitch), Math.sin(pitch)],
    lift = 0.034,
    long = 0.92
  const at = ([u, t]: Vec2, out: number): Point => [u, y + t * s + out * c, z - t * c + out * s]
  const top = Math.max(...shape.map((p) => p[1])),
    left = Math.min(...shape.map((p) => p[0])),
    right = Math.max(...shape.map((p) => p[0]))
  const inside = (ring: Vec2[]) =>
    shape.reduce((r, p, i) => (r.length ? cut(r, p, shape[(i + 1) % shape.length]) : r), ring)
  for (let j = 0; j * course < top - 0.005; j++) {
    const foot = j * course,
      head = foot + course
    const spans: Vec2[] = []
    let from = left
    for (const [l, r] of holes.filter((h) => h[2] <= j && h[3] > j).sort((a, b) => a[0] - b[0])) {
      if (l > from) spans.push([from, l])
      from = Math.max(from, r)
    }
    if (right > from) spans.push([from, right])
    for (const [a, b] of spans) {
      const start = left - (j % 2) * long * 0.5 - rand(0.12)
      for (let i = Math.max(0, Math.floor((a - start) / long)); start + i * long < b; i++) {
        const l = Math.max(a, start + i * long),
          r = Math.min(b, start + (i + 1) * long)
        if (r - l < 0.004) continue
        const ring = inside([
          [l, foot],
          [r, foot],
          [r, head],
          [l, head],
        ])
        if (ring.length < 3) continue
        const tint = tints[Math.floor(rand(tints.length))],
          glow = 0.92 + rand(0.16)
        const p = ring.map((q) => at(q, 0.004 + lift * (1 - (q[1] - foot) / course)))
        const light = (q: Vec2) => glow * (1 - 0.2 * ((q[1] - foot) / course) ** 2)
        for (let n = 2; n < ring.length; n++) {
          if (Math.abs(area(ring[0], ring[n - 1], ring[n])) < 1e-6) continue
          k.tri(
            p[0],
            p[n - 1],
            p[n],
            tint,
            [ring[0], ring[n - 1], ring[n]],
            [light(ring[0]), light(ring[n - 1]), light(ring[n])]
          )
        }
      }
      // The dark underside of the lap.
      const line = inside([
        [a, foot],
        [b, foot],
        [b, foot + 0.002],
        [a, foot + 0.002],
      ])
      if (line.length < 3) continue
      const [l, r] = [Math.min(...line.map((q) => q[0])), Math.max(...line.map((q) => q[0]))]
      if (r - l < 0.01) continue
      const lip = [at([l, foot], -0.004), at([r, foot], -0.004), at([r, foot], 0.004 + lift), at([l, foot], 0.004 + lift)] // prettier-ignore
      k.tri(lip[0], lip[1], lip[2], '#4a403b')
      k.tri(lip[0], lip[2], lip[3], '#4a403b')
    }
  }
}
const area = (a: Vec2, b: Vec2, c: Vec2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])

/** Any flat convex face with its corners anticlockwise from outside. */
export function sheet(k: Kit, ring: Point[], tint: string) {
  for (let i = 2; i < ring.length; i++) k.tri(ring[0], ring[i - 1], ring[i], tint)
}

/** Slats of a blind behind clear glass. */
function slats(k: Kit, x: number, y: number, z: number, w: number, h: number) {
  k.box(x, y, z - 0.06, w, h, 0.02, '#9da09e')
  const n = Math.round(h / 0.052)
  for (let i = 0; i < n; i++) k.box(x, y + ((i + 0.5) / n - 0.5) * h, z, w - 0.02, 0.036, 0.022, blind, -0.4)
}

/** Window in a metal box that stands out from the tiles. `deep` sets the glass back. */
export function boxWindow(k: Kit, [l, r, a, b]: Hole, { deep = 0.1, blinds = false, split = false } = {}) {
  const x = (l + r) / 2,
    w = r - l,
    [y0, y1] = [row(a), row(b)],
    y = (y0 + y1) / 2,
    h = y1 - y0,
    t = 0.065,
    out = 0.1,
    back = deep + 0.12,
    z = (out - back) / 2,
    d = out + back
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - t / 2 + 0.01), y, z, t, h + 0.02, d, pale)
    k.box(x, y + s * (h / 2 - t / 2 + 0.01), z - 0.001, w - 2 * t + 0.02, t, d - 0.002, pale)
  }
  const [iw, ih] = [w - 2 * t, h - 2 * t]
  for (const s of [-1, 1]) {
    k.box(x + s * (iw / 2 - 0.02), y, -deep, 0.05, ih, 0.06, dark)
    k.box(x, y + s * (ih / 2 - 0.02), -deep, iw - 0.05, 0.05, 0.058, dark)
  }
  if (split) k.box(x + iw * 0.16, y, -deep, 0.05, ih, 0.058, dark)
  if (blinds) {
    slats(k, x, y, -deep - 0.045, iw, ih)
    k.box(x, y, -deep, iw, ih, 0.008, 'plateGlass:#a1b7be')
  } else k.box(x, y, -deep - 0.006, iw, ih, 0.012, pane)
}

/**
 * Window round the right (side 1) or left (side -1) end of a wall w metres long. It takes `along`
 * metres of this wall and `deep` metres of the next one.
 */
export function cornerWindow(
  k: Kit,
  w: number,
  side: -1 | 1,
  [a, b]: [number, number],
  along: number,
  deep: number,
  { blinds = false } = {}
) {
  const [y0, y1] = [row(a), row(b)],
    y = (y0 + y1) / 2,
    h = y1 - y0,
    end = (side * w) / 2,
    out = 0.11,
    t = 0.075
  // Slabs over and under the glass, the lower one deeper like a flared sill.
  for (const [level, high] of [
    [y0 + 0.07, 0.16],
    [y1 - t / 2 + 0.01, t],
  ])
    k.box(end - side * (along / 2 - out / 2), level, out / 2 - deep / 2, along + out, high, deep + out, pale)
  const [g0, g1] = [y0 + 0.15, y1 - t + 0.01],
    gy = (g0 + g1) / 2,
    gh = g1 - g0
  k.box(end - side * (along - t / 2), y, out / 2 - 0.09, t, h - 0.01, out + 0.18, pale)
  k.box(end + side * (out / 2 - 0.09), y, -deep + t / 2, out + 0.18, h - 0.01, t, pale)
  k.box(end - side * 0.035, gy, -0.035, 0.07, gh, 0.07, metal)
  const glass = blinds ? 'plateGlass:#a1b7be' : pane,
    [gw, gd] = [along - t - 0.07, deep - t - 0.07]
  k.box(end - side * (0.07 + gw / 2), gy, -0.04, gw, gh, 0.012, glass)
  k.box(end - side * 0.04, gy, -0.07 - gd / 2, 0.012, gh, gd, glass)
  if (blinds) {
    slats(k, end - side * (0.12 + gw / 2), gy, -0.13, gw, gh)
    k.box(end - side * 0.2, gy, -0.07 - gd / 2, 0.02, gh, gd, '#8a8d8b')
  }
  // Slim bars at the edges of the panes.
  for (const e of [g0 + 0.02, g1 - 0.02]) {
    k.box(end - side * (0.07 + gw / 2), e, -0.035, gw, 0.04, 0.05, dark)
    k.box(end - side * 0.035, e, -0.07 - gd / 2, 0.05, 0.04, gd, dark)
  }
}

/** Upright window that breaks through the eaves with a flat metal roof. The slope has the given pitch. */
export function eavesWindow(
  k: Kit,
  [l, r, a]: [number, number, number],
  eave: number,
  head: number,
  pitch: number
) {
  const x = (l + r) / 2,
    w = r - l,
    y0 = row(a),
    h = head - y0,
    deep = (head - eave) / Math.tan(pitch) + 0.1,
    t = 0.07
  for (const s of [-1, 1]) {
    // Below the eaves the box ends behind the tiles.
    k.box(x + s * (w / 2 - t / 2 + 0.01), y0 + h / 2, -0.02, t, h, 0.24, pale)
    k.box(
      x + s * (w / 2 - t / 2 + 0.01),
      (eave - 0.3 + head) / 2,
      -0.14 - deep / 2,
      t,
      head - eave + 0.3,
      deep,
      metal
    )
  }
  k.box(x, head - 0.03, -deep / 2 + 0.05, w + 0.1, 0.08, deep + 0.14, metal)
  k.box(x, y0 + t / 2, -0.021, w - 2 * t + 0.02, t, 0.238, pale)
  k.box(x, y0 + h / 2, -0.09, w - 2 * t + 0.02, h - t, 0.012, pane)
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - t - 0.015), y0 + h / 2, -0.075, 0.05, h - 2 * t, 0.05, dark)
  k.box(x, head - 0.1, -0.075, w - 2 * t, 0.05, 0.05, dark)
}
