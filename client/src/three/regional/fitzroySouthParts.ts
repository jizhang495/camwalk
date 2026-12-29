import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { terrain } from '../kit'
import { panes, rect, side, sides, type Plot } from './fitzroyParts'
import { coat } from './homeFinish'
import { pitch, plate, type Point } from './magdaleneRiver'
import { strip } from './wallFrame'

// Construction shared by the south side of Fitzroy Street, the corner of
// Burleigh Street and Paradise Court. Points of a plan are [metres along the
// front, metres behind it], in the frame of `plot` in fitzroyParts.ts. Walls
// and eaves run from left to right as seen from outside.
// Colours are read from Geograph photographs of 2008 to 2024.
export const brick = 'gault:#bf9868',
  tile = 'slate:#a39a92',
  band = 'portland:#dccfb4',
  bronze = 'enamel:#3a302b',
  white = 'enamel:#e9ebea',
  lead = 'metal:#8b9196',
  deck = 'matte:#8b8c8a',
  soffit = 'matte:#b5a999',
  clear = 'glass:#566a73'

type Line = [s: number, d: number, c: number]
export type Eave = {
  a: Vec2
  b: Vec2
  /** Height of the roof above this wall line. Without one the line only ends the roof, as a gable does. */
  h?: number
  slope?: number
  /** How far the roof reaches past the line. */
  out?: number
  /** No boards along this edge, because it lies inside another roof. */
  bare?: boolean
}
const value = ([s, d, c]: Line, p: Vec2) => s * p[0] + d * p[1] + c
const inward = ({ a, b }: Eave): Line => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [u, v] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
  return [-v, u, v * a[0] - u * a[1]]
}
/** The part of a convex ring where a line is not negative. */
function clip(ring: Vec2[], line: Line): Vec2[] {
  return ring.flatMap((p, i) => {
    const q = ring[(i + 1) % ring.length],
      [f, g] = [value(line, p), value(line, q)],
      t = f / (f - g)
    const cross: Vec2[] = f >= 0 !== g >= 0 ? [[p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]] : []
    return f >= 0 ? [p, ...cross] : cross
  })
}
const gable = 0.1

/** Every eave carries one slope. The lowest slope at a place is the roof, so hips and valleys close by themselves. */
export class Roof {
  private lines: Line[]
  private planes: (Line | undefined)[]
  constructor(
    readonly eaves: Eave[],
    readonly tint = tile
  ) {
    this.lines = eaves.map(inward)
    this.planes = eaves.map(({ h, slope = 0.6 }, i) => {
      if (h === undefined) return
      const [s, d, c] = this.lines[i]
      return [slope * s, slope * d, slope * c + h]
    })
  }
  /** Height over a point of the plan, or undefined outside the roof. */
  height(p: Vec2) {
    if (this.lines.some((l, i) => value(l, p) < -(this.eaves[i].out ?? (this.planes[i] ? 0.4 : gable)) - 1e-6)) return
    return Math.min(...this.planes.map((f) => (f ? value(f, p) : Infinity)))
  }
  paint(k: Kit, boards = bronze, under = soffit, thick = 0.16) {
    const out = (i: number) => this.eaves[i].out ?? (this.planes[i] ? 0.4 : gable)
    let whole: Vec2[] = [
      [-90, -90],
      [90, -90],
      [90, 90],
      [-90, 90],
    ]
    this.lines.forEach(([s, d, c], i) => (whole = clip(whole, [s, d, c + out(i)])))
    this.planes.forEach((plane, i) => {
      if (!plane) return
      let ring = whole
      this.planes.forEach((other, j) => {
        if (other && i !== j)
          ring = clip(ring, [other[0] - plane[0], other[1] - plane[1], other[2] - plane[2]])
      })
      ring = ring.filter((p, n) => {
        const q = ring[(n + 1) % ring.length]
        return Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.004
      })
      if (ring.length < 3) return
      const at = (p: Vec2, drop = 0): Point => [p[0], value(plane, p) - drop, -p[1]]
      pitch(k, ring.map((p) => at(p)), this.tint)
      // Boarded underside outside the wall, then a board or gutter along each free edge.
      const [s, d, c] = this.lines[i]
      if (out(i) > 0.15 && !this.eaves[i].bare) {
        const flap = clip(ring, [-s, -d, -c])
        if (flap.length > 2) facing(k, flap.map((p) => at(p, thick)), under, -1)
      }
      ring.forEach((p, n) => {
        const q = ring[(n + 1) % ring.length]
        if (Math.hypot(p[0] - q[0], p[1] - q[1]) < 0.06) return
        const edge = this.lines.findIndex(
          (l, j) => !this.eaves[j].bare && Math.abs(value(l, p) + out(j)) < 0.01 && Math.abs(value(l, q) + out(j)) < 0.01
        )
        if (edge < 0) return
        strip(k, at(p, thick / 2 - 0.015), at(q, thick / 2 - 0.015), thick + 0.03, 0.05, boards, 0)
        if (edge === i) strip(k, at(p, 0.04), at(q, 0.04), 0.11, 0.12, 'metal:#33302e', 0.06)
      })
    })
  }
}

/** A flat, leaning or level face, seen from above (1) or from below (-1). */
export function facing(k: Kit, ring: Point[], tint: string, up: 1 | -1) {
  for (let i = 2; i < ring.length; i++) {
    const [a, b, c] = [ring[0], ring[i - 1], ring[i]]
    const n = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])
    if (Math.abs(n) < 1e-7) continue
    if (n > 0 === up > 0) k.tri(a, b, c, tint)
    else k.tri(a, c, b, tint)
  }
}
/** Level ceiling or shelf over a convex part of the plan. */
export const level = (k: Kit, ring: Vec2[], y: number, tint: string, up: 1 | -1 = -1) =>
  facing(k, ring.map(([s, d]): Point => [s, y, -d]), tint, up)

const within = ([s, d]: Vec2, ring: Vec2[]) => {
  let result = false
  ring.forEach(([a, b], i) => {
    const [p, q] = ring[(i + 1) % ring.length]
    if (b > d !== q > d && s < ((p - a) * (d - b)) / (q - b) + a) result = !result
  })
  return result
}
export type Deck = { ring: Vec2[]; h: number }
/** Highest roof over a point of the plan. */
export const cover = (roofs: Roof[], decks: Deck[] = []) => (p: Vec2) =>
  Math.max(
    ...roofs.map((r) => r.height(p) ?? -Infinity),
    ...decks.map((q) => (within(p, q.ring) ? q.h : -Infinity))
  )

export type Hole = {
  l: number
  b: number
  r: number
  t: number
  /** Outline of an opening that is not a rectangle. */
  ring?: Vec2[]
  paint?: (k: Kit, h: Hole) => void
}
/**
 * Flat face of brickwork with its openings cut out. Brick is given as
 * `gault:` with the colour of a photograph, as in the street files. The colour
 * of the scan is divided out, so a pale brick needs a factor above one.
 */
export function masonry(k: Kit, outline: Vec2[], holes: Vec2[][], finish: string, z = 0) {
  if (!finish.startsWith('gault:')) return plate(k, outline, holes, finish, z)
  const { tint, gain } = coat(finish),
    flat = [outline, ...holes].flat(),
    [contour, ...voids] = [outline, ...holes].map((ring) => ring.map((p) => new Vector2(...p)))
  for (const [i, j, l] of ShapeUtils.triangulateShape(contour, voids)) {
    const [p, q, r] = [flat[i], flat[j], flat[l]],
      left = (q[0] - p[0]) * (r[1] - p[1]) > (r[0] - p[0]) * (q[1] - p[1]),
      [a, b, c] = left ? [p, q, r] : [p, r, q]
    k.tri([...a, z], [...b, z], [...c, z], tint, [a, b, c], [gain, gain, gain])
  }
}
/** Tint of a small block, which takes no factor. */
const small = (finish: string) => (finish.startsWith('gault:') ? coat(finish).tint : finish)
/** Upright piece of a wall from BACK to FRONT: its face and its two sides. */
export function pier(k: Kit, l: number, r: number, b: number, t: number, front: number, back: number, finish: string) {
  masonry(k, rect(l, b, r, t), [], finish, front)
  side(k, [l, -back], [l, -front], (w) => masonry(k, rect(0, b, w, t), [], finish))
  side(k, [r, -front], [r, -back], (w) => masonry(k, rect(0, b, w, t), [], finish))
}

/** Wall from A to B up to the roof, with its openings cut out. */
export function wall(
  k: Kit,
  a: Vec2,
  b: Vec2,
  base: number,
  top: number | ((p: Vec2) => number),
  tint: string,
  holes: Hole[] = [],
  coping?: string
) {
  side(k, a, b, (w) => {
    const [u, v] = [(b[0] - a[0]) / w, (b[1] - a[1]) / w],
      n = Math.max(2, Math.ceil(w / 0.15))
    const line: Vec2[] = []
    if (typeof top === 'number') line.push([0, top], [w, top])
    else
      for (let i = 0; i <= n; i++) {
        const s = (w * i) / n,
          t = Math.min(w - 0.02, Math.max(0.02, s)),
          h = top([a[0] + u * t - v * 0.03, a[1] + v * t + u * 0.03])
        const y = Number.isFinite(h) ? h - 0.02 : (line[line.length - 1]?.[1] ?? base + 3)
        // Keep only the points where the line bends.
        const [p, q] = [line[line.length - 2], line[line.length - 1]]
        if (p && Math.abs(q[1] - p[1] - ((y - p[1]) * (q[0] - p[0])) / (s - p[0])) < 0.012) line.pop()
        line.push([s, y])
      }
    masonry(
      k,
      [[0, base], [w, base], ...line.slice().reverse()],
      holes.map((h) => h.ring ?? rect(h.l, h.b, h.r, h.t)),
      tint
    )
    if (coping)
      for (let i = 1; i < line.length; i++)
        if (line[i][0] - line[i - 1][0] > 0.05)
          strip(k, [...line[i - 1], -0.1], [...line[i], -0.1], 0.1, 0.34, coping)
    for (const h of holes) (h.paint ?? light())(k, h)
  })
}

/** The four sides of an opening. */
export function reveal(k: Kit, { l, b, r, t }: Hole, deep: number, tint: string, sill = band) {
  const z = -deep / 2 - 0.004
  tint = small(tint)
  for (const s of sides) k.box(s < 0 ? l + 0.01 : r - 0.01, (b + t) / 2, z, 0.02, t - b, deep, tint)
  k.box((l + r) / 2, t - 0.01, z, r - l, 0.02, deep, tint)
  k.box((l + r) / 2, b + 0.015, z + 0.04, r - l + 0.02, 0.05, deep + 0.09, sill)
}
type Frame = {
  cols?: number
  rows?: number
  paint?: string
  deep?: number
  jamb?: string
  sill?: string
  glass?: string
  stile?: number
  bar?: number
}
/** Window set back in its opening. */
export const light =
  ({ cols = 1, rows = 1, paint = bronze, deep = 0.1, jamb = brick, sill = paint, glass = clear, stile = 0.06, bar = 0.05 }: Frame = {}) =>
  (k: Kit, h: Hole) => {
    reveal(k, h, deep, jamb, sill)
    panes(k, (h.l + h.r) / 2, (h.b + h.t) / 2, -deep + 0.005, h.r - h.l - 0.03, h.t - h.b - 0.03, cols, rows, paint, {
      stile,
      bar,
      glass,
    })
  }

/** Glazed face from A to B: bars at the given fractions of its width and at the given heights. */
export function glazing(
  k: Kit,
  w: number,
  ys: number[],
  cols: number,
  paint: string,
  { z = 0, glass = clear, bar = 0.07, back = '' } = {}
) {
  const [low, high] = [ys[0], ys[ys.length - 1]],
    mid = (low + high) / 2
  k.box(w / 2, mid, z - 0.03, w - 0.02, high - low, 0.03, glass)
  if (back) k.box(w / 2, mid, z - 0.07, w - 0.04, high - low, 0.03, back)
  for (let i = 0; i <= cols; i++)
    k.box(Math.min(w - bar / 2, Math.max(bar / 2, (w * i) / cols)), mid, z, bar, high - low, 0.08, paint)
  for (const y of ys)
    k.box(w / 2, Math.min(high - bar / 2, Math.max(low + bar / 2, y)), z - 0.004, w - 0.01, bar, 0.075, paint)
}

/** A line of the plan moved outwards, to the right of its direction. */
export function outside(path: Vec2[], out: number): Vec2[] {
  const n = path.slice(1).map((b, i): Vec2 => {
    const a = path[i],
      l = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [(b[1] - a[1]) / l, (a[0] - b[0]) / l]
  })
  return path.map((p, i) => {
    const [m, q] = [n[Math.max(0, i - 1)], n[Math.min(n.length - 1, i)]],
      f = out / (1 + m[0] * q[0] + m[1] * q[1])
    return [p[0] + (m[0] + q[0]) * f, p[1] + (m[1] + q[1]) * f]
  })
}

/**
 * Glazed box on an upper floor over the wall line PATH. Columns are given for
 * each side of the path, YS from the sill to the head.
 */
export function oriel(
  k: Kit,
  path: Vec2[],
  out: number,
  ys: number[],
  cols: number[],
  paint: string,
  o: { glass?: string; tray?: string; trayHigh?: number; cap?: string; bar?: number; lip?: number } = {}
) {
  const { glass = clear, tray = lead, trayHigh = 0.22, cap = tray, bar = 0.07, lip = 0.06 } = o
  const front = outside(path, out),
    foot = outside(path, -0.03),
    around = [foot[0], ...front, foot[foot.length - 1]]
  for (let i = 1; i < around.length; i++) {
    const end = i === 1 || i === around.length - 1
    side(k, around[i - 1], around[i], (w) => glazing(k, w, ys, end ? 1 : cols[i - 2], paint, { glass, bar }))
  }
  const [low, high] = [ys[0], ys[ys.length - 1]],
    edge = [path[0], ...outside(path, out + lip), path[path.length - 1]]
  // A tray below and a cap above, a little wider than the glass.
  for (const [a, b, tint] of [
    [low - trayHigh, low + 0.02, tray],
    [high - 0.02, high + 0.1, cap],
  ] as const) {
    for (let i = 1; i < edge.length; i++) side(k, edge[i - 1], edge[i], (w) => plate(k, rect(0, a, w, b), [], tint))
    fan(k, edge, a, tint, -1)
    fan(k, edge, b, tint, 1)
  }
  // Backs of the panes, so that nothing shows through to the brickwork.
  for (let i = 2; i < around.length - 1; i++)
    side(k, outside(path, out - 0.12)[i - 2], outside(path, out - 0.12)[i - 1], (w) =>
      plate(k, rect(0, low, w, high), [], 'matte:#3d4547')
    )
}
/** Level face between a wall line and the edge before it. The strips stay convex at any corner. */
function fan(k: Kit, edge: Vec2[], y: number, tint: string, up: 1 | -1) {
  const inner = edge.slice(1, -1)
  if (inner.length === 2) return level(k, edge, y, tint, up)
  // At a corner every strip reaches back to the first inner corner of the path.
  const [a, b] = [edge[0], edge[edge.length - 1]]
  const mid: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  for (let i = 1; i < edge.length; i++) level(k, [mid, edge[i - 1], edge[i]], y, tint, up)
}

/** Box plinth, brick piers and the beam of a shop front. The windows stand between the piers. */
export function piers(k: Kit, spans: Vec2[], base: number, head: number, tint: string, deep = 0.5) {
  for (const [l, r] of spans) pier(k, l, r, base, head, 0, -deep, tint)
}

/** Paving inside the outline, below an open corner. */
export function floor(k: Kit, ring: Vec2[], tint = 'flags:#cbc5b9') {
  if (k.scope === 'district')
    terrain(k, () =>
      k.convexGround(
        ring.map(([s, d]): Vec2 => [s, -d]),
        -0.012,
        tint
      )
    )
}

/** Paving between a shop wall and the mapped way beside it, just under the surface of the way. */
export function apron(k: Kit, tint: string, ...rings: Vec2[][]) {
  if (k.scope === 'building') return
  terrain(k, () => {
    for (const ring of rings) {
      const area = ring.reduce((s, [x, z], i) => {
        const [u, v] = ring[(i + 1) % ring.length]
        return s + x * v - z * u
      }, 0)
      k.convexGround(area > 0 ? ring.slice().reverse() : ring, -0.034, tint)
    }
  })
}

/** Open corner under the first floor: glazed splay with a double door, its ceiling and its paving. */
export function splay(
  k: Kit,
  p: Plot,
  [a, tip, b]: [Vec2, Vec2, Vec2],
  head: number,
  o: { trim: string; board: string; lights?: [number, number]; ceiling?: string; doorHead?: number; clearDoor?: boolean }
) {
  const { trim, board, lights = [0.55, 0.55], doorHead = 2.45 } = o
  const y = p.grade(tip[0])
  side(k, a, b, (w) => {
    const top = head - 0.62
    k.box(w / 2, (top + head) / 2, -0.04, w, head - top, 0.1, board)
    if (o.clearDoor) k.box(w / 2, (p.base + top) / 2, -0.08, w - 0.02, top - p.base, 0.008, 'plateGlass:#a1b7be')
    else k.box(w / 2, (p.base + top) / 2, -0.09, w - 0.02, top - p.base, 0.04, 'glass:#46535a')
    k.box(w / 2, y + 0.06, -0.03, w, 0.16, 0.12, trim)
    k.box(w / 2, y + doorHead, -0.03, w, 0.09, 0.11, trim)
    const [l, r] = [lights[0], w - lights[1]]
    for (const x of [0.04, l, (l + r) / 2, r, w - 0.04])
      k.box(x, (y + top) / 2, -0.028, x === (l + r) / 2 ? 0.11 : 0.08, top - y, 0.12, trim)
    for (const s of sides) {
      const x = (l + r) / 2 + s * 0.17
      k.box(x, y + 1.15, 0.06, 0.035, 0.55, 0.05, 'metal:#c2c5c4')
      if (o.clearDoor) {
        k.box(x, y + 1.15, -0.209, 0.035, 0.55, 0.05, 'metal:#c2c5c4')
        for (const h of [0.94, 1.36]) k.box(x, y + h, -0.074, 0.023, 0.023, 0.269, 'metal:#c2c5c4')
      }
    }
  })
  level(k, [a, tip, b].reverse(), head, o.ceiling ?? soffit, -1)
  floor(k, [a, tip, b])
}

/** Rainwater pipe that rakes back from the gutter to the wall. */
export function rakedPipe(k: Kit, x: number, low: number, eaves: number, out: number, tint = white) {
  k.cyl(x, (low + eaves - 0.75) / 2, 0.11, 0.055, 0.055, eaves - 0.75 - low, tint, 8)
  k.rod(x, eaves - 0.76, 0.11, x, eaves - 0.12, out - 0.08, 0.055, tint, 8)
  for (let y = low + 1.2; y < eaves - 1; y += 1.7) k.box(x, y, 0.07, 0.16, 0.05, 0.1, tint)
}

/** Lettering without a board of its own. */
export function letters(k: Kit, x: number, y: number, z: number, w: number, h: number, text: string, ink: string, font = 'Arial,Helvetica,sans-serif', tracking = 0.04) {
  k.sign(x, y, z, w, h, text, 'transparent', ink, 0, { font, weight: 700, height: 0.8, border: false, tracking, pixelsPerMetre: 240 })
}
/** Every wall of the outline that has not been drawn by hand. */
export function otherWalls(
  k: Kit,
  p: Plot,
  drawn: number[],
  top: (q: Vec2) => number,
  tint: string,
  coping?: string,
  holes: Record<number, Hole[]> = {}
) {
  p.ring.forEach((a, i) => {
    if (!drawn.includes(i)) wall(k, a, p.ring[(i + 1) % p.ring.length], p.base, top, tint, holes[i], coping)
  })
}
/** Openings in rows over a rear wall. */
export const row = (from: number, step: number, count: number, w: number, b: number, h: number, paint?: Hole['paint']): Hole[] =>
  Array.from({ length: count }, (_, i) => ({ l: from + i * step - w / 2, r: from + i * step + w / 2, b, t: b + h, paint }))

/**
 * Band of panes right under the eaves. Some of them run on below it as tall
 * windows of two more panes.
 */
export function comb(l: number, r: number, count: number, tall: number[], [low, mid, top]: [number, number, number], paint = bronze): Hole {
  const u = (r - l) / count,
    ring: Vec2[] = [[l, mid]]
  for (const i of tall) ring.push([l + i * u, mid], [l + i * u, low], [l + (i + 1) * u, low], [l + (i + 1) * u, mid])
  ring.push([r, mid], [r, top], [l, top])
  return {
    l,
    r,
    b: low,
    t: top,
    ring: ring.filter((p, i) => !i || Math.hypot(p[0] - ring[i - 1][0], p[1] - ring[i - 1][1]) > 0.001),
    paint(k) {
      const z = -0.1
      k.box((l + r) / 2, (mid + top) / 2, z, r - l, top - mid, 0.03, clear)
      k.box((l + r) / 2, top - 0.03, z + 0.05, r - l, 0.06, 0.09, paint)
      for (let i = 0; i <= count; i++)
        k.box(Math.min(r - 0.03, Math.max(l + 0.03, l + i * u)), (mid + top) / 2, z + 0.05, 0.06, top - mid, 0.09, paint)
      for (let i = 0; i < count; i++) {
        const x = l + (i + 0.5) * u,
          full = tall.includes(i)
        k.box(x, mid + 0.03, z + 0.05, u, 0.06, full ? 0.1 : 0.12, paint)
        if (!full) continue
        k.box(x, (low + mid) / 2, z, u, mid - low, 0.03, clear)
        k.box(x, (low + mid) / 2, z + 0.05, u, 0.05, 0.09, paint)
        k.box(x, low + 0.03, z + 0.06, u, 0.06, 0.13, paint)
        for (const s of sides) k.box(x + s * (u / 2 - 0.03), (low + mid) / 2, z + 0.05, 0.058, mid - low, 0.088, paint)
      }
    },
  }
}
