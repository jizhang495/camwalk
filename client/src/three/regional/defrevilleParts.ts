import type { Vec2 } from '../../geo'
import { sashWindow } from '../blocks/sashWindow'
import { terrain, type Kit } from '../kit'
import { leafCard } from '../plants'
import { coat, dim, face, flat, panel, sheet, type Coat, type Point } from './homeFinish'
import { onFacet, paintWall, type Hole } from './homeFronts'
import { clip } from './homePlan'
import { arch, black, ring, smallSash, type Hole as Arched } from './tenisonMasonry'

// Brickwork, roofs, stacks and white joinery of the corner villas on De
// Freville Avenue. A plan runs along the front (u, from the left seen from the
// avenue) and into the plot (v), so a point on the map lies at (u, y, -v).
// Colours are read from photographs and pass through the finishes of the house
// kit, which keeps these houses in tone with the terraces next to them.

export const white = '#eeece4'
const lead = '#a3a7a8',
  leadDark = '#777c7f'
const both = [-1, 1]
export { black, coat, dim, flat, onFacet, panel, sheet, type Coat, type Point }

/** Draw a wall from a to b, left to right seen from outside. X starts at a and +Z faces out. */
export function on(k: Kit, [u, v]: Vec2, [s, t]: Vec2, paint: (length: number) => void) {
  k.at(u, 0, -v, Math.atan2(t - v, s - u), () => paint(Math.hypot(s - u, t - v)))
}

const minus = (a: Point, b: Point): Point => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const cross = (a: Point, b: Point): Point => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
]
const dot = (a: Point, b: Point) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = (a: Point): Point => {
  const l = Math.hypot(...a)
  return [a[0] / l, a[1] / l, a[2] / l]
}
/** A sloping plane. It always faces up, and its courses run level. */
export function slope(k: Kit, points: Point[], paint: Coat) {
  let n: Point = [0, 0, 0]
  for (let i = 2; i < points.length; i++) {
    const c = cross(minus(points[i - 1], points[0]), minus(points[i], points[0]))
    n = [n[0] + c[0], n[1] + c[1], n[2] + c[2]]
  }
  if (Math.hypot(...n) < 1e-6) return
  n = unit(n)
  const up = n[1] < 0 ? points.slice().reverse() : points
  if (n[1] < 0) n = [-n[0], -n[1], -n[2]]
  const along = n[1] > 0.9999 ? ([1, 0, 0] as Point) : unit(cross([0, 1, 0], n))
  const rise = cross(n, along)
  const flatRing = up.map((p): Vec2 => [dot(p, along), dot(p, rise)])
  const foot = Math.min(...flatRing.map((p) => p[1])),
    top = Math.max(...flatRing.map((p) => p[1]))
  // A long slope takes the scan in lengths of whole courses.
  const bands = Math.max(1, Math.ceil((top - foot) / (courses / paint.scale) - 1e-6))
  for (let i = 0; i < bands; i++) {
    const low = foot + (i * courses) / paint.scale
    let part = flatRing
    if (i) part = clip(part, [0, 1, -low])
    if (i < bands - 1) part = clip(part, [0, -1, low + courses / paint.scale])
    if (part.length < 3) continue
    const out = dot(up[0], n)
    face(
      k,
      part.map(([a, b]): Point => [0, 1, 2].map((m) => along[m] * a + rise[m] * b + n[m] * out) as Point),
      paint,
      part.map(([a, b]): Vec2 => [a, b - low])
    )
  }
}
/** Height of the roof scan below its pale ridge tiles: 27 courses, in metres. */
const courses = 2.797
/** A level underside. */
function soffit(k: Kit, points: Point[], tint: string) {
  const [a, b, c] = points
  const down = cross(minus(b, a), minus(c, a))[1] < 0
  const order = down ? points : points.slice().reverse()
  for (let i = 2; i < order.length; i++) k.tri(order[0], order[i - 1], order[i], tint)
}
/** A piece of ground in plan points, over the lawn. */
export function ground(k: Kit, points: Vec2[], finish: string, y = -0.014) {
  const area = points.reduce((s, [u, v], i) => {
    const [a, b] = points[(i + 1) % points.length]
    return s + u * b - v * a
  }, 0)
  const order = area > 0 ? points : points.slice().reverse()
  terrain(k, () =>
    k.convexGround(
      order.map(([u, v]): Vec2 => [u, -v]),
      y,
      finish
    )
  )
}

export type Light = {
  /** Middle, width, sill and head in the wall. */
  x: number
  w: number
  low: number
  top: number
  /** A sash with this many panes across and down each half, a blank recess or an opening left to the caller. */
  panes?: [number, number] | 'blank' | 'open'
  /** Rise of a round or segmental head. */
  rise?: number
  head?: 'stone' | 'brick' | 'none'
  deep?: number
}
export type Look = { brick: Coat; red: Coat; stone: string; frame?: string }

/** Brick between a round head and the square corners over it. */
export function spandrels(k: Kit, hole: Arched, paint: Coat, deep: number) {
  const line = ring(hole).slice(2)
  const half = hole.w / 2,
    middle = Math.floor(line.length / 2)
  const fill = (corner: Vec2, a: Vec2, b: Vec2) =>
    face(
      k,
      [corner, a, b].map(([x, y]): Point => [x, y, 0]),
      paint,
      [corner, a, b]
    )
  for (let i = 1; i < line.length; i++) {
    const right = i <= middle
    fill([hole.x + (right ? half : -half), hole.head], line[i], line[i - 1])
    const [a, b] = [line[i - 1], line[i]]
    const shade = { ...paint, gain: paint.gain * 0.6 }
    face(
      k,
      [
        [...a, 0],
        [...b, 0],
        [...b, -deep],
        [...a, -deep],
      ],
      shade,
      [
        [0, a[0]],
        [0, b[0]],
        [deep, b[0]],
        [deep, a[0]],
      ]
    )
  }
}
/** Glass and frame which follow a round head. */
export function archedSash(k: Kit, hole: Arched, z: number, frame: string, across = 1, rail = true) {
  const { x, w, sill, head, rise = 0 } = hole
  const outer = ring(hole),
    t = 0.055
  const inner = ring({ x, w: w - 2 * t, sill: sill + t, head: head - t, rise: Math.max(0.02, rise - 0.03) })
  const fan = (line: Vec2[], depth: number, tint: string) => {
    for (let i = 2; i < line.length; i++)
      k.tri([...line[0], depth], [...line[i - 1], depth], [...line[i], depth], tint)
  }
  fan(outer, z, frame)
  fan(inner, z + 0.012, 'glass:#354153')
  const top = (u: number) => {
    const r = (w - 2 * t) ** 2 / 8 / Math.max(0.02, rise - 0.03) + Math.max(0.02, rise - 0.03) / 2
    return head - t - r + Math.sqrt(Math.max(0, r * r - (u - x) ** 2))
  }
  if (rail) k.box(x, (sill + head) / 2, z + 0.03, w - 2 * t, 0.055, 0.05, frame)
  for (let i = 1; i < across; i++) {
    const u = x + (i / across - 0.5) * (w - 2 * t)
    k.box(u, (sill + top(u)) / 2, z + 0.022, 0.05, top(u) - sill, 0.036, frame)
  }
}

/** The top of a wall cut at its valleys, so that every piece is convex. */
function humps(line: Vec2[]) {
  const parts: Vec2[][] = [[line[0]]]
  for (let i = 1; i < line.length; i++) {
    parts.at(-1)!.push(line[i])
    const next = line[i + 1]
    if (!next) break
    const [a, b] = [line[i - 1], line[i]]
    const turn = (b[0] - a[0]) * (next[1] - b[1]) - (b[1] - a[1]) * (next[0] - b[0])
    if (turn > 1e-6) parts.push([b])
  }
  return parts
}

/** A brick wall with recessed windows, their heads and their sills. */
export function wall(
  k: Kit,
  a: Vec2,
  b: Vec2,
  tops: number | Vec2[],
  look: Look,
  {
    base = -0.16,
    lights = [] as Light[],
    more,
  }: { base?: number; lights?: Light[]; more?: (w: number) => void } = {}
) {
  on(k, a, b, (w) => {
    const { brick, red, stone, frame = white } = look
    const phase = a[0] + a[1] * 0.7
    const holes = lights.map(
      ({ x, w, low, top, deep = 0.1 }): Hole => ({ kind: 'window', x, w, low, top, deep, lights: 1 })
    )
    // The level part first, then each gable on its own.
    const line: Vec2[] =
      typeof tops === 'number'
        ? [
            [0, tops],
            [w, tops],
          ]
        : tops
    const level = Math.min(...line.map((p) => p[1]))
    const paint = () => brick
    paintWall(k, {
      w,
      base,
      tops: [
        [0, level],
        [w, level],
      ],
      holes,
      paint,
      phase,
    })
    for (const part of humps(line)) {
      const [from, to] = [part[0][0], part.at(-1)![0]]
      if (to - from < 1e-3 || Math.max(...part.map((p) => p[1])) - level < 0.005) continue
      k.at(from, 0, 0, 0, () =>
        paintWall(k, {
          w: to - from,
          base: level,
          tops: part.map(([x, y]) => [x - from, y]),
          holes: holes
            .filter((h) => h.x > from && h.x < to && h.top > level)
            .map((h) => ({ ...h, x: h.x - from })),
          paint,
          phase: phase + from,
        })
      )
    }
    for (const { x, w, low, top, panes = [1, 1], rise = 0, head = 'stone', deep = 0.1 } of lights) {
      const hole: Arched = { x, w, sill: low, head: top, rise }
      if (rise) spandrels(k, hole, { ...brick }, deep)
      if (panes === 'open') continue
      if (panes === 'blank') sheet(k, x - w / 2, x + w / 2, low, top, -deep, '#2f3338')
      else if (rise > 0.2) archedSash(k, hole, -deep, frame, panes[0])
      else if (panes[1] > 1)
        smallSash(k, { x, w, sill: low, head: top }, -deep, panes[0], panes[1], frame, 0.028)
      else sashWindow(k, x, (low + top) / 2, -deep, w, top - low, panes[0] as 1 | 2 | 3, frame)
      if (rise) arch(k, hole, 0.215, red.tint)
      else if (head === 'brick') brickHead(k, x, top, w, red)
      else if (head === 'stone') k.box(x, top + 0.1, 0.012, w + 0.24, 0.2, 0.05, stone)
      k.box(x, low - 0.045, 0.03, w + 0.2, 0.09, 0.17, stone)
    }
    more?.(w)
  })
}
/** Soldier bricks over an opening, a little higher in the middle. */
export function brickHead(k: Kit, x: number, y: number, w: number, red: Coat, z = 0.012) {
  const [l, r] = [x - w / 2 - 0.1, x + w / 2 + 0.1]
  const line: Vec2[] = [
    [l, y],
    [r, y],
    [r + 0.02, y + 0.2],
    [x, y + 0.27],
    [l - 0.02, y + 0.2],
  ]
  // The courses stand on end.
  face(
    k,
    line.map(([u, v]): Point => [u, v, z]),
    red,
    line.map(([u, v]) => [v, u])
  )
  k.box(x, y + 0.005, z / 2 - 0.05, w, 0.012, 0.1, red.tint)
}

/** Red courses along a wall, left out at the openings given as from and to. */
export function course(k: Kit, w: number, y: number, h: number, red: Coat, gaps: Vec2[] = [], z = 0.012) {
  let from = 0
  for (const [a, b] of [...gaps].sort((p, q) => p[0] - q[0]).concat([[w, w]])) {
    if (a - from > 0.02) panel(k, from, a, y, y + h, z, red)
    from = Math.max(from, b)
  }
}
/** Two red courses with a row of bricks on their corners between them. */
export function dentilCourse(k: Kit, w: number, y: number, red: Coat, gaps: Vec2[] = []) {
  course(k, w, y, 0.08, red, gaps)
  course(k, w, y + 0.2, 0.08, red, gaps)
  const n = Math.round(w / 0.24)
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) * w) / n
    if (!gaps.some(([a, b]) => x > a - 0.05 && x < b + 0.05))
      k.box(x, y + 0.14, 0.004, 0.11, 0.12, 0.03, red.tint)
  }
}

/** A brick mass from the plan, closed at the top. */
export function block(k: Kit, [u0, u1]: Vec2, [v0, v1]: Vec2, [y0, y1]: Vec2, paint: Coat, lid = paint) {
  const corners: Vec2[] = [
    [u0, v0],
    [u1, v0],
    [u1, v1],
    [u0, v1],
  ]
  corners.forEach((a, i) =>
    on(k, a, corners[(i + 1) % 4], (w) => panel(k, 0, w, y0, y1, 0, paint, a[0] + a[1]))
  )
  slope(
    k,
    corners.map(([u, v]): Point => [u, y1, -v]),
    lid
  )
}

/** Clay pot on a stack. */
export function pot(k: Kit, u: number, y: number, v: number, high: number, tint: string, ribbed = false) {
  k.cyl(u, y + high / 2, -v, 0.095, 0.12, high, tint, 10)
  k.cyl(u, y + high - 0.03, -v, 0.12, 0.12, 0.06, tint, 10)
  if (ribbed)
    for (let i = 0; i < 4; i++) k.cyl(u, y + high * 0.55 + i * 0.08, -v, 0.125, 0.125, 0.035, tint, 10)
  k.cyl(u, y + high + 0.001, -v, 0.075, 0.075, 0.004, '#1d1a19', 10)
}

export type Stack = {
  u: Vec2
  v: Vec2
  foot: number
  /** Top of the brickwork without the pots. */
  top: number
  brick: Coat
  red?: Coat
  /** Heights of red courses on the shaft. */
  bands?: number[]
  /** How far the head steps out. Zero leaves a plain slab on top. */
  flare?: number
  pots: number
  rows?: number
  tint?: string
  high?: number
  ribbed?: boolean
}
/** A tall stack with a stepped head and its pots. */
export function stack(k: Kit, s: Stack) {
  const { u, v, foot, top, brick, red = brick, bands = [], flare = 0.16 } = s
  const grown = (by: number): [Vec2, Vec2] => [
    [u[0] - by, u[1] + by],
    [v[0] - by, v[1] + by],
  ]
  const neck = flare ? top - 0.72 : top - 0.09
  block(k, u, v, [foot, neck], brick)
  if (flare) {
    // Courses step out to the widest one, then a splayed cap steps in again.
    const steps = 4
    for (let i = 0; i < steps; i++)
      block(
        k,
        ...grown((flare * (i + 1)) / steps),
        [neck + i * 0.09 - 0.001, neck + (i + 1) * 0.09],
        i % 2 ? red : brick
      )
    block(k, ...grown(flare), [neck + 0.36, neck + 0.5], brick)
    const low = grown(flare),
      high = grown(0.02)
    const at = ([us, vs]: [Vec2, Vec2], y: number): Point[] => [
      [us[0], y, -vs[0]],
      [us[1], y, -vs[0]],
      [us[1], y, -vs[1]],
      [us[0], y, -vs[1]],
    ]
    const [a, b] = [at(low, neck + 0.5), at(high, top)]
    const cap = { ...brick, gain: brick.gain * 0.72 }
    for (let i = 0; i < 4; i++) slope(k, [a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i]], cap)
    slope(k, b, cap)
  } else block(k, ...grown(0.05), [neck, top], { ...brick, gain: brick.gain * 0.7 })
  for (const y of bands) block(k, ...grown(0.008), [y, y + 0.075], red)
  const { pots, rows = 1, tint = '#a5452f', high = 0.62, ribbed } = s
  const long = u[1] - u[0] > v[1] - v[0]
  const each = Math.ceil(pots / rows)
  for (let i = 0; i < pots; i++) {
    const row = Math.floor(i / each),
      j = i % each
    const a = (j + 0.5) / each,
      b = (row + 0.5) / rows
    const at = (r: Vec2, t: number) => r[0] + (r[1] - r[0]) * t
    pot(k, at(u, long ? a : b), top - 0.02, at(v, long ? b : a), high * (i % 3 ? 1 : 1.1), tint, ribbed)
  }
}

/** Pierced crest of red clay along a level ridge. */
export function crest(k: Kit, a: Point, b: Point, tint: string) {
  const long = Math.hypot(b[0] - a[0], b[2] - a[2])
  if (long < 0.3) return
  k.at((a[0] + b[0]) / 2, a[1], (a[2] + b[2]) / 2, Math.atan2(a[2] - b[2], b[0] - a[0]), () => {
    // Two leaves of the ridge tile, then the row of loops on top of it.
    for (const s of both) k.box(0, -0.035, s * 0.075, long, 0.03, 0.17, tint, s * 0.72)
    k.box(0, 0.05, 0, long, 0.05, 0.05, tint)
    const n = Math.max(2, Math.round(long / 0.17)),
      pitch = long / n
    for (let i = 0; i <= n; i++) k.box((i / n - 0.5) * long, 0.105, 0, 0.042, 0.075, 0.034, tint)
    for (let i = 0; i < n; i++)
      for (const s of both)
        k.box(
          ((i + 0.5) / n - 0.5) * long + s * pitch * 0.23,
          0.155,
          0,
          pitch * 0.54,
          0.034,
          0.034,
          tint,
          0,
          0,
          -s * 0.42
        )
  })
}
/** Turned finial at the end of a ridge. */
export function finial(k: Kit, u: number, y: number, v: number, tint: string) {
  k.box(u, y + 0.03, -v, 0.17, 0.16, 0.17, tint)
  k.cyl(u, y + 0.24, -v, 0.035, 0.06, 0.3, tint, 8)
  k.ball(u, y + 0.4, -v, 0.075, 0.07, 0.075, tint)
  k.cyl(u, y + 0.52, -v, 0.01, 0.035, 0.16, tint, 8)
}

type End = 'gable' | 'hip' | 'plain'
export type Roof = {
  /** Outside faces of the walls below. */
  u: Vec2
  v: Vec2
  /** Direction of the ridge. */
  along: 'u' | 'v'
  /** Height at the walls beside the ridge, one figure for both or low side first. */
  eaves: number | Vec2
  ridge: number
  /** Place of the ridge across the range. The middle by default. */
  at?: number
  /** A gable has an overhang and boards, a plain end stops inside another part. */
  ends: [End, End]
  /** Overhang beside the ridge. A side without one stops at the wall and has no gutter. */
  over?: number | Vec2
  verge?: number
  /** Distance from a hipped end to the end of the ridge. */
  hip?: number
  cover: Coat
  crest?: string
  /** Colour of the boards on the gables, and of the gutters. */
  board?: string
  gutter?: string | false
}
/** A pitched roof over a rectangle. Ranges may run into each other: what lies inside is out of sight. */
export function roof(k: Kit, r: Roof) {
  const { along, ridge, ends, verge = 0.24, cover, board = white, gutter = black } = r
  const over: Vec2 = Array.isArray(r.over) ? r.over : [r.over ?? 0.24, r.over ?? 0.24]
  const [s, t] = along === 'u' ? [r.u, r.v] : [r.v, r.u]
  const eaves: Vec2 = typeof r.eaves === 'number' ? [r.eaves, r.eaves] : r.eaves
  const middle = r.at ?? (t[0] + t[1]) / 2
  const P = (a: number, b: number, y: number): Point => (along === 'u' ? [a, y, -b] : [b, y, -a])
  const pitch = both.map((_, i) => (ridge - eaves[i]) / Math.abs(middle - t[i]))
  const edge = both.map((d, i): Vec2 => [t[i] + d * over[i], eaves[i] - over[i] * pitch[i]])
  const hip = r.hip ?? (t[1] - t[0]) / 2
  const stop = ends.map((e, i) => s[i] + both[i] * (e === 'gable' ? verge : e === 'hip' ? 0.24 : 0))
  const top = ends.map((e, i) => (e === 'hip' ? s[i] - both[i] * hip : stop[i]))
  for (const i of [0, 1])
    slope(
      k,
      [P(stop[0], ...edge[i]), P(stop[1], ...edge[i]), P(top[1], middle, ridge), P(top[0], middle, ridge)],
      cover
    )
  ends.forEach((e, i) => {
    if (e === 'hip') slope(k, [P(stop[i], ...edge[0]), P(stop[i], ...edge[1]), P(top[i], middle, ridge)], cover)
  })
  // Boarded eaves with a gutter in front of them.
  const run = ends.map((e, i) => (e === 'gable' ? s[i] : stop[i]))
  for (const i of [0, 1]) {
    if (over[i] <= 0) continue
    const [b, y] = edge[i]
    soffit(k, [P(run[0], b, y), P(run[1], b, y), P(run[1], t[i], y), P(run[0], t[i], y)], dim(board, 0.62))
    if (!gutter) continue
    const long = Math.abs(run[1] - run[0]),
      [x, , z] = P((run[0] + run[1]) / 2, b + both[i] * 0.045, 0)
    k.box(x, y - 0.015, z, along === 'u' ? long : 0.11, 0.1, along === 'u' ? 0.11 : long, gutter)
    k.box(x, y - 0.075, z, along === 'u' ? long : 0.07, 0.05, along === 'u' ? 0.07 : long, gutter)
  }
  ends.forEach((e, i) => {
    const d = both[i]
    if (e === 'hip') {
      const y = edge[0][1]
      soffit(
        k,
        [P(stop[i], edge[0][0], y), P(stop[i], edge[1][0], y), P(s[i], edge[1][0], y), P(s[i], edge[0][0], y)],
        dim(board, 0.62)
      )
      if (!gutter) return
      const long = edge[1][0] - edge[0][0],
        [x, , z] = P(stop[i] + d * 0.045, (edge[0][0] + edge[1][0]) / 2, 0)
      k.box(x, y - 0.015, z, along === 'u' ? 0.11 : long + 0.2, 0.1, along === 'u' ? long + 0.2 : 0.11, gutter)
      return
    }
    if (e !== 'gable') return
    // Seen from outside, X runs from one eave to the other.
    const first = (along === 'v') === (i === 0) ? 0 : 1
    const at = (b: number, a: number): Vec2 => (along === 'u' ? [a, b] : [b, a])
    on(k, at(edge[first][0], stop[i]), at(edge[1 - first][0], stop[i]), (w) => {
      const x = Math.abs(middle - edge[first][0])
      boards(k, [0, edge[first][1]], [x, ridge], [w, edge[1 - first][1]], verge, board)
    })
  })
  if (!r.crest) return
  crest(k, P(top[0], middle, ridge + 0.035), P(top[1], middle, ridge + 0.035), r.crest)
  ends.forEach((e, i) => {
    const [u, , z] = P(top[i] - both[i] * 0.06, middle, 0)
    if (e === 'gable') finial(k, u, ridge + 0.03, -z, r.crest!)
    if (e === 'hip')
      for (const j of [0, 1])
        k.rod(...P(stop[i], ...edge[j]), ...P(top[i], middle, ridge + 0.02), 0.055, r.crest!, 5)
  })
}
/** Barge boards down both slopes, with the underside of the tiles behind them. */
function boards(k: Kit, low: Vec2, top: Vec2, end: Vec2, deep: number, tint: string) {
  for (const [a, b] of [
    [low, top],
    [top, end],
  ]) {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]),
      turn = Math.atan2(b[1] - a[1], b[0] - a[0])
    const [x, y] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    const put = (drop: number, z: number, h: number, d: number, paint: string) =>
      k.box(x + Math.sin(turn) * drop, y - Math.cos(turn) * drop, z, l, h, d, paint, 0, 0, turn)
    put(0.13, -0.03, 0.24, 0.045, tint)
    put(0.045, 0, 0.07, 0.07, tint)
    put(0.05, -deep / 2 - 0.02, 0.03, deep, dim(tint, 0.7))
  }
}

/** Strips of lead on both sides of a valley. `a` and `b` point level along the two slopes. */
export function valley(k: Kit, p: Point, q: Point, a: Vec2, b: Vec2, wide = 0.15, tint = lead) {
  for (const [u, v] of [a, b]) {
    const lift = (m: Point, by: number): Point => [m[0] + u * by, m[1] + 0.018, m[2] - v * by]
    slope(k, [lift(p, 0), lift(p, wide), lift(q, wide), lift(q, 0)], flat(tint))
  }
}
export function rooflight(
  k: Kit,
  u: number,
  y: number,
  v: number,
  turn: number,
  pitch: number,
  w = 0.6,
  h = 0.9
) {
  k.at(u, y, -v, turn, () => {
    k.box(0, 0.03, 0, w, 0.07, h, '#3b3d40', pitch)
    k.box(0, 0.055, 0.01, w - 0.13, 0.05, h - 0.15, 'glass:#8297a1', pitch)
  })
}

// Bays. Each is a line of points along a wall: x along it, then the distance from it.
/** Three sides of a splayed bay. */
export const splay = (x: number, half: number, front: number, out: number): Vec2[] => [
  [x - half, 0],
  [x - front, out],
  [x + front, out],
  [x + half, 0],
]
/** The same line further out. */
export function spread(line: Vec2[], by: number): Vec2[] {
  const mid = (line[0][0] + line.at(-1)![0]) / 2
  return line.map(([x, out], i) => {
    const end = i === 0 || i === line.length - 1
    return [x + Math.sign(x - mid) * by * (end ? 1.2 : 0.75), end ? 0 : out + by]
  })
}
export function sides(k: Kit, line: Vec2[], paint: (length: number, side: number) => void) {
  for (let i = 1; i < line.length; i++) onFacet(k, line[i - 1], line[i], (l) => paint(l, i - 1))
}
/** Slates between two lines round a bay. */
export function skirt(k: Kit, low: Vec2[], y: number, high: Vec2[], top: number, cover: Coat) {
  for (let i = 1; i < low.length; i++) {
    const [a, b, c, d] = [low[i - 1], low[i], high[i], high[i - 1]]
    slope(
      k,
      [
        [a[0], y, a[1]],
        [b[0], y, b[1]],
        [c[0], top, c[1]],
        [d[0], top, d[1]],
      ],
      cover
    )
  }
}
/** Level lid or underside of a bay. */
export function lid(k: Kit, line: Vec2[], y: number, tint: string, down = false) {
  const points = line.map(([x, z]): Point => [x, y, z])
  if (down) soffit(k, points, tint)
  else slope(k, points, flat(tint))
}
/** Moulding round a bay. It stands out by `z` and laps over the corners. */
export function rim(k: Kit, l: number, low: number, high: number, z: number, tint: string) {
  k.box(l / 2, (low + high) / 2, z / 2 - 0.04, l + z * 0.9, high - low, z + 0.08, tint)
}
/**
 * Timber window which fills one side of a bay: posts, a transom and panes. `small` gives
 * the panes across each top light.
 */
export function mullioned(
  k: Kit,
  l: number,
  low: number,
  top: number,
  lights: number,
  { transom = 0.72, frame = white, small = 1, glass = 'glass:#3a4652', post = 0.075 } = {}
) {
  const h = top - low,
    y = (low + top) / 2
  sheet(k, 0, l, low, top, -0.06, glass)
  const bar = transom ? low + h * transom : top
  k.box(l / 2, top - 0.045, -0.02, l, 0.09, 0.09, frame)
  k.box(l / 2, low + 0.04, -0.015, l, 0.08, 0.1, frame)
  if (transom) k.box(l / 2, bar, -0.02, l, 0.065, 0.085, frame)
  for (let i = 0; i <= lights; i++) {
    const x = (l * i) / lights
    const edge = i === 0 || i === lights
    k.box(edge ? x + (i ? -1 : 1) * post * 0.4 : x, y, -0.012, edge ? post * 1.25 : post, h, 0.1, frame)
    if (i === lights) break
    // Sash inside each light.
    const mid = x + l / lights / 2,
      w = l / lights - post
    for (const s of both)
      k.box(mid + s * (w / 2 - 0.016), (low + bar) / 2, -0.045, 0.034, bar - low, 0.035, frame)
    for (let j = 1; j < small; j++)
      k.box(mid + (j / small - 0.5) * w, (bar + top) / 2, -0.045, 0.02, top - bar, 0.03, frame)
  }
  if (small > 1) k.box(l / 2, (bar + top) / 2, -0.045, l, 0.02, 0.03, frame)
}
/** Dark cap of lead, for the flat top of a porch. */
export const leadRoof = flat(leadDark)

/** One storey of a masonry bay: sashes between piers, each set back behind the stone. */
export function stoneLights(
  k: Kit,
  l: number,
  low: number,
  top: number,
  lights: number,
  {
    stone = white,
    pier = 0.2,
    middle = 0.2,
    panes = [1, 1],
    frame = white,
    deep = 0.12,
  }: {
    stone?: string
    pier?: number
    middle?: number
    panes?: [number, number]
    frame?: string
    deep?: number
  } = {}
) {
  const h = top - low,
    y = (low + top) / 2
  const each = (l - 2 * pier - (lights - 1) * middle) / lights
  for (let i = 0; i < lights; i++) {
    const x = pier + each / 2 + i * (each + middle)
    if (panes[1] > 1)
      smallSash(k, { x, w: each, sill: low, head: top }, -deep, panes[0], panes[1], frame, 0.028)
    else sashWindow(k, x, y, -deep, each, h, panes[0] as 1 | 2 | 3, frame)
  }
  for (let i = 0; i <= lights; i++) {
    const edge = i === 0 || i === lights
    const w = edge ? pier : middle
    const x = i === 0 ? w / 2 : i === lights ? l - w / 2 : pier + i * each + (i - 0.5) * middle
    k.box(x, y, -deep / 2, w, h, deep, stone)
  }
}
/** Leaves climbing a wall along a line of points. They stand out from its face. */
export function creeper(
  k: Kit,
  line: Vec2[],
  wide: number,
  count: number,
  tints: string[],
  size = 0.34,
  z = 0.05
) {
  const lengths = line.slice(1).map((b, i) => Math.hypot(b[0] - line[i][0], b[1] - line[i][1]))
  const total = lengths.reduce((s, l) => s + l, 0)
  for (let i = 0; i < count; i++) {
    let run = ((i + 0.5) / count) * total,
      j = 0
    while (j < lengths.length - 1 && run > lengths[j]) run -= lengths[j++]
    const [a, b] = [line[j], line[j + 1]],
      t = Math.min(1, run / lengths[j])
    // Golden steps spread the leaves without a visible pattern.
    const across = ((i * 0.618) % 1) - 0.5,
      turn = ((i * 0.7549) % 1) * 5 - 2.5,
      long = size * (0.7 + ((i * 0.5698) % 1) * 0.6)
    const x = a[0] + (b[0] - a[0]) * t + across * wide,
      y = a[1] + (b[1] - a[1]) * t + (((i * 0.8191) % 1) - 0.5) * wide
    const [c, s] = [Math.cos(turn), Math.sin(turn)],
      out = 0.1 + ((i * 0.3371) % 1) * 0.16
    leafCard(
      k,
      (u, v) => [
        x + s * v * long + c * u * long * 0.2,
        y + c * v * long - s * u * long * 0.2,
        z + out * (0.3 + 0.9 * v),
      ],
      tints[i % tints.length],
      [0.6, 1]
    )
  }
}

/** Dense leaves in front of a dark layer which hides the wall between them. */
export function climber(
  k: Kit,
  line: Vec2[],
  wide: number,
  count: number,
  tints: string[],
  size: number,
  z = 0.05
) {
  creeper(
    k,
    line,
    wide * 0.92,
    Math.round(count * 0.8),
    ['#3f5a2a', '#36502a', '#496531'],
    size * 1.7,
    z - 0.03
  )
  creeper(k, line, wide, count * 2, tints, size, z + 0.06)
}

/** Slated turret over a bay. Its back points, `back` behind the wall, end inside the main roof. */
export function turret(
  k: Kit,
  line: Vec2[],
  y: number,
  [x, top, z]: Point,
  back: number,
  cover: Coat,
  { crest = '', gutter = black, tip = true }: { crest?: string; gutter?: string; tip?: boolean } = {}
) {
  const last = line.length - 1
  const ring: Vec2[] = [[line[0][0], -back], ...line, [line[last][0], -back]]
  for (let i = 1; i < ring.length; i++) {
    const [a, b] = [ring[i - 1], ring[i]]
    slope(
      k,
      [
        [a[0], y, a[1]],
        [b[0], y, b[1]],
        [x, top, z],
      ],
      cover
    )
    if (crest) k.rod(b[0], y + 0.02, b[1], x, top + 0.02, z, 0.045, crest, 5)
  }
  lid(k, line, y - 0.03, dim(white, 0.66), true)
  sides(k, line, (l) => k.box(l / 2, y - 0.02, 0, l + 0.05, 0.1, 0.1, gutter))
  if (crest && tip) finial(k, x, top - 0.05, -z, crest)
}

type StoneBay = {
  /** Middle and half the width at the wall. */
  x: number
  half?: number
  front?: number
  out?: number
  look: Look
  /** Sill and head on both floors. */
  low?: [Vec2, Vec2]
  /** Top of the cornice. */
  top: number
  /** Red panels between the floors, as at Nos. 71 and 73. */
  panels?: boolean
  /** Stone between the floors instead of brick. */
  apron?: Coat
}
/**
 * Two-storey canted bay with stone piers and brick between the floors, as built all along
 * the avenue. Returns its line, so the caller can roof it.
 */
export function stoneBay(k: Kit, b: StoneBay): Vec2[] {
  const { x, half = 1.6, front = 0.96, out = 0.75, look, top, panels = true, apron = look.brick } = b
  const [[a0, a1], [b0, b1]] = b.low ?? [
    [0.86, 2.86],
    [4.3, 5.95],
  ]
  const { brick, red, stone } = look
  const line = splay(x, half, front, out)
  sides(k, line, (l, i) => {
    const lights = i === 1 ? 2 : 1,
      about = { stone, pier: 0.18, middle: 0.18 }
    panel(k, 0, l, -0.16, a0 - 0.14, 0, brick)
    rim(k, l, a0 - 0.14, a0, 0.08, stone)
    stoneLights(k, l, a0, a1, lights, about)
    panel(k, 0, l, a1, a1 + 0.24, 0, flat(stone))
    rim(k, l, a1 + 0.22, a1 + 0.38, 0.12, stone)
    panel(k, 0, l, a1 + 0.38, b0 - 0.13, 0, apron)
    if (panels) {
      const mid = (a1 + 0.25 + b0) / 2,
        w = l * (i === 1 ? 0.62 : 0.5)
      k.box(l / 2, mid, 0.006, w, 0.34, 0.03, '#744436')
      k.box(l / 2, mid, 0.014, w - 0.08, 0.26, 0.03, red.tint)
    }
    rim(k, l, b0 - 0.13, b0, 0.09, stone)
    stoneLights(k, l, b0, b1, lights, about)
    panel(k, 0, l, b1, top - 0.2, 0, flat(stone))
    rim(k, l, top - 0.22, top - 0.12, 0.07, stone)
    rim(k, l, top - 0.12, top, 0.15, stone)
  })
  return line
}
/** Bricks toothed into the corner of a wall. `side` points from the corner into the wall. */
export function quoins(k: Kit, x: number, side: number, low: number, high: number, red: Coat) {
  const n = Math.round((high - low) / 0.3),
    h = (high - low) / n
  for (let i = 0; i < n; i++) {
    const w = i % 2 ? 0.24 : 0.46
    const [a, b] = side > 0 ? [x, x + w] : [x - w, x]
    panel(k, a, b, low + i * h, low + (i + 1) * h, 0.006, red)
  }
}
