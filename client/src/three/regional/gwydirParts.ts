import { Mesh, MeshStandardMaterial, PlaneGeometry } from 'three'
import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallFooting } from '../foundations'
import { paintedSheet, terrain, type Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { coat, dim, face, flat, panel, shaded, sheet, type Coat, type Point } from './homeFinish'
import { spandrels } from './homeFronts'
import { clip } from './homePlan'

// Walls, sashes, doors, roofs and stacks for the pubs, the old shops and the
// yard of Gwydir Street. The colours go through the same scans as the terraces
// beside them, so that brick and slate match across a party wall.

/**
 * A building seen from its front. X runs along the front from left to right,
 * Z points at the street, so everything behind the front has a negative Z.
 */
export type Site = {
  site: Feature
  /** Outline in local metres, in the order of the map. */
  ring: Vec2[]
  width: number
  /** Map position of a local point. */
  map: (x: number, z: number) => Vec2
  /** Local position of a point on the map. */
  local: (p: Vec2) => Vec2
  /** Pavement above the ground floor. */
  grade: (x: number, z: number) => number
  foot: (p: Vec2, q: Vec2) => number
}
export function onFront(k: Kit, site: Feature, edge: number, paint: (s: Site) => void) {
  const a = site.points[edge],
    b = site.points[(edge + 1) % site.points.length]
  const yaw = yawOf(a, b),
    [c, s] = [Math.cos(yaw), Math.sin(yaw)],
    level = foundationLevel(site),
    street = k.scope === 'district'
  const map = (x: number, z: number): Vec2 => [a[0] + x * c + z * s, a[1] - x * s + z * c]
  const local = ([x, z]: Vec2): Vec2 => [(x - a[0]) * c - (z - a[1]) * s, (x - a[0]) * s + (z - a[1]) * c]
  const plan: Site = {
    site,
    ring: site.points.map(local),
    width: length(a, b),
    map,
    local,
    grade: (x, z) => (street ? walkHeight(...map(x, z)) - level : 0),
    foot: (p, q) => (street ? wallFooting(map(...p), map(...q), level, -0.16) : -0.02),
  }
  k.at(a[0], 0, a[1], yaw, () => paint(plan))
}

/** Flags from the foot of a street front to the pavement. They lie just below it, so only the gap shows. */
export function flags(k: Kit, width: number, out = 0.5) {
  if (k.scope === 'building') return
  terrain(k, () =>
    k.convexGround(
      [
        [0, 0],
        [0, out],
        [width, out],
        [width, 0],
      ],
      -0.042,
      'pavement:#cbc5b9'
    )
  )
}

/** Point on the way from P to Q, in metres from P. */
export function along(p: Vec2, q: Vec2, d: number): Vec2 {
  const t = d / Math.hypot(q[0] - p[0], q[1] - p[1])
  return [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]
}
/** Where the lines AB and CD cross. */
export function meet(a: Vec2, b: Vec2, c: Vec2, d: Vec2): Vec2 {
  const [ux, uz, vx, vz] = [b[0] - a[0], b[1] - a[1], d[0] - c[0], d[1] - c[1]]
  const t = ((c[0] - a[0]) * vz - (c[1] - a[1]) * vx) / (ux * vz - uz * vx)
  return [a[0] + t * ux, a[1] + t * uz]
}
/** Paint on an upright face. X starts at P, +Z looks out where P is on the left. */
export function onEdge(k: Kit, p: Vec2, q: Vec2, paint: (w: number) => void) {
  k.at(p[0], 0, p[1], Math.atan2(p[1] - q[1], q[0] - p[0]), () => paint(Math.hypot(q[0] - p[0], q[1] - p[1])))
}

export type Opening = {
  x: number
  w: number
  low: number
  top: number
  deep: number
  /** Half-round head inside `top`. */
  round?: boolean
  /** Colour of the reveals where they are painted. */
  lining?: string
}
export const opening = (
  x: number,
  w: number,
  low: number,
  top: number,
  deep = 0.11,
  lining?: string
): Opening => ({
  x,
  w,
  low,
  top,
  deep,
  lining,
})
/** Upper limit of each coat from the ground up. */
export type Bands = [number, Coat][]

/** Wall from P to Q with its openings cut out. `tops` is a height or a line of points along the top. */
export function wall(
  k: Kit,
  s: Site,
  p: Vec2,
  q: Vec2,
  {
    tops,
    bands,
    ops = [],
    phase = 0,
    base,
  }: { tops: number | Vec2[]; bands: Bands; ops?: Opening[]; phase?: number; base?: number },
  paint?: (w: number) => void
) {
  onEdge(k, p, q, (w) => {
    const foot = base ?? s.foot(p, q)
    const line: Vec2[] =
      typeof tops === 'number'
        ? [
            [0, tops],
            [w, tops],
          ]
        : tops
    const outline: Vec2[] = [[0, foot], [w, foot], ...line.slice().reverse()]
    const peak = Math.max(...line.map((t) => t[1]))
    const ys = [
      ...new Set([foot, foot + 0.75, peak, ...bands.map((b) => b[0]), ...ops.flatMap((o) => [o.low, o.top])]),
    ]
      .filter((y) => y >= foot && y <= peak)
      .sort((a, b) => a - b)
    const light = (y: number) => 0.8 + 0.2 * Math.min(1, Math.max(0, (y - foot) / 0.75))
    const coatAt = (y: number) => bands.find((b) => y < b[0])![1]
    const sorted = ops.slice().sort((a, b) => a.x - b.x)
    for (let i = 1; i < ys.length; i++) {
      const [low, high] = [ys[i - 1], ys[i]]
      if (high - low < 1e-4) continue
      const c = coatAt((low + high) / 2)
      const course = clip(clip(outline, [0, 1, -low]), [0, -1, high])
      let from = 0
      const pier = (to: number) => {
        if (to - from < 1e-4) return
        const piece = clip(clip(course, [1, 0, -from]), [-1, 0, to])
        if (piece.length)
          face(
            k,
            piece.map(([x, y]): Point => [x, y, 0]),
            c,
            piece.map(([x, y]): Vec2 => [x + phase, y]),
            piece.map(([, y]) => light(y))
          )
      }
      for (const o of sorted) {
        if (o.low >= high - 1e-4 || o.top <= low + 1e-4) continue
        pier(o.x - o.w / 2)
        from = o.x + o.w / 2
      }
      pier(w)
    }
    for (const o of ops) reveal(k, o, coatAt)
    paint?.(w)
  })
}
function reveal(k: Kit, { x, w, low, top, deep, round, lining }: Opening, coatAt: (y: number) => Coat) {
  const [l, r, z] = [x - w / 2, x + w / 2, -deep]
  const own = lining ? flat(lining, 0.86) : shaded(coatAt((low + top) / 2), 0.78)
  const uv: Vec2[] = [
    [0, top],
    [0, low],
    [deep, low],
    [deep, top],
  ]
  const back = [1, 1, 0.75, 0.75]
  face(
    k,
    [
      [l, top, 0],
      [l, low, 0],
      [l, low, z],
      [l, top, z],
    ],
    own,
    uv,
    back
  )
  face(
    k,
    [
      [r, low, 0],
      [r, top, 0],
      [r, top, z],
      [r, low, z],
    ],
    own,
    [uv[1], uv[0], uv[3], uv[2]],
    back
  )
  const flatUV: Vec2[] = [
    [l, 0],
    [r, 0],
    [r, deep],
    [l, deep],
  ]
  face(
    k,
    [
      [l, low, 0],
      [r, low, 0],
      [r, low, z],
      [l, low, z],
    ],
    own,
    flatUV
  )
  if (round) return spandrels(k, x, top - w / 2, w / 2, coatAt(top - 0.05))
  face(
    k,
    [
      [r, top, 0],
      [l, top, 0],
      [l, top, z],
      [r, top, z],
    ],
    shaded(own, 0.65),
    flatUV
  )
}

// Curtains, blinds and dark rooms behind the panes.
const rooms = ['#354153', '#3f4a52', '#2f3a49', '#586062', '#3d4a57', '#2a313b']
export const room = (n: number) => 'glass:' + rooms[Math.abs(Math.round(n * 7.3)) % rooms.length]

export type Sash = {
  frame?: string
  /** Panes side by side in each sash. */
  lights?: number
  /** Rows of panes in each sash. */
  rows?: number
  glass?: string
  /** Pale blind or curtain over the upper part, in metres. */
  blind?: number
}
/** Pair of sliding sashes at the back of an opening. */
export function sash(k: Kit, o: Opening, { frame = '#efece2', lights = 2, rows = 1, glass, blind }: Sash = {}) {
  const { x, w, low, top, deep } = o
  const z = -deep,
    h = top - low,
    y = low + h / 2,
    f = 0.055,
    inner = w - 2 * f
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - f / 2), y, z + 0.034, f, h, 0.07, frame)
    k.box(x, y + s * (h / 2 - f / 2), z + 0.03, inner, f, 0.066, frame)
    const [a, b] = s < 0 ? [low + f, y] : [y, top - f]
    const near = z + (s < 0 ? 0.004 : 0.026)
    sheet(k, x - inner / 2, x + inner / 2, a, b, near, glass ?? room(x * 3 + low + s))
    for (let i = 1; i < lights; i++) {
      const at = x - inner / 2 + (i * inner) / lights
      sheet(k, at - 0.012, at + 0.012, a, b, near + 0.013, frame)
    }
    for (let i = 1; i < rows; i++) {
      const at = a + (i * (b - a)) / rows
      sheet(k, x - inner / 2, x + inner / 2, at - 0.012, at + 0.012, near + 0.014, frame)
    }
  }
  if (blind) sheet(k, x - inner / 2, x + inner / 2, top - f - blind, top - f, z + 0.028, '#c9c3b4')
  k.box(x, y, z + 0.036, inner, 0.062, 0.064, frame)
}
/** Fixed or hinged lights between mullions, with an optional row of top lights. */
export function lights(
  k: Kit,
  o: Opening,
  {
    frame = '#efece2',
    parts = 3,
    transom,
    glass,
    bars,
  }: { frame?: string; parts?: number; transom?: number; glass?: string; bars?: number }
) {
  const { x, w, low, top, deep } = o
  const z = -deep,
    h = top - low,
    y = low + h / 2,
    f = 0.06,
    inner = w - 2 * f
  sheet(k, x - w / 2 + 0.02, x + w / 2 - 0.02, low + 0.02, top - 0.02, z + 0.006, glass ?? room(x + top))
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - f / 2), y, z + 0.04, f, h, 0.08, frame)
    k.box(x, y + s * (h / 2 - f / 2), z + 0.04, inner, f, 0.08, frame)
  }
  for (let i = 1; i < parts; i++)
    k.box(x - inner / 2 + (i * inner) / parts, y, z + 0.034, 0.062, h - 2 * f, 0.07, frame)
  if (transom) k.box(x, transom, z + 0.032, inner, 0.055, 0.066, frame)
  for (let i = 1; bars && i < bars; i++) {
    const at = low + (i * h) / bars
    k.box(x, at, z + 0.024, inner, 0.028, 0.03, frame)
  }
}
export const sill = (k: Kit, o: Opening, tint: string, out = 0.07, high = 0.09, over = 0.09) =>
  k.box(o.x, o.low - high / 2, (out - o.deep) / 2, o.w + 2 * over, high, out + o.deep, tint)

/** Painted lintel, level or cut to a wedge as over most openings of the street. */
export function lintel(k: Kit, o: Opening, tint: string, high = 0.23, over = 0.06, splay = 0.13, out = 0.022) {
  const { x, w, top } = o
  const [a, b] = [w / 2 + over, w / 2 + over + splay]
  const [y, Y] = [top, top + high]
  k.tri([x - a, y, out], [x + a, y, out], [x + b, Y, out], tint)
  k.tri([x - a, y, out], [x + b, Y, out], [x - b, Y, out], tint)
  k.tri([x - b, Y, 0], [x - b, Y, out], [x + b, Y, out], tint)
  k.tri([x - b, Y, 0], [x + b, Y, out], [x + b, Y, 0], tint)
  const under = dim(tint, 0.6)
  k.tri([x - a, y, 0], [x + a, y, 0], [x + a, y, out], under)
  k.tri([x - a, y, 0], [x + a, y, out], [x - a, y, out], under)
  for (const s of [-1, 1]) {
    k.tri([x + s * a, y, 0], [x + s * b, Y, 0], [x + s * b, Y, out], tint)
    k.tri([x + s * a, y, 0], [x + s * b, Y, out], [x + s * a, y, out], tint)
  }
}
/** Painted ring round a half-round head, with its soffit and its two feet. */
export function archRing(k: Kit, o: Opening, tint: string, wide = 0.22, foot = 0.2, out = 0.03) {
  const { x, w, top, deep } = o
  const r = w / 2,
    y = top - r,
    n = 10
  const at = (i: number, radius: number, z: number): Point => {
    const t = Math.PI * (1 - i / n)
    return [x + radius * Math.cos(t), y + radius * Math.sin(t), z]
  }
  const quad = (a: Point, b: Point, c: Point, d: Point, by = 1) => {
    k.tri(a, b, c, dim(tint, by))
    k.tri(a, c, d, dim(tint, by))
  }
  for (let i = 0; i < n; i++) {
    quad(at(i, r, out), at(i + 1, r, out), at(i + 1, r + wide, out), at(i, r + wide, out))
    quad(at(i, r + wide, out), at(i + 1, r + wide, out), at(i + 1, r + wide, 0), at(i, r + wide, 0), 0.9)
    quad(at(i + 1, r, out), at(i, r, out), at(i, r, -deep), at(i + 1, r, -deep), 0.72)
  }
  for (const s of [-1, 1])
    k.box(x + s * (r + wide / 2 + 0.01), y - foot / 2, out / 2, wide + 0.05, foot, out + 0.012, tint)
}

export type Leaf = {
  paint: string
  frame?: string
  /** Height of the glass over the door. */
  over?: number
  kind?: 'panels' | 'glazed' | 'boards' | 'plain'
  step?: string | false
  glass?: string
}
/** Door in its frame at the back of an opening. */
export function door(
  k: Kit,
  o: Opening,
  { paint, frame = '#efece2', over = 0, kind = 'panels', step = '#a9a397', glass }: Leaf
) {
  const { x, w, low, top, deep, round } = o
  const z = -deep,
    f = 0.06,
    head = top - over
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - f / 2), (low + top) / 2, z + 0.045, f, top - low, 0.09, frame)
  k.box(x, head - 0.03, z + 0.045, w - 2 * f, 0.06, 0.09, frame)
  if (over) {
    sheet(k, x - w / 2 + f, x + w / 2 - f, head, top - (round ? 0 : 0.05), z + 0.012, glass ?? room(x))
    if (!round) k.box(x, top - 0.025, z + 0.045, w - 2 * f, 0.05, 0.09, frame)
  }
  const inner = w - 2 * f - 0.02,
    high = head - 0.06 - low
  const glazed = glass && kind === 'glazed'
  if (glazed) {
    const bottom = low + high * 0.5 + 0.014,
      top = low + high - 0.122
    k.box(x, (bottom + low) / 2, z + 0.02, inner, bottom - low, 0.045, paint)
    k.box(x, top + 0.061, z + 0.02, inner, 0.122, 0.045, paint)
    for (const side of [-1, 1])
      k.box(x + side * (inner / 2 - 0.037), (bottom + top) / 2, z + 0.02, 0.074, top - bottom, 0.045, paint)
    k.box(x, (bottom + top) / 2, z + 0.02, 0.145, top - bottom, 0.045, paint)
    sheet(k, x - inner / 2, x + inner / 2, bottom, top, z + 0.006, glass)
  } else k.box(x, low + high / 2, z + 0.02, inner, high, 0.045, paint)
  const dark = dim(paint, 0.62),
    lit = dim(paint, 1.22)
  const field = (l: number, r: number, a: number, b: number, tint = paint) => {
    sheet(k, l, r, a, b, z + 0.044, dark)
    sheet(k, l + 0.022, r - 0.014, a + 0.014, b - 0.022, z + 0.047, tint)
  }
  if (kind === 'panels' || kind === 'glazed')
    for (const s of [-1, 1]) {
      const c = x + (s * inner) / 4,
        half = inner / 4 - 0.055
      field(c - half, c + half, low + 0.13, low + high * 0.42)
      if (kind === 'panels') field(c - half, c + half, low + high * 0.5, low + high - 0.1)
      else if (!glazed) field(c - half, c + half, low + high * 0.5, low + high - 0.1, room(x + s))
    }
  else if (kind === 'boards') {
    const n = Math.max(3, Math.round(inner / 0.14))
    for (let i = 1; i < n; i++) {
      const at = x - inner / 2 + (i * inner) / n
      sheet(k, at - 0.006, at + 0.006, low + 0.02, low + high - 0.02, z + 0.044, dark)
    }
  }
  k.box(x + inner * 0.38, low + 1.02, z + 0.06, 0.035, 0.1, 0.05, '#c8ac6c')
  if (kind === 'panels') k.box(x, low + high * 0.46, z + 0.048, 0.24, 0.045, 0.012, lit)
  // A centimetre over the sill of the opening, whose brick lies in the same place.
  if (step) k.box(x, low - 0.075, 0.02 - deep / 2, w + 0.12, 0.17, deep + 0.22, step)
}

const courses = 2.79
/**
 * Flat piece of roof with convex corners, in order round its edge. The courses start at the eaves and run on over a party wall into the kit's roofs.
 */
export function slope(k: Kit, s: Site, corners: Point[], paint: Coat, eaves: number) {
  const [A, B, C] = corners
  // Turn the ring so that its front faces the sky.
  const up = (B[2] - A[2]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[2] - A[2])
  const points = up < 0 ? corners.slice().reverse() : corners
  const [a, b, c] = points
  const [ux, uy, uz] = [b[0] - a[0], b[1] - a[1], b[2] - a[2]],
    [vx, vy, vz] = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  let n: Point = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx]
  const size = Math.hypot(...n)
  n = [n[0] / size, n[1] / size, n[2] / size]
  const lean = Math.hypot(n[0], n[2])
  if (lean < 0.02) {
    face(
      k,
      points,
      paint,
      points.map(([x, , z]): Vec2 => [x, -z])
    )
    return
  }
  // Right as seen from outside, then up the slope.
  const right: Point = [n[2] / lean, 0, -n[0] / lean]
  const climb: Point = [n[1] * right[2], n[2] * right[0] - n[0] * right[2], -n[1] * right[0]]
  const [o, r] = [s.map(0, 0), s.map(right[0], right[2])]
  const [rx, rz] = [r[0] - o[0], r[1] - o[1]]
  const across = (p: Point) => {
    const [x, z] = s.map(p[0], p[2])
    return x * rx + z * rz
  }
  const start = eaves - 1.3 * climb[1]
  const ring = points.map((p): Vec2 => [across(p), (p[1] - start) / climb[1]])
  const [u0, v0] = ring[0]
  const back = ([u, v]: Vec2): Point =>
    [0, 1, 2].map((i) => a[i] + (u - u0) * right[i] + (v - v0) * climb[i]) as Point
  const band = courses / paint.scale
  const vs = ring.map((p) => p[1])
  for (let i = Math.floor(Math.min(...vs) / band); i * band < Math.max(...vs) - 1e-4; i++) {
    const piece = clip(clip(ring, [0, 1, -i * band]), [0, -1, (i + 1) * band])
    if (piece.length)
      face(
        k,
        piece.map(back),
        paint,
        piece.map(([u, v]): Vec2 => [u, v - i * band])
      )
  }
}
/**
 * One side of a pitched roof. P to Q is the wall below it, left to right from
 * outside. It rises by `rise` over `run` and hangs over the wall by `out`.
 */
export function pitch(
  k: Kit,
  s: Site,
  p: Vec2,
  q: Vec2,
  {
    eaves,
    run,
    rise,
    out = 0.2,
    ends = [0, 0],
    paint,
    trim,
    gutter,
  }: {
    eaves: number
    run: number
    rise: number
    out?: number
    ends?: Vec2
    paint: Coat
    trim?: string
    gutter?: string
  }
) {
  const d = Math.hypot(q[0] - p[0], q[1] - p[1]),
    [dx, dz] = [(q[0] - p[0]) / d, (q[1] - p[1]) / d]
  const at = (u: number, back: number): Point => [
    p[0] + dx * u + dz * back,
    eaves + (rise * back) / run,
    p[1] + dz * u - dx * back,
  ]
  const [l, r] = [-ends[0], d + ends[1]]
  slope(k, s, [at(l, -out), at(r, -out), at(r, run), at(l, run)], paint, eaves)
  if (trim) eavesBoard(k, p, q, eaves, { trim, gutter, out, drop: (rise * out) / run, ends })
}
/** Board and gutter under the edge of a roof. */
export function eavesBoard(
  k: Kit,
  p: Vec2,
  q: Vec2,
  eaves: number,
  {
    trim,
    gutter = trim,
    out = 0.2,
    drop = 0.12,
    ends = [0, 0],
  }: { trim: string; gutter?: string; out?: number; drop?: number; ends?: Vec2 }
) {
  onEdge(k, p, q, (w) => {
    const [x, wide] = [(w + ends[1] - ends[0]) / 2, w + ends[0] + ends[1]]
    // Clear of the wall behind it, which is a single face.
    k.box(x, eaves - drop - 0.06, out / 2 + 0.004, wide, 0.12, out, trim)
    k.box(x, eaves - drop - 0.03, out + 0.045, wide, 0.09, 0.1, gutter)
  })
}
export function ridge(k: Kit, a: Point, b: Point, tint = '#5e5f62', r = 0.09) {
  k.rod(a[0], a[1] + 0.02, a[2], b[0], b[1] + 0.02, b[2], r, tint, 6)
}
/** Board along a sloping edge. X and Y in the plane of the wall, Z its distance. */
export function verge(k: Kit, line: Vec2[], z: number, tint: string, high = 0.15, deep = 0.06) {
  for (let i = 1; i < line.length; i++) {
    const [x, y] = line[i - 1],
      [u, v] = line[i]
    k.box(
      (x + u) / 2,
      (y + v) / 2 - high / 2,
      z,
      Math.hypot(u - x, v - y),
      high,
      deep,
      tint,
      0,
      0,
      Math.atan2(v - y, u - x)
    )
  }
}
export function pipe(k: Kit, x: number, low: number, top: number, z = 0.07, tint = '#26282b', r = 0.045) {
  k.cyl(x, (low + top) / 2, z, r, r, top - low, tint, 7)
}

/** Brick stack with two oversailing courses. The long side lies along Z unless `across`. */
export function stack(
  k: Kit,
  {
    x,
    z,
    wide = 0.56,
    long,
    low,
    top,
    pots,
    brick,
    clay = '#a5553c',
    across = false,
    tall = 0.36,
  }: {
    x: number
    z: number
    wide?: number
    long: number
    low: number
    top: number
    pots: number
    brick: Coat
    clay?: string
    across?: boolean
    tall?: number
  }
) {
  k.at(x, 0, z, across ? Math.PI / 2 : 0, () => {
    const course = (y0: number, y1: number, out: number, paint: Coat) => {
      for (let i = 0; i < 4; i++) {
        const w = (i % 2 ? long : wide) + 2 * out,
          d = (i % 2 ? wide : long) / 2 + out
        k.at(0, 0, 0, (i * Math.PI) / 2, () =>
          panel(k, -w / 2, w / 2, y0, y1, d, i % 2 ? shaded(paint, 0.92) : paint)
        )
      }
      if (!out) return
      const [a, b] = [wide / 2 + out, long / 2 + out]
      for (const up of [0, 1]) {
        const y = up ? y1 : y0,
          t = up ? 1 : -1
        face(
          k,
          [
            [-a, y, t * b],
            [a, y, t * b],
            [a, y, -t * b],
            [-a, y, -t * b],
          ],
          shaded(paint, up ? 0.9 : 0.45),
          [
            [0, 0],
            [2 * a, 0],
            [2 * a, 2 * b],
            [0, 2 * b],
          ]
        )
      }
    }
    course(low, top - 0.3, 0, brick)
    course(top - 0.3, top - 0.18, 0.045, brick)
    course(top - 0.18, top, 0.085, brick)
    k.box(0, top + 0.025, 0, wide - 0.02, 0.05, long - 0.02, '#a29b8f')
    for (let i = 0; i < pots; i++) {
      const d = (i - (pots - 1) / 2) * ((long - 0.26) / Math.max(1, pots - 1))
      const high = tall + ((i * 5) % 3) * 0.05
      k.cyl(0, top + 0.04 + high / 2, d, 0.098, 0.118, high, clay, 8)
      k.cyl(0, top + 0.05 + high, d, 0.112, 0.112, 0.05, clay, 8)
    }
  })
}

/** Lettering and pictures drawn for one board. */
export function board(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  draw: (c: CanvasRenderingContext2D, w: number, h: number) => void,
  {
    yaw = 0,
    scale = 300,
    clear = false,
    sides = 1,
  }: { yaw?: number; scale?: number; clear?: boolean; sides?: 1 | 2 } = {}
) {
  const [wide, high] = [Math.min(1536, Math.round(w * scale)), Math.min(1536, Math.round(h * scale))]
  const { map, onBeforeRender } = paintedSheet(wide, high, (c) => {
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    draw(c, wide, high)
  })
  const material = new MeshStandardMaterial({ map, roughness: 0.62, alphaTest: clear ? 0.42 : 0 })
  material.onBeforeRender = onBeforeRender
  for (let i = 0; i < sides; i++) {
    const mesh = new Mesh(new PlaneGeometry(w, h), material)
    const turn = yaw + i * Math.PI,
      out = sides > 1 ? 0.034 : 0
    mesh.rotation.y = turn
    mesh.position.set(x + out * Math.sin(turn), y, z + out * Math.cos(turn))
    k.mountSign(mesh)
  }
}

/** Hanging basket under a scrolled bracket on the wall. */
export function basket(
  k: Kit,
  x: number,
  y: number,
  out = 0.42,
  flowers = ['#e9e4ee', '#9a6bb0', '#e7e2ea', '#d8c04e', '#7f5aa0']
) {
  const iron = '#1f2022'
  k.box(x, y + 0.62, out / 2, 0.025, 0.025, out + 0.06, iron)
  k.rod(x, y + 0.2, 0.01, x, y + 0.6, out * 0.75, 0.011, iron, 4)
  for (const s of [-1, 1]) k.rod(x, y + 0.6, out, x + s * 0.17, y + 0.1, out, 0.006, iron, 3)
  k.cyl(x, y, out, 0.2, 0.09, 0.2, '#5a4632', 8)
  const leaves = ['foliage:#5e7340', 'foliage:#72854c', 'foliage:#4b6138']
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4,
      r = i ? 0.15 : 0
    k.ball(
      x + r * Math.cos(a),
      y + 0.11 - (i % 3) * 0.07,
      out + r * Math.sin(a),
      0.13,
      0.1 + (i % 2) * 0.05,
      0.13,
      leaves[i % 3]
    )
  }
  // Blossom spills over the rim, thickest at the outside.
  for (let i = 0; i < 26; i++) {
    const a = i * 2.4,
      drop = (i % 7) / 6,
      r = 0.17 + 0.08 * Math.sin(Math.PI * (0.25 + 0.7 * drop))
    k.box(
      x + r * Math.cos(a),
      y + 0.22 - drop * 0.32,
      out + r * Math.sin(a),
      0.07,
      0.06,
      0.07,
      flowers[i % flowers.length],
      0.4,
      a,
      0.3
    )
  }
}
/** Shaded lamp on a bent arm over a sign. */
export function swanNeck(k: Kit, x: number, y: number, out = 0.42, tint = '#1b1c1e') {
  k.rod(x, y, 0.01, x, y + 0.16, out * 0.45, 0.012, tint, 5)
  k.rod(x, y + 0.16, out * 0.45, x, y + 0.08, out, 0.012, tint, 5)
  k.cyl(x, y - 0.01, out + 0.01, 0.035, 0.12, 0.16, tint, 10, -0.3)
}

/** Open way through a building, from its front to `deep` metres behind it. */
export function passage(
  k: Kit,
  s: Site,
  {
    x,
    w,
    low,
    top,
    deep,
    from = 0.02,
  }: { x: number; w: number; low: number; top: number; deep: number; from?: number },
  walls: Coat,
  floor = flat('asphalt:#a19d96')
) {
  const [l, r] = [x - w / 2, x + w / 2]
  const end = s.grade(x, -deep - 0.3)
  const stops = [0, 0.3, 0.7, 1].map((t) => from + t * (deep - from)),
    glow = [0.72, 0.36, 0.36, 0.78]
  const foot = (d: number) => low + ((end - low) * d) / deep
  for (let i = 1; i < stops.length; i++) {
    const [a, b, n, f] = [stops[i - 1], stops[i], glow[i - 1], glow[i]]
    const [y, v] = [foot(a), foot(b)]
    face(
      k,
      [
        [l, y, -a],
        [l, v, -b],
        [l, top, -b],
        [l, top, -a],
      ],
      walls,
      [
        [a, y],
        [b, v],
        [b, top],
        [a, top],
      ],
      [n, f, f, n]
    )
    face(
      k,
      [
        [r, v, -b],
        [r, y, -a],
        [r, top, -a],
        [r, top, -b],
      ],
      walls,
      [
        [b, v],
        [a, y],
        [a, top],
        [b, top],
      ],
      [f, n, n, f]
    )
    const plan: Vec2[] = [
      [l, a],
      [r, a],
      [r, b],
      [l, b],
    ]
    face(
      k,
      [
        [r, top, -a],
        [l, top, -a],
        [l, top, -b],
        [r, top, -b],
      ],
      flat('#c4beb0', 0.8),
      plan,
      [n, n, f, f]
    )
    face(
      k,
      [
        [l, y, -a],
        [r, y, -a],
        [r, v, -b],
        [l, v, -b],
      ],
      floor,
      plan,
      [n, n, f, f]
    )
  }
}
