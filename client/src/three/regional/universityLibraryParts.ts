import type { Vec2 } from '../../geo'
import { opening, panel, type Opening } from '../blocks/botolphMasonry'
import { wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { pantileUV, sheet, type P3 } from './placeParts'

// Finishes and repeated parts of the University Library. Sizes are metres in
// wall space: +X runs left to right as seen from outdoors and +Z faces outdoors.
// Tints are estimates, matched to the photographs listed in r1950099.ts. The
// bricks are long, thin and mauve-brown with wide joints, so they take the stock
// scan under a mauve tint. The red scan turned the whole library orange.
export const brick = 'stock:#cdc6c6',
  newBrick = 'stock:#d7c8c6',
  darkBrick = 'stock:#a69da5',
  reveal = '#7d675b'
export const stone = 'portland:#dfd0ba',
  weathered = 'portland:#a29c91',
  timber = 'matte:#3b2f28',
  lead = 'metal:#8d8f8d'
export const oldTiles = ['pantile:#ae8477', 'pantile:#9f7a70', 'pantile:#bc9283'],
  newTiles = ['pantile:#ca907e', 'pantile:#be8675', 'pantile:#d59a88'],
  towerTiles = ['pantile:#8a8081', 'pantile:#7e7576']
export const metal = 'enamel:#6f7f86',
  pane = 'glass:#4a5a66',
  grille = 'enamel:#83909a',
  shade = '#2b2623'
export const both = [-1, 1]
const half = 0.5

/** Even positions from one point to another, both included. */
export const spread = (from: number, to: number, n: number) =>
  Array.from({ length: n }, (_, i) => (n > 1 ? from + ((to - from) * i) / (n - 1) : (from + to) / 2))

/** The wall from a to b on the map, with the depth of its footing. */
export function onMap(k: Kit, a: Vec2, b: Vec2, level: number, paint: (w: number, base: number) => void) {
  const base = k.scope === 'building' ? -0.12 : wallProfile(a, b, level, -0.12).base
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => paint(length(a, b), base))
}

/** Upright rectangle by its edges. */
export const flat = (
  k: Kit,
  [l, r]: Vec2,
  [lo, hi]: Vec2,
  z: number,
  finish: string,
  bottom = 1,
  top = bottom
) => panel(k, (l + r) / 2, (lo + hi) / 2, z, r - l, hi - lo, finish, bottom, top)

/** Brickwork between two heights with real openings. The courses run on past them. */
export function wall(k: Kit, w: number, [lo, hi]: Vec2, finish: string, holes: Opening[] = [], z = 0) {
  const courses = [...new Set([lo, hi, ...holes.flatMap((o) => [o.sill, o.head])])]
    .filter((y) => y >= lo && y <= hi)
    .sort((a, b) => a - b)
  const sorted = [...holes].sort((a, b) => a.x - b.x)
  for (let i = 1; i < courses.length; i++) {
    const row: Vec2 = [courses[i - 1], courses[i]]
    let left = -w / 2
    for (const o of sorted) {
      if (o.sill >= row[1] || o.head <= row[0]) continue
      if (o.x - o.w / 2 > left) flat(k, [left, o.x - o.w / 2], row, z, finish)
      left = o.x + o.w / 2
    }
    if (w / 2 > left) flat(k, [left, w / 2], row, z, finish)
  }
  for (const { x, w: d, sill: a, head: b, depth } of holes) {
    const l = x - d / 2,
      r = x + d / 2,
      y = z - depth
    // The jambs and the head keep the brick courses of the wall.
    const side = (p: P3, q: P3, s: P3, t: P3, at: (p: P3) => Vec2) => {
      k.tri(p, q, s, finish, [at(p), at(q), at(s)], [1, 1, 0.65])
      k.tri(p, s, t, finish, [at(p), at(s), at(t)], [1, 0.65, 0.65])
    }
    side([l, b, z], [l, a, z], [l, a, y], [l, b, y], (p) => [p[2], p[1]])
    side([r, a, z], [r, b, z], [r, b, y], [r, a, y], (p) => [p[2], p[1]])
    side([r, b, z], [l, b, z], [l, b, y], [r, b, y], (p) => [p[2], p[0]])
  }
}

/** Thin bars in one plane, for glazing and grilles. Every few rows a heavier transom. */
export function bars(
  k: Kit,
  [x, y, z]: P3,
  [w, h]: Vec2,
  [cols, rows]: Vec2,
  finish: string,
  thick = 0.032,
  heavy = 0
) {
  for (let i = 1; i < cols; i++) panel(k, x + (i / cols - half) * w, y, z, thick, h, finish)
  for (let i = 1; i < rows; i++)
    panel(k, x, y + (i / rows - half) * h, z + 0.001, w, heavy && i % heavy === 0 ? thick * 2.1 : thick, finish)
}

/** Steel window in its opening, with a stone sill. */
export function steelWindow(
  k: Kit,
  o: Opening,
  cols: number,
  rows: number,
  { heavy = 0, sill = true, sillFinish = stone, z = 0 } = {}
) {
  const { x, w, sill: lo, head: hi, depth } = o,
    h = hi - lo,
    y = (lo + hi) / 2,
    back = z - depth
  panel(k, x, y, back, w, h, pane, 1, 0.72)
  for (const s of both) {
    panel(k, x + s * (w / 2 - 0.035), y, back + 0.03, 0.07, h, metal)
    panel(k, x, y + s * (h / 2 - 0.035), back + 0.03, w, 0.07, metal)
  }
  bars(k, [x, y, back + 0.025], [w - 0.1, h - 0.1], [cols, rows], metal, 0.034, heavy)
  if (!sill) return
  const front = z + 0.07,
    wide = w / 2 + 0.06
  flat(k, [x - wide, x + wide], [lo - 0.14, lo], front, sillFinish)
  sheet(
    k,
    [
      [x - wide, lo, front],
      [x + wide, lo, front],
      [x + wide, lo + 0.012, back + 0.01],
      [x - wide, lo + 0.012, back + 0.01],
    ],
    sillFinish
  )
}

/** Square ground-floor window behind an iron grille. */
export function barred(k: Kit, x: number, sill: number, w: number, h: number, far = false, z = 0) {
  const y = sill + h / 2,
    out = z + 0.05
  panel(k, x, y, z - 0.14, w, h, 'glass:#39464f', 1, 0.7)
  panel(k, x, y, z - 0.12, 0.07, h, metal)
  bars(k, [x, y, out], [w + 0.14, h + 0.1], far ? [4, 3] : [8, 7], grille, far ? 0.05 : 0.027)
  for (const s of both) {
    panel(k, x + s * (w / 2 + 0.07), y, out, 0.04, h + 0.12, grille)
    panel(k, x, y + s * (h / 2 + 0.05), out, w + 0.17, 0.04, grille)
  }
}
export const barredHole = (x: number, sill: number, w: number, h: number) => opening(x, w, sill, sill + h, 0.14)

/** Stone course between two heights that stops at each door, given by its middle and width. Ends run past the wall by `l` and `r`. */
export function course(
  k: Kit,
  w: number,
  [lo, hi]: Vec2,
  [z, d]: Vec2,
  finish: string,
  doors: Vec2[] = [],
  [l, r]: Vec2 = [0, 0]
) {
  let from = -w / 2 - l
  const lay = (to: number) => {
    if (to - from > 0.02) k.box((from + to) / 2, (lo + hi) / 2, z, to - from, hi - lo, d, finish)
  }
  for (const [x, wide] of [...doors].sort((a, b) => a[0] - b[0])) {
    lay(x - wide / 2 - frame)
    from = x + wide / 2 + frame
  }
  lay(w / 2 + r)
}
/** Width of the stone jambs of a door. */
const frame = 0.26

/** Panelled door in a stone frame, from the threshold up. The frame reaches down to the ground where it falls away. */
export function stoneDoor(k: Kit, x: number, foot: number, w: number, h: number, paint = '#4b2c24', z = 0) {
  for (const s of both) k.box(x + s * (w / 2 + 0.13), foot + h / 2, z + 0.02, 0.26, h, 0.2, stone)
  k.box(x, foot + h + 0.15, z + 0.02, w + 0.52, 0.3, 0.2, stone)
  k.box(x, foot + h / 2, z + 0.005, w, h, 0.05, paint)
  if (w > 1.3) k.box(x, foot + h / 2, z + 0.03, 0.02, h, 0.02, shade)
  for (const s of w > 1.3 ? both : [0])
    for (const t of [0.27, 0.72])
      k.box(x + (s * w) / 4, foot + h * t, z + 0.032, (w > 1.3 ? w / 2 : w) - 0.26, h * 0.34, 0.02, paint)
  k.box(x, foot - 0.26, z + 0.2, w + 2 * frame, 0.54, 0.5, stone)
}

const sub = (a: P3, b: P3): P3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const cross = (a: P3, b: P3): P3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
]
const dot = (a: P3, b: P3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = (a: P3): P3 => {
  const d = Math.hypot(...a)
  return [a[0] / d, a[1] / d, a[2] / d]
}

/**
 * Pantiles on a convex roof plane. The first edge is the eaves, left to right as
 * seen from outside. Each roll is folded out of the plane, so the eaves and the
 * copings have a waved edge, at four triangles a roll.
 */
export function tiled(k: Kit, ring: P3[], tints: string[], roll = 0.36, lift = 0.055) {
  const [a, b] = ring,
    e = unit(sub(b, a))
  const n = unit(cross(sub(b, a), sub(ring[2], a))),
    up = cross(n, e)
  const plan = ring.map((p): Vec2 => [dot(sub(p, a), e), dot(sub(p, a), up)])
  const stops = [...new Set(plan.map(([u]) => Math.round(u * 1e4) / 1e4))].sort((p, q) => p - q)
  const reach = (u: number): Vec2 => {
    const cuts = plan.flatMap(([x, y], i) => {
      const [X, Y] = plan[(i + 1) % plan.length]
      return x < u === X < u ? [] : [y + ((Y - y) * (u - x)) / (X - x)]
    })
    return [Math.min(...cuts), Math.max(...cuts)]
  }
  const at = (u: number, v: number, t: number): P3 => a.map((o, i) => o + u * e[i] + v * up[i] + t * n[i]) as P3
  let tile = 0
  for (let i = 1; i < stops.length; i++) {
    const from = stops[i - 1],
      to = stops[i]
    if (to - from < 0.002) continue
    const rolls = Math.max(1, Math.round((to - from) / roll))
    for (let j = 0; j < 2 * rolls; j++) {
      const ends = [j, j + 1].map((m) => {
        const u = from + ((to - from) * m) / (2 * rolls),
          [lo, hi] = reach(Math.min(to - 1e-4, Math.max(from + 1e-4, u))),
          t = m % 2 ? lift : 0,
          col = tile + m / 2
        return { p: at(u, lo, t), q: at(u, hi, t), a: pantileUV(col, lo), b: pantileUV(col, hi), d: hi - lo }
      })
      const [l, r] = ends,
        tint = tints[((tile + (j >> 1)) * 5 + ((tile + (j >> 1)) >> 2)) % tints.length]
      if (r.d > 0.001) k.tri(l.p, r.p, r.q, tint, [l.a, r.a, r.b])
      if (l.d > 0.001) k.tri(l.p, r.q, l.q, tint, [l.a, r.b, l.b])
    }
    tile += rolls
  }
}

/** The same tiles on one flat face, for slopes that only show from far off or from above. */
export function farTiles(k: Kit, ring: P3[], tint = oldTiles[0]) {
  const e = unit(sub(ring[1], ring[0])),
    up = cross(unit(cross(sub(ring[1], ring[0]), sub(ring[2], ring[0]))), e)
  const uv = ring.map((p): Vec2 => pantileUV(dot(sub(p, ring[0]), e) / 0.29, dot(sub(p, ring[0]), up)))
  for (let i = 2; i < ring.length; i++) k.tri(ring[0], ring[i - 1], ring[i], tint, [uv[0], uv[i - 1], uv[i]])
}

/** Row of half-round tiles along a hip or a ridge. */
export const cap = (k: Kit, p: P3, q: P3, finish = 'pantile:#cdb0a8') =>
  k.rod(p[0], p[1] + 0.03, p[2], q[0], q[1] + 0.03, q[2], 0.13, finish, 6)

/** Waved coping of a cornice, climbing from its lip back to the wall. Each end can be mitred. */
export function coping(
  k: Kit,
  [l, r]: Vec2,
  [y, z]: Vec2,
  [top, back]: Vec2,
  tints = oldTiles,
  [m, n]: Vec2 = [0, 0]
) {
  tiled(
    k,
    [
      [l, y, z],
      [r, y, z],
      [r - n, top, back],
      [l + m, top, back],
    ],
    tints
  )
}

type Eaves = {
  /** Height of the tiles at the lip and distance of the lip from the wall face. */
  y: number
  over: number
  /** Face of the wall below, and extra length at each end. */
  back?: number
  ends?: Vec2
  step?: number
}
/** Dark boarded eaves on rafter ends. */
export function eaves(k: Kit, w: number, { y, over, back = 0, ends = [over, over], step = 1.5 }: Eaves) {
  const long = w + ends[0] + ends[1],
    x = (ends[1] - ends[0]) / 2,
    run = over - back
  k.box(x, y - 0.06, over - 0.02, long, 0.13, 0.06, timber)
  k.box(x, y - 0.11, back + run / 2, long, 0.03, run, timber)
  const n = Math.max(1, Math.round(w / step))
  for (let i = 0; i <= n; i++) {
    const u = (i / n - half) * (w - 0.2)
    k.box(u, y - 0.25, back + run / 2 - 0.08, 0.12, 0.26, run - 0.2, timber)
  }
}

/**
 * Stepped stone cornice under a waved coping, 0.46 m high. At an outer corner give 1 on
 * the wall that carries the stone round it and 2 on the other.
 */
export function cornice(k: Kit, w: number, y: number, ends: Vec2 = [0, 0], tints = oldTiles, back = -0.35) {
  const [l, r] = ends.map((e) => (e === 1 ? 1 : 0))
  const part = (h0: number, h1: number, d: number) =>
    k.box(((r - l) * d) / 2, y + (h0 + h1) / 2, d / 2 - 0.1, w + (l + r) * d, h1 - h0, d + 0.2, stone)
  part(0, 0.17, 0.2)
  part(0.17, 0.3, 0.33)
  part(0.3, 0.46, 0.48)
  const [m, n] = ends.map((e) => (e ? 1 : 0)),
    lip = 0.5
  coping(k, [-w / 2 - m * lip, w / 2 + n * lip], [y + 0.47, lip], [y + 0.6, back], tints, [
    m * (lip - back),
    n * (lip - back),
  ])
}

/** Stone band at the head of the ground floor: frieze, moulding and blocking course. */
export function band(k: Kit, w: number, [lo, mid, top]: P3, [l, r]: Vec2 = [0, 0], z = 0, finish = stone) {
  const part = (a: number, b: number, d: number) =>
    k.box((r - l) * d * half, (a + b) / 2, z + d / 2 - 0.05, w + (l + r) * d, b - a, d + 0.1, finish)
  part(lo, mid - 0.02, 0.05)
  part(mid - 0.02, mid + 0.1, 0.17)
  part(mid + 0.1, mid + 0.22, 0.24)
  part(mid + 0.22, top, 0.09)
}

/** Hipped roof over a nearly square-cornered plan. The first corner pair is a long side, left to right. Without tints the tiles are flat. */
export function hipped(
  k: Kit,
  [a, b, p, q]: Vec2[],
  {
    eave,
    ridge,
    over,
    hips,
    tints,
    near,
  }: {
    eave: number
    ridge: number
    over: number
    hips: Vec2
    tints?: string[]
    /** Leave the second long slope flat, except this far from the first and the last end. */
    near?: Vec2
  }
) {
  const d = length(a, b),
    dir: Vec2 = [(b[0] - a[0]) / d, (b[1] - a[1]) / d],
    out: Vec2 = [-dir[1], dir[0]]
  const move = ([x, z]: Vec2, u: number, v: number, y: number): P3 => [
    x + dir[0] * u + out[0] * v,
    y,
    z + dir[1] * u + out[1] * v,
  ]
  const [e0, e1] = hips.map((h) => (h ? over : 0))
  const mid = ([x, z]: Vec2, [u, v]: Vec2): Vec2 => [(x + u) / 2, (z + v) / 2]
  const A = move(a, -e0, over, eave),
    B = move(b, e1, over, eave),
    C = move(p, e1, -over, eave),
    D = move(q, -e0, -over, eave)
  const R = move(mid(a, q), hips[0], 0, ridge),
    S = move(mid(b, p), -hips[1], 0, ridge)
  const slope = (ring: P3[]) => (tints ? tiled(k, ring, tints) : farTiles(k, ring))
  slope([A, B, S, R])
  if (near) {
    const [from, to] = near.map((n, i) => (i ? d - n : n))
    const low = (u: number) => move(q, u, -over, eave),
      top = (u: number) => move(mid(a, q), u, 0, ridge)
    if (near[0]) slope([low(from), D, R, top(from)])
    if (near[1]) slope([C, low(to), top(to), S])
    farTiles(k, [
      near[1] ? low(to) : C,
      near[0] ? low(from) : D,
      near[0] ? top(from) : R,
      near[1] ? top(to) : S,
    ])
  } else slope([C, D, R, S])
  if (hips[0]) {
    slope([D, A, R])
    cap(k, D, R)
    cap(k, A, R)
  }
  if (hips[1]) {
    slope([B, C, S])
    cap(k, B, S)
    cap(k, C, S)
  }
  cap(k, R, S)
  return { A, B, C, D, R, S }
}

/** Four walls and a flat top over a rectangle on the map, for parts that only show from above. */
export function volume(
  k: Kit,
  [west, east]: Vec2,
  [north, south]: Vec2,
  [lo, hi]: Vec2,
  finish: string,
  roof = lead
) {
  k.box((west + east) / 2, (lo + hi) / 2, (north + south) / 2, east - west, hi - lo, south - north, finish)
  sheet(
    k,
    [
      [west, hi + 0.01, south],
      [east, hi + 0.01, south],
      [east, hi + 0.01, north],
      [west, hi + 0.01, north],
    ],
    roof
  )
}
