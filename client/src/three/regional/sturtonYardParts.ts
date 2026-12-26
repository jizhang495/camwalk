import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { onEdge, opening, pipe, ridge, slope, verge, wall, type Opening, type Site } from './gwydirParts'
import { coat, dim, face, shaded, sheet, type Coat, type Point } from './homeFinish'
import { corner, floor, turn, yard } from './sturtonYardPlan'

// Painted brick ranges, dormers and yard doors of The Courtyard, 11 to 21
// Sturton Street. Every model draws in the frame of sturtonYardPlan.ts and
// from one ground floor, so walls and roofs run on over the party lines.
//
// Seen on: photographs of the refurbished yard in the letting brochure of
// 20 May 2025, https://assets.savills.com/properties/GB0405L193320/b34b931e10acc1eeee026bc42e217322-the-courtyard-sturton-street.pdf
// and in https://assets.savills.com/properties/GB0405L193320/b8e501e609a8c1315697b8b20c05e096-the-courtyard-sturton-street.pdf (undated),
// and the entrance on 12 September 2021 at
// https://capturingcambridge.org/sturton-town/sturton-street/17-sturton-street/
// Heights follow these pictures and the 2019 survey to about 0.1 m.
export const white = coat('painted:#d6dbdc'),
  plinth = coat('painted:#3a4a54'),
  newSlate = coat('slate:#4a4f57'),
  oldTile = coat('concrete:#61574c')
export const joinery = '#323e46',
  steel = '#b4babd',
  black = '#202427',
  boards = '#262b2f',
  fence = '#465b67',
  leadGrey = '#a4a9ab'

/** Paint in the frame of the yard, above its common ground floor. */
export function inYard(k: Kit, site: Feature, paint: (s: Site) => void) {
  const street = k.scope === 'district'
  const [c, n] = [Math.cos(turn), Math.sin(turn)]
  const map = (u: number, v: number) => yard(u, v)
  const local = ([x, z]: Vec2): Vec2 => {
    const [a, b] = [x - corner[0], z - corner[1]]
    return [a * c - b * n, a * n + b * c]
  }
  const s: Site = {
    site,
    ring: site.points.map((p) => local(p)),
    width: 0,
    map,
    local,
    grade: (u, v) => (street ? walkHeight(...map(u, v)) - floor : 0),
    foot: (p, q) => (street ? wallFooting(map(...p), map(...q), floor, -0.16) : -0.02),
  }
  k.at(corner[0], street ? floor - foundationLevel(site) : 0, corner[1], turn, () => paint(s))
}

export type Side = 'north' | 'east' | 'south' | 'west'
/** Straight wall which faces one side of the yard, between two values of U or V. */
export type Run = {
  side: Side
  line: number | Vec2
  from: number
  to: number
  /** Ends from left to right, seen from outside. */
  p: Vec2
  q: Vec2
  /** Distance from P of a place given in U or V. */
  x: (at: number) => number
}
/** `line` is the other coordinate, or its values at both ends where the wall is not quite square. */
export function run(side: Side, line: number | Vec2, from: number, to: number): Run {
  const [a, b] = typeof line === 'number' ? [line, line] : line
  const along = side === 'north' || side === 'south'
  const start: Vec2 = along ? [from, a] : [a, from],
    end: Vec2 = along ? [to, b] : [b, to]
  const forward = side === 'south' || side === 'west'
  const stretch = Math.hypot(1, (b - a) / (to - from))
  return {
    side,
    line,
    from,
    to,
    p: forward ? start : end,
    q: forward ? end : start,
    x: (at) => stretch * (forward ? at - from : to - at),
  }
}
function part(r: Run, from: number, to: number) {
  if (from === r.from && to === r.to) return r
  const [a, b] = typeof r.line === 'number' ? [r.line, r.line] : r.line
  const at = (c: number) => a + ((b - a) * (c - r.from)) / (r.to - r.from)
  return run(r.side, [at(from), at(to)], from, to)
}

/** Opening in a wall, placed by U or V, with what fills it. */
export type Item = {
  from: number
  to: number
  /** Height of the sill. Doors without one stand on the ground outside. */
  low?: number
  top: number
  deep?: number
  /** Rise of a segmental head inside `top`. */
  arch?: number
  paint: (k: Kit, o: Opening, wall: Coat) => void
}
export type Dormer = {
  at: number
  /** Half the width of the wall below the gable. */
  half: number
  /** Half the span of the roof, height of the ridge and of the feet of the boards. */
  reach: number
  apex: number
  foot: number
  out?: number
  tile: Coat
  /** Lowest black board in the gable. */
  boarded?: number
  /** Metres which the roof runs on under the main slopes. */
  bury?: number
}
/** Eaves above the floor, rise per metre and depth of a slope. */
export type Roof = { eaves: number; rise: number; span: number }

/** Wall with its openings and dormers, and a dark plinth. */
export function front(
  k: Kit,
  s: Site,
  r: Run,
  {
    eaves,
    items = [],
    dormers = [],
    rise = 0,
    base,
    coats = [white, plinth],
    foot = 0.24,
    tops,
  }: {
    eaves: number
    items?: Item[]
    dormers?: Dormer[]
    /** Rise of the main roof behind the dormers, per metre. */
    rise?: number
    base?: number
    coats?: [Coat, Coat?]
    foot?: number
    /** Line of a gable or a sloping top, as places in U or V with their heights. */
    tops?: Vec2[]
  },
  fittings?: (x: Run['x']) => void
) {
  const [paint, dark] = coats
  const cuts = [r.from, ...dormers.flatMap((d) => [d.at - d.half, d.at + d.half]), r.to].sort((a, b) => a - b)
  for (let i = 1; i < cuts.length; i++) {
    const [from, to] = [cuts[i - 1], cuts[i]]
    if (to - from < 0.01) continue
    const piece = part(r, from, to)
    const dormer = dormers.find((d) => Math.abs(d.at - (from + to) / 2) < 0.01)
    const own = items.filter((o) => o.from > from - 0.01 && o.to < to + 0.01)
    const holes = own.map((o) => {
      const [a, b] = [piece.x(o.from), piece.x(o.to)]
      const low = o.low ?? outside(s, piece, (o.from + o.to) / 2) + 0.03
      return opening((a + b) / 2, Math.abs(b - a), low, o.top, o.deep ?? 0.1)
    })
    const width = Math.abs(piece.x(to) - piece.x(from))
    const flank = dormer && dormer.apex - (dormer.half * (dormer.apex - dormer.foot)) / dormer.reach
    wall(
      k,
      s,
      piece.p,
      piece.q,
      {
        tops: dormer
          ? [
              [0, flank! - 0.03],
              [width / 2, dormer.apex - 0.03],
              [width, flank! - 0.03],
            ]
          : tops
            ? tops.map(([at, y]): Vec2 => [piece.x(at), y]).sort((a, b) => a[0] - b[0])
            : eaves,
        bands: dark
          ? [
              [foot, dark],
              [99, paint],
            ]
          : [[99, paint]],
        ops: holes,
        phase: piece.side === 'south' || piece.side === 'west' ? from : -to,
        base,
      },
      () => {
        own.forEach((o, n) => {
          if (o.arch) haunches(k, holes[n], o.arch, paint)
          o.paint(k, holes[n], paint)
        })
        if (dormer) dormerRoof(k, s, dormer, { eaves, rise, wall: paint })
      }
    )
  }
  if (fittings) onEdge(k, r.p, r.q, () => fittings(r.x))
}
/** Ground just outside a wall, above the common floor. */
export function outside(s: Site, r: Run, at: number, out = 0.35) {
  const t = r.x(at) / Math.hypot(r.q[0] - r.p[0], r.q[1] - r.p[1])
  const [u, v] = [r.p[0] + t * (r.q[0] - r.p[0]), r.p[1] + t * (r.q[1] - r.p[1])]
  const [du, dv] = { north: [0, -1], south: [0, 1], east: [1, 0], west: [-1, 0] }[r.side]
  return s.grade(u + du * out, v + dv * out)
}

/** Brick over the shoulders of a segmental head. */
function haunches(k: Kit, { x, w, top }: Opening, rise: number, paint: Coat, z = 0) {
  const radius = (w * w) / 8 / rise + rise / 2,
    n = 5
  const arc = (i: number): Vec2 => {
    const d = (i / n - 1) * (w / 2)
    return [d, top - radius + Math.sqrt(radius * radius - d * d)]
  }
  for (const t of [-1, 1]) {
    const line = Array.from({ length: n + 1 }, (_, i) => arc(i))
    if (t > 0) line.reverse()
    const ring: Vec2[] = [[-w / 2, top], ...line].map(([d, y]): Vec2 => [x - t * d, y])
    face(
      k,
      ring.map(([a, y]): Point => [a, y, z]),
      paint,
      ring
    )
  }
}

const glass = ['#4d5e69', '#3b4851', '#5d6f79', '#465761']
/** Dark casements side by side, each leaf in its own frame. */
export function casements(
  k: Kit,
  o: Opening,
  {
    parts = 2,
    top = o.top,
    frame = joinery,
    bar,
    pane,
  }: { parts?: number; top?: number; frame?: string; bar?: number; pane?: string } = {}
) {
  const { x, w, low, deep } = o
  const z = -deep,
    h = top - low,
    y = low + h / 2,
    f = 0.055
  for (const t of [-1, 1]) {
    k.box(x + t * (w / 2 - f / 2), y, z + 0.045, f, h, 0.09, frame)
    k.box(x, y + t * (h / 2 - f / 2), z + 0.045, w - 2 * f, f, 0.09, frame)
  }
  const wide = (w - 2 * f) / parts
  for (let i = 0; i < parts; i++) {
    const c = x - w / 2 + f + (i + 0.5) * wide,
      leaf = dim(frame, 1.16),
      e = 0.045
    sheet(
      k,
      c - wide / 2,
      c + wide / 2,
      low + f,
      top - f,
      z + 0.012,
      'glass:' + (pane ?? glass[Math.abs(Math.round(x * 7 + i * 3)) % glass.length])
    )
    for (const t of [-1, 1]) {
      k.box(c + t * (wide / 2 - e / 2 - 0.004), y, z + 0.032, e, h - 2 * f, 0.04, leaf)
      k.box(c, y + t * (h / 2 - f - e / 2), z + 0.032, wide - 2 * e, e, 0.04, leaf)
    }
    if (bar) k.box(c, bar, z + 0.034, wide - 2 * e, 0.05, 0.044, leaf)
    if (i) k.box(c - wide / 2, y, z + 0.04, 0.03, h - 2 * f, 0.07, frame)
  }
}
/** Lapped black boards across part of an opening or a gable. */
export function lapped(
  k: Kit,
  x: number,
  low: number,
  top: number,
  width: (y: number) => number,
  z: number,
  tint = boards,
  high = 0.17
) {
  const n = Math.max(1, Math.round((top - low) / high)),
    h = (top - low) / n
  for (let i = 0; i < n; i++) {
    const y = low + (i + 0.5) * h,
      w = width(y)
    if (w > 0.04) k.box(x, y, z, w, h + 0.015, 0.022, dim(tint, i % 2 ? 1 : 1.12), -0.09)
  }
}

type Win = {
  frame?: string
  parts?: number
  sill?: 'white' | 'frame'
  bar?: number
  deep?: number
  pane?: string
}
export const windowAt = (
  from: number,
  to: number,
  low: number,
  top: number,
  { frame, parts, sill = 'frame', bar, deep = 0.09, pane }: Win = {}
): Item => ({
  from,
  to,
  low,
  top,
  deep,
  paint: (k, o) => {
    casements(k, o, { frame, parts, bar, pane })
    ledge(k, o, sill)
  },
})
export function ledge(k: Kit, o: Opening, kind: 'white' | 'frame') {
  if (kind === 'white') k.box(o.x, o.low - 0.045, 0.01, o.w + 0.14, 0.09, 0.12, '#e4e7e6')
  else k.box(o.x, o.low - 0.012, 0.012 - o.deep / 2, o.w + 0.02, 0.03, o.deep + 0.05, joinery)
}
/** Window under black boards which fill the old segmental arch. */
export const archedWindow = (
  from: number,
  to: number,
  low: number,
  head: number,
  crown: number,
  sill: 'white' | 'frame' = 'white'
): Item => ({
  from,
  to,
  low,
  top: crown,
  deep: 0.09,
  arch: 0.17,
  paint: (k, o) => {
    casements(k, o, { top: head })
    // The top board stops below the crown, behind the brick of the haunches.
    lapped(k, o.x, head, crown, () => o.w, -0.03)
    ledge(k, o, sill)
  },
})
/** Steel-framed glass door with a bow handle, alone or beside a fixed light. */
export const yardDoor = (
  from: number,
  to: number,
  top: number,
  { hinge = 1, side = 0, tint = joinery }: { hinge?: 1 | -1; side?: number; tint?: string } = {}
): Item => ({
  from,
  to,
  top,
  deep: 0.1,
  paint: (k, o) => glazed(k, o, hinge, side, tint),
})
/** `hinge` is the side of the hinges, seen from outside. A fixed light of width `side` lies beside the handle. */
export function glazed(k: Kit, o: Opening, hinge: number, side = 0, tint = joinery) {
  const { x, w, low, top, deep } = o
  const z = -deep,
    f = 0.055,
    h = top - low,
    y = (low + top) / 2
  for (const t of [-1, 1]) k.box(x + t * (w / 2 - f / 2), y, z + 0.045, f, h, 0.09, tint)
  k.box(x, top - f / 2, z + 0.045, w - 2 * f, f, 0.09, tint)
  const wide = w - 2 * f - side,
    c = x + (hinge * side) / 2,
    e = 0.095
  sheet(k, x - w / 2 + f, x + w / 2 - f, low, top - f, z + 0.012, 'glass:#364149')
  if (side) {
    const from = x - hinge * (w / 2 - f - side)
    k.box(from - hinge * 0.03, y, z + 0.04, 0.07, h - 2 * f, 0.07, tint)
    k.box(from - (hinge * side) / 2, low + 0.05, z + 0.03, side, 0.1, 0.05, tint)
  }
  for (const t of [-1, 1])
    k.box(c + t * (wide / 2 - e / 2), y - f / 2, z + 0.035, e, h - f, 0.05, dim(tint, 1.12))
  k.box(c, low + 0.085, z + 0.035, wide - 2 * e, 0.17, 0.05, dim(tint, 1.12))
  k.box(c, top - f - e / 2, z + 0.035, wide - 2 * e, e, 0.05, dim(tint, 1.12))
  const at = c - hinge * (wide / 2 - 0.05)
  k.box(at, low + 1.06, z + 0.13, 0.032, 0.36, 0.028, steel)
  for (const t of [-1, 1]) k.box(at, low + 1.06 + t * 0.165, z + 0.092, 0.032, 0.03, 0.08, steel)
  k.box(x, low - 0.005, 0.01 - deep / 2, w, 0.03, deep + 0.03, steel)
}
/** Plain boarded or flush door. */
export const plainDoor = (from: number, to: number, top: number, tint = joinery, hinge: 1 | -1 = 1): Item => ({
  from,
  to,
  top,
  deep: 0.08,
  paint: (k, o) => {
    const z = -o.deep,
      h = o.top - o.low
    for (const t of [-1, 1])
      k.box(o.x + t * (o.w / 2 - 0.03), o.low + h / 2, z + 0.03, 0.06, h, 0.06, dim(tint, 0.85))
    k.box(o.x, o.top - 0.03, z + 0.03, o.w - 0.12, 0.06, 0.06, dim(tint, 0.85))
    k.box(o.x, o.low + h / 2 - 0.03, z + 0.01, o.w - 0.13, h - 0.07, 0.04, tint)
    k.box(o.x - hinge * (o.w / 2 - 0.16), o.low + 1.05, z + 0.06, 0.05, 0.2, 0.05, steel)
    k.box(o.x, o.low - 0.02, 0.01 - o.deep / 2, o.w + 0.04, 0.06, o.deep + 0.05, '#8f8f8a')
  },
})

/** Steel letter box, bright above and with the resin paving mirrored below. */
export function letterBox(k: Kit, x: number, y: number) {
  k.box(x, y + 0.09, 0.075, 0.36, 0.13, 0.15, '#aab2b6')
  k.box(x, y - 0.05, 0.06, 0.35, 0.16, 0.12, '#a08a6b')
}
/** Rainwater pipe with its head and brackets. */
export function drain(k: Kit, x: number, low: number, top: number, tint = black, z = 0.08) {
  pipe(k, x, low, top, z, tint, 0.042)
  for (let y = low + 0.5; y < top - 0.2; y += 1.4) k.box(x, y, z - 0.03, 0.12, 0.05, 0.08, tint)
}

/** Point on a roof slope over a run: place along the wall, metres in from the wall. */
export const over =
  (r: Run, { eaves, rise }: Roof, lift = 0) =>
  (at: number, back: number): Point => {
    const line = r.line as number,
      y = eaves + rise * back + lift
    if (r.side === 'south') return [at, y, line - back]
    if (r.side === 'north') return [at, y, line + back]
    return r.side === 'east' ? [line - back, y, at] : [line + back, y, at]
  }
/** One slope over a run. `ring` gives its corners behind the wall, `gaps` the dormers which cut the eaves. */
export function slates(
  k: Kit,
  s: Site,
  r: Run,
  roof: Roof,
  paint: Coat,
  {
    ring,
    gaps = [],
    ends = [0, 0],
    out = 0.16,
  }: { ring?: Vec2[]; gaps?: { at: number; half: number }[]; ends?: Vec2; out?: number } = {}
) {
  const at = over(r, roof)
  const [l, h] = [r.from - ends[0], r.to + ends[1]]
  const plan = ring ?? [
    [l, 0],
    [h, 0],
    [h, roof.span],
    [l, roof.span],
  ]
  slope(
    k,
    s,
    plan.map(([a, b]) => at(a, b)),
    paint,
    roof.eaves
  )
  const cuts = [l, ...gaps.flatMap((d) => [d.at - d.half, d.at + d.half]), h].sort((a, b) => a - b)
  for (let i = 1; i < cuts.length; i += 2) {
    const [a, b] = [cuts[i - 1], cuts[i]]
    if (b - a < 0.02) continue
    slope(k, s, [at(a, -out), at(b, -out), at(b, 0), at(a, 0)], paint, roof.eaves)
    // Black board and gutter, and the white band under them.
    const [x, y, z] = at((a + b) / 2, 0),
      drop = roof.rise * out,
      flat = r.side === 'north' || r.side === 'south',
      sign = r.side === 'south' || r.side === 'east' ? 1 : -1
    const strip = (d: number, w: number, dy: number, high: number, tint: string) =>
      flat
        ? k.box(x, y + dy, z + sign * d, b - a, high, w, tint)
        : k.box(x + sign * d, y + dy, z, w, high, b - a, tint)
    strip(out / 2 + 0.004, out, -drop - 0.075, 0.13, black)
    strip(out + 0.05, 0.1, -drop - 0.035, 0.09, '#2a2e31')
    strip(0.02, 0.05, -drop - 0.19, 0.1, '#e6e9e8')
  }
}
/** Roof window lying in a slope, for use in the space of the wall below it. */
export function skylight(
  k: Kit,
  x: number,
  back: number,
  { eaves, rise }: Roof,
  w = 1.3,
  d = 0.95,
  tint = '#46463f'
) {
  const lean = Math.atan(rise),
    [c, n] = [Math.cos(lean), Math.sin(lean)]
  const at = (up: number, lift: number): [number, number] => [
    eaves + rise * back + up * n + lift * c,
    -back - up * c + lift * n,
  ]
  const slab = (up: number, lift: number, wide: number, deep: number, thick: number, paint: string, dx = 0) => {
    const [y, z] = at(up, lift)
    k.box(x + dx, y, z, wide, thick, deep, paint, lean)
  }
  slab(0, 0.012, w + 0.2, d + 0.24, 0.03, '#6d7073')
  slab(0, 0.05, w, d, 0.09, tint)
  slab(-0.015, 0.06, w - 0.17, d - 0.2, 0.09, 'glass:#8ea2ac')
}

/** Gabled roof on a wall that rises through the eaves. X = 0 at the left end of that wall. */
function dormerRoof(k: Kit, s: Site, d: Dormer, main: { eaves: number; rise: number; wall: Coat }) {
  const { half, reach, apex, foot, out = 0.45, tile, boarded, bury = 0.03 } = d
  const fall = (apex - foot) / reach,
    flank = apex - half * fall,
    back = (y: number) => (y - main.eaves) / main.rise
  k.at(half, 0, 0, 0, () => {
    for (const t of [-1, 1]) {
      slope(
        k,
        s,
        [
          [0, apex, out],
          [t * reach, foot, out],
          [t * reach, foot, -back(foot) - bury],
          [0, apex, -back(apex) - bury],
        ],
        tile,
        foot
      )
      // Boards below the tiles, seen from the yard.
      const lean = Math.atan(fall),
        wide = Math.hypot(reach, apex - foot)
      k.box(
        (t * reach) / 2,
        (apex + foot) / 2 - 0.05,
        out / 2 - 0.32,
        wide,
        0.05,
        out + 0.6,
        dim(black, 0.9),
        0,
        0,
        -t * lean
      )
      k.box(t * (reach - 0.02), foot - 0.05, (out - back(foot)) / 2, 0.05, 0.12, out + back(foot), black)
      const cheek: Point[] = [
        [t * half, main.eaves, 0],
        [t * half, flank, -back(flank)],
        [t * half, flank, 0],
      ]
      if (t < 0) cheek.reverse()
      face(
        k,
        cheek,
        shaded(main.wall, 0.92),
        cheek.map(([, y, z]): Vec2 => [-t * z, y])
      )
    }
    verge(
      k,
      [
        [-reach, foot + 0.02],
        [0, apex + 0.02],
        [reach, foot + 0.02],
      ],
      out,
      black,
      0.22,
      0.05
    )
    ridge(k, [0, apex, out + 0.02], [0, apex, -back(apex) - bury], '#4b4744', 0.06)
    if (boarded) lapped(k, 0, boarded, apex - 0.05, (y) => 2 * Math.min(half, (apex - y) / fall + 0.03), 0.015)
  })
}
/** Black boards along both slopes of a gable. */
export function gableBoards(k: Kit, w: number, eaves: number, apex: number, z = 0.12, over = 0.16) {
  const fall = (apex - eaves) / (w / 2)
  verge(
    k,
    [
      [-over, eaves - over * fall + 0.02],
      [w / 2, apex + 0.02],
      [w + over, eaves - over * fall + 0.02],
    ],
    z,
    black,
    0.2,
    0.05
  )
}

// The two ranges with their common eaves and ridge.
export const north: Roof = { eaves: 4.85, rise: 0.868, span: 2.5 },
  west: Roof = { eaves: 4.85, rise: 0.789, span: 2.75 }
/** Unpainted brick of the outer sides, which no photograph shows. */
export const outer = coat('gault:#a3916a')
/** Ridge tiles from one end of a range to the other. */
export function ridgeLine(k: Kit, a: Vec2, b: Vec2, y: number, tint: string) {
  ridge(k, [a[0], y - 0.03, a[1]], [b[0], y - 0.03, b[1]], tint, 0.1)
}
/** Television aerial on its pole. */
export function aerial(k: Kit, u: number, v: number, low: number, top: number) {
  const tint = '#8d9294'
  k.cyl(u, (low + top) / 2, v, 0.018, 0.018, top - low, tint, 5)
  k.rod(u - 0.35, top - 0.05, v - 0.2, u + 0.35, top - 0.05, v + 0.2, 0.012, tint, 4)
  for (let i = 0; i < 6; i++) {
    const t = -0.32 + i * 0.125
    k.rod(
      u + t - 0.07,
      top - 0.05,
      v + t * 0.57 + 0.12,
      u + t + 0.07,
      top - 0.05,
      v + t * 0.57 - 0.12,
      0.007,
      tint,
      3
    )
  }
}
