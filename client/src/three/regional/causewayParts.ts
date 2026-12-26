import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import type { Flight, Lot } from './causewayPlan'
import { coat, dim, flat, on as onWall, roof, slope, wall, type Coat, type Light, type Look, type Roof , stack as pile } from './defrevilleParts' // prettier-ignore
import { face, panel } from './homeFinish'
import { on, yaw } from './napierPlan'
import { arch, ring, smallSash } from './tenisonMasonry'

// Georgian and Victorian fronts of Newmarket Road, Maids' Causeway and James Street: sashes
// under gauged heads, doors with fanlights on steps, area railings, parapets and dormers.
// Colours are estimates from daylight photographs named in each model.
export const sooty = coat('gault:#9d8b6b'),
  gault = coat('gault:#b9a67c'),
  brown = coat('brick:#8f6650'),
  redBrick = coat('brick:#8b5b49'),
  whitewash = coat('painted:#e6e3d9'),
  slates = coat('slate:#6b6f73')
export const cream = '#efece3',
  stone = 'stone:#cfc6b2',
  iron = 'enamel:#1f2224',
  lead = '#868b8d',
  gutter = '#24282a'
export const sootyLook: Look = { brick: sooty, red: coat('gault:#a99770'), stone: cream, frame: cream },
  gaultLook: Look = { brick: gault, red: coat('gault:#c2b086'), stone: cream, frame: cream }

/** Chimney with the buff pots of these streets. */
export const stack: typeof pile = (k, s) => pile(k, { tint: '#b48c6a', ...s })

/** Draw on the plan of a lot, with y = 0 at the pavement before its front. */
export const placed = (k: Kit, lot: Lot, paint: () => void) =>
  k.at(lot.left[0], lot.lift, lot.left[1], yaw(lot), paint)
/** Height of the ground at a point of the plan. */
export const grade = (k: Kit, b: Feature, lot: Lot) => {
  const level = k.scope === 'building' ? 0 : foundationLevel(b)
  return (u: number, v: number) =>
    k.scope === 'building' ? 0 : walkHeight(...on(lot, u, v)) - level - lot.lift
}

export type Sash = {
  x: number
  w: number
  low: number
  top: number
  /** Panes across and up each half. */
  cols?: number
  rows?: number
  rise?: number
  head?: 'skew' | 'stone' | 'red' | 'none'
  sill?: false
  deep?: number
  frame?: string
}
export type Door = { x: number; w: number; foot: number; top: number; rise?: number; deep?: number }

/** Gauged brick over an opening, wider at the top. */
export function skew(k: Kit, x: number, y: number, w: number, paint: Coat, h = 0.24, splay = 0.09, z = 0.012) {
  const line: Vec2[] = [
    [x - w / 2, y],
    [x + w / 2, y],
    [x + w / 2 + splay, y + h],
    [x - w / 2 - splay, y + h],
  ]
  face(k, line.map(([u, v]): [number, number, number] => [u, v, z]), paint, line.map(([u, v]): Vec2 => [v, u])) // prettier-ignore
}

/** A wall with sashes, open doorways and whatever `more` draws on it. +Z faces out and X starts at a. */
export function front(
  k: Kit,
  a: Vec2,
  b: Vec2,
  tops: number | Vec2[],
  look: Look,
  {
    base = -0.6,
    sashes = [] as Sash[],
    doors = [] as Door[],
    more,
  }: { base?: number; sashes?: Sash[]; doors?: Door[]; more?: (w: number) => void } = {}
) {
  wall(k, a, b, tops, look, {
    base,
    lights: [
      ...sashes.map(
        ({ x, w, low, top, rise, deep = 0.11 }): Light => ({ x, w, low, top, rise, deep, panes: 'open' })
      ),
      ...doors.map(({ x, w, foot, top, rise, deep = 0.2 }): Light => ({ x, w, low: foot, top, rise, deep, panes: 'open' })), // prettier-ignore
    ],
    more: (w) => {
      for (const s of sashes) {
        const { x, w: wide, low, top, cols = 1, rows = 1, rise = 0, head = 'skew', deep = 0.11 } = s
        smallSash(k, { x, w: wide, sill: low, head: top }, -deep, cols, rows, s.frame ?? look.frame, 0.024)
        if (rise) arch(k, { x, w: wide, sill: low, head: top, rise }, 0.23, look.red.tint)
        else if (head === 'skew' || head === 'red') skew(k, x, top, wide, look.red)
        else if (head === 'stone') k.box(x, top + 0.12, 0.015, wide + 0.3, 0.24, 0.06, look.stone)
        if (s.sill !== false) k.box(x, low - 0.04, 0.02, wide + 0.14, 0.09, 0.2, look.stone)
      }
      for (const { x, w: wide, foot, top, rise } of doors)
        if (rise) arch(k, { x, w: wide, sill: foot, head: top, rise }, 0.23, look.red.tint)
      more?.(w)
    },
  })
}

/** Paint over a wall between two heights, left out at the openings. */
export function overcoat(
  k: Kit,
  [l, r]: Vec2,
  [low, high]: Vec2,
  holes: { x: number; w: number; low: number; top: number }[],
  paint: Coat,
  z = 0.012
) {
  const cuts = [l, r, ...holes.flatMap(({ x, w }) => [x - w / 2, x + w / 2])]
    .filter((x) => x >= l && x <= r)
    .sort((a, b) => a - b)
  for (let i = 1; i < cuts.length; i++) {
    const [a, b] = [cuts[i - 1], cuts[i]],
      mid = (a + b) / 2
    if (b - a < 1e-3) continue
    let from = low
    for (const h of holes.filter((h) => Math.abs(h.x - mid) < h.w / 2).sort((p, q) => p.low - q.low)) {
      if (h.low > from + 1e-3) panel(k, a, b, from, Math.min(h.low, high), z, paint)
      from = Math.max(from, h.top)
    }
    if (high > from + 1e-3) panel(k, a, b, from, high, z, paint)
  }
}

/** Half-round or half-elliptical light with bars that fan out from its foot. */
export function fanlight(
  k: Kit,
  x: number,
  y: number,
  a: number,
  b: number,
  z: number,
  bars = 5,
  frame = cream
) {
  const n = 14
  const at = (i: number, by = 1): [number, number, number] => {
    const t = Math.PI * (1 - i / n)
    return [x + a * by * Math.cos(t), y + b * by * Math.sin(t), z]
  }
  const up = ([p, q, r]: [number, number, number], by: number): [number, number, number] => [p, q, r + by]
  for (let i = 0; i < n; i++) {
    k.tri([x, y, z], at(i + 1), at(i), 'glass:#354153')
    const [p, q, r, s] = [at(i), at(i + 1), at(i + 1, 0.88), at(i, 0.88)]
    k.tri(up(p, 0.02), up(s, 0.02), up(r, 0.02), frame)
    k.tri(up(p, 0.02), up(r, 0.02), up(q, 0.02), frame)
  }
  for (let i = 1; i < bars; i++) {
    const t = (Math.PI * i) / bars,
      [p, q] = [a * 0.9 * Math.cos(t), b * 0.9 * Math.sin(t)]
    k.box(
      x + p * 0.62,
      y + q * 0.62,
      z + 0.016,
      Math.hypot(p, q) * 0.76,
      0.022,
      0.03,
      frame,
      0,
      0,
      Math.atan2(q, p)
    )
  }
  k.cyl(x, y + 0.01, z + 0.018, a * 0.26, a * 0.26, 0.03, frame, 12, Math.PI / 2)
  k.box(x, y, z + 0.03, 2 * a, 0.075, 0.08, frame)
}

type Leaf = {
  x: number
  w: number
  foot: number
  /** Top of the leaf. */
  top: number
  paint: string
  /** Rise of a fanlight over it, or height of a plain light. */
  fan?: number
  light?: number
  style?: 'six' | 'four' | 'glazed'
  z?: number
  frame?: string
  bars?: number
}
/** Panelled door in its frame, with the light over it. */
export function door(
  k: Kit,
  { x, w, foot, top, paint, fan = 0, light = 0, style = 'six', z = -0.17, frame = cream, bars }: Leaf
) {
  const h = top - foot,
    t = 0.06,
    leaf = w - 2 * t
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - t / 2 - 0.004), foot + h / 2, z + 0.03, t, h, 0.1, frame)
  k.box(x, top - 0.02, z + 0.035, leaf, 0.07, 0.1, frame)
  k.box(x, foot + (h - 0.05) / 2, z, leaf, h - 0.05, 0.05, paint)
  const rows: [low: number, high: number, glass?: boolean][] =
    style === 'six'
      ? [[0.09, 0.36], [0.44, 0.76], [0.82, 0.94]]
      : style === 'four'
        ? [[0.09, 0.38], [0.47, 0.93]]
        : [[0.09, 0.4], [0.47, 0.93, true]] // prettier-ignore
  const dark = paint.includes(':') ? paint : dim(paint, 0.62)
  for (const [a, b, glass] of rows)
    for (const s of [-1, 1]) {
      const u = x + s * leaf * 0.235,
        y = foot + (h * (a + b)) / 2,
        pw = leaf * 0.36,
        ph = h * (b - a)
      k.box(u, y, z + 0.024, pw, ph, 0.014, glass ? 'glass:#3a4652' : dark)
      if (!glass) k.box(u, y, z + 0.034, pw - 0.07, ph - 0.07, 0.014, paint)
    }
  k.box(x, foot + h * 0.415, z + 0.035, 0.24, 0.055, 0.02, 'metal:#b39a5c')
  k.ball(x + leaf * 0.41, foot + h * 0.45, z + 0.07, 0.035, 0.035, 0.035, 'metal:#b39a5c')
  k.box(x, foot - 0.02, z + 0.09, w, 0.06, 0.3, 'stone:#b8b0a0')
  if (fan) fanlight(k, x, top + 0.02, w / 2 - 0.01, fan, z + 0.03, bars, frame)
  if (light) {
    k.box(x, top + light / 2 + 0.01, z + 0.02, leaf, light - 0.02, 0.03, 'glass:#354153')
    for (const s of [-1, 1])
      k.box(x + s * (w / 2 - t / 2 - 0.004), top + light / 2, z + 0.03, t, light, 0.1, frame)
    k.box(x, top + light - 0.03, z + 0.032, leaf, 0.06, 0.09, frame)
  }
}

/** Steps up to a door, in wall space. The tread is a slab over each riser. */
export function flightOf(k: Kit, f: Flight, tread = 'stone:#aba394', riser = 'stone:#8f887b', ground = 0) {
  let near = 0
  for (let i = 0; i < f.steps; i++) {
    const far = f.landing + i * f.going,
      y = (f.steps - i) * f.rise + ground
    k.box(f.x, (y - 0.05 - 0.5) / 2, (near + far) / 2, 2 * f.half - 0.01, y - 0.05 + 0.5, far - near, riser)
    k.box(f.x, y - 0.025, (near + far) / 2 + 0.012, 2 * f.half, 0.05, far - near + 0.02, tread)
    near = far
  }
}

/** Iron railings along a line of points in wall space (x, z). */
export function railings(
  k: Kit,
  line: Vec2[],
  {
    foot = 0,
    high = 1.1,
    step = 0.125,
    spears = true,
    paint = iron,
    curb = '',
  }: {
    foot?: number | ((x: number, z: number) => number)
    high?: number
    step?: number
    spears?: boolean
    paint?: string
    curb?: string
  } = {}
) {
  const at = typeof foot === 'number' ? () => foot : foot
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]],
      l = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (l < 0.05) continue
    const parts = Math.max(1, Math.round(l / 2.4))
    for (let j = 0; j < parts; j++) {
      const t = (j + 0.5) / parts,
        [x, z] = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t],
        size = l / parts
      k.at(x, at(x, z), z, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
        if (curb) k.box(0, -0.12, 0, size + 0.02, 0.5, 0.2, curb)
        const low = curb ? 0.2 : 0.1
        k.box(0, low, 0, size, 0.03, 0.035, paint)
        k.box(0, high - 0.13, 0, size, 0.03, 0.035, paint)
        const n = Math.max(1, Math.round(size / step))
        for (let m = 0; m < n; m++) {
          const u = ((m + 0.5) / n - 0.5) * size
          k.box(u, (high + low) / 2 - 0.05, 0, 0.018, high - low - 0.04, 0.018, paint)
          if (spears) k.box(u, high - 0.035, 0, 0.036, 0.085, 0.014, paint, 0, 0, Math.PI / 4)
        }
        k.box(-size / 2, high / 2, 0, 0.042, high + 0.1, 0.042, paint)
        k.ball(-size / 2, high + 0.08, 0, 0.04, 0.055, 0.04, paint)
      })
    }
  }
}

/** Brick parapet behind the face of a wall, with a coping. In wall space, over the length w. */
export function parapet(k: Kit, w: number, low: number, top: number, brick: Coat, coping = stone, from = 0) {
  k.box(from + w / 2, (low + top) / 2, -0.14, w, top - low, 0.24, brick.tint)
  k.box(from + w / 2, top + 0.03, -0.12, w + 0.04, 0.07, 0.34, coping)
}

/** Slopes of any section over the length u: points are v and height, from the front to the back. */
export function sectionRoof(k: Kit, [u0, u1]: Vec2, points: Vec2[], covers: Coat | Coat[]) {
  for (let i = 1; i < points.length; i++) {
    const [[v0, y0], [v1, y1]] = [points[i - 1], points[i]]
    slope(
      k,
      [
        [u0, y0, -v0],
        [u1, y0, -v0],
        [u1, y1, -v1],
        [u0, y1, -v1],
      ],
      Array.isArray(covers) ? covers[i - 1] : covers
    )
  }
}
/** End wall of such a roof. Side 1 looks towards +u. */
export function endWall(
  k: Kit,
  u: number,
  side: 1 | -1,
  points: Vec2[],
  look: Look,
  base = -0.6,
  sashes: Sash[] = []
) {
  const [v0, v1] = [points[0][0], points.at(-1)![0]]
  if (side > 0) front(k, [u, v0], [u, v1], points.map(([v, y]): Vec2 => [v - v0, y]), look, { base, sashes }) // prettier-ignore
  else front(k, [u, v1], [u, v0], points.slice().reverse().map(([v, y]): Vec2 => [v1 - v, y]), look, { base, sashes }) // prettier-ignore
}

/** Dormer with a sash, cheeks and a flat lead top. (u, v) is the middle of its foot at the front. */
export function dormer(
  k: Kit,
  u: number,
  v: number,
  foot: number,
  { w = 1.05, h = 1.2, deep = 1.6, cols = 2, rows = 2, paint = cream, top = lead, casement = false } = {}
) {
  k.at(u, foot, -v, 0, () => {
    k.box(0, h / 2, -deep / 2 - 0.03, w, h, deep, paint)
    if (casement) {
      k.box(0, h / 2 + 0.02, 0.0, w - 0.16, h - 0.2, 0.05, 'glass:#3a4652')
      for (const x of [-0.5, 0, 0.5]) k.box(x * (w - 0.14), h / 2 + 0.02, 0.022, 0.07, h - 0.14, 0.06, paint)
      for (const s of [-1, 1]) k.box(s * (w - 0.14) * 0.25, h / 2, 0.02, 0.02, h - 0.2, 0.045, paint)
      for (const y of [0.1, h - 0.06]) k.box(0, y, 0.021, w - 0.08, 0.07, 0.058, paint)
      k.box(0, h * 0.52, 0.02, w - 0.14, 0.02, 0.045, paint)
    } else smallSash(k, { x: 0, w: w - 0.14, sill: 0.08, head: h - 0.06 }, 0, cols, rows, paint, 0.02)
    k.box(0, h + 0.03, -deep / 2 + 0.04, w + 0.14, 0.09, deep + 0.18, top)
    k.box(0, -0.02, 0.03, w + 0.08, 0.05, 0.14, top)
  })
}

type Side = 'front' | 'right' | 'back' | 'left'
export type Range = {
  u: Vec2
  v: Vec2
  look: Look
  eaves: number | Vec2
  /** Without a ridge the roof is flat behind a low parapet. */
  ridge?: number
  along?: 'u' | 'v'
  at?: number
  ends?: Roof['ends']
  hip?: number
  over?: number | Vec2
  cover?: Coat
  board?: string
  gutter?: string | false
  base?: number
  sashes?: Partial<Record<Side, Sash[]>>
  doors?: Partial<Record<Side, Door[]>>
  more?: Partial<Record<Side, (w: number) => void>>
  skip?: Side[]
}
/** A rectangular range with its four walls and its roof. */
export function range(k: Kit, r: Range) {
  const { u, v, look, along = 'u', ridge, cover = slates, base = -0.6, skip = [] } = r
  const eaves: Vec2 = typeof r.eaves === 'number' ? [r.eaves, r.eaves] : r.eaves
  const ends = r.ends ?? ['gable', 'gable']
  const across = along === 'u' ? v : u,
    mid = r.at ?? (across[0] + across[1]) / 2,
    deep = across[1] - across[0]
  const profile = (end: number, turned: boolean): number | Vec2[] => {
    if (ridge === undefined) return eaves[0]
    if (ends[end] === 'hip') return Math.min(...eaves)
    const line: Vec2[] = [[0, eaves[0]], [mid - across[0], ridge], [deep, eaves[1]]] // prettier-ignore
    return turned ? line.reverse().map(([x, y]): Vec2 => [deep - x, y]) : line
  }
  const tops: Record<Side, number | Vec2[]> =
    along === 'u'
      ? { front: eaves[0], back: eaves[1], right: profile(1, false), left: profile(0, true) }
      : { left: eaves[0], right: eaves[1], front: profile(0, false), back: profile(1, true) }
  const [p, q, s, t]: Vec2[] = [[u[0], v[0]], [u[1], v[0]], [u[1], v[1]], [u[0], v[1]]] // prettier-ignore
  const sides: [Side, Vec2, Vec2][] = [['front', p, q], ['right', q, s], ['back', s, t], ['left', t, p]] // prettier-ignore
  for (const [side, a, b] of sides)
    if (!skip.includes(side))
      front(k, a, b, tops[side], look, {
        base,
        sashes: r.sashes?.[side],
        doors: r.doors?.[side],
        more: r.more?.[side],
      })
  if (ridge === undefined) {
    const y = eaves[0] - 0.12
    slope(k, [[u[0], y, -v[0]], [u[1], y, -v[0]], [u[1], y, -v[1]], [u[0], y, -v[1]]], flat('matte:#6d6f6e')) // prettier-ignore
    for (const [, a, b] of sides) onWall(k, a, b, (w) => k.box(w / 2, eaves[0] + 0.02, -0.12, w + 0.05, 0.06, 0.32, r.board ?? lead)) // prettier-ignore
    return
  }
  roof(k, { u, v, along, eaves, ridge, at: mid, ends, hip: r.hip, over: r.over, cover, board: r.board ?? cream, gutter: r.gutter ?? gutter }) // prettier-ignore
}

/** Level roof over any outline of the plan. */
export function deck(k: Kit, outline: Vec2[], y: number, finish: string) {
  const points = outline.map(([u, v]) => new Vector2(u, -v))
  for (const [i, j, l] of ShapeUtils.triangulateShape(points, [])) {
    const [a, b, c] = [outline[i], outline[j], outline[l]]
    const up = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0
    const [q, r] = up ? [b, c] : [c, b]
    k.tri([a[0], y, -a[1]], [q[0], y, -q[1]], [r[0], y, -r[1]], finish)
  }
}

/** Round window in a ring of bricks, drawn on the face of a wall. */
export function porthole(k: Kit, x: number, y: number, r: number, red: string, frame = '#e8e5da') {
  const n = 20
  for (let i = 0; i < n; i++) {
    const t = (Math.PI * 2 * (i + 0.5)) / n
    k.box(x + (r + 0.13) * Math.cos(t), y + (r + 0.13) * Math.sin(t), 0.012, 0.25, 0.125, 0.05, red, 0, 0, t)
    k.box(x + (r - 0.03) * Math.cos(t), y + (r - 0.03) * Math.sin(t), 0.05, 0.07, 0.125, 0.04, frame, 0, 0, t)
  }
  k.cyl(x, y, 0.03, r, r, 0.03, 'glass:#46525c', 20, Math.PI / 2)
  for (const s of [-0.33, 0.33]) {
    k.box(x + s * r, y, 0.052, 0.026, 1.86 * r, 0.022, frame)
    k.box(x, y + s * r, 0.052, 1.86 * r, 0.026, 0.022, frame)
  }
}

/** Fixed frame of small panes with its own sill, for an opening with square corners. */
export function smallPanes(
  k: Kit,
  x: number,
  w: number,
  low: number,
  top: number,
  lights: number,
  cols: number,
  rows: number,
  z = -0.09,
  frame = '#efece2'
) {
  const h = top - low,
    y = (low + top) / 2
  k.box(x, y, z, w, h, 0.02, 'glass:#3f4b55')
  for (let i = 0; i <= lights; i++)
    k.box(x + (i / lights - 0.5) * (w - 0.07), y, z + 0.035, 0.075, h, 0.07, frame)
  for (const s of [-1, 1]) k.box(x, y + s * (h / 2 - 0.035), z + 0.034, w - 0.02, 0.07, 0.066, frame)
  const n = lights * cols
  for (let i = 1; i < n; i++)
    if (i % cols) k.box(x + (i / n - 0.5) * (w - 0.07), y, z + 0.022, 0.026, h - 0.08, 0.03, frame)
  for (let j = 1; j < rows; j++) k.box(x, low + (j / rows) * h, z + 0.024, w - 0.08, 0.026, 0.028, frame)
}
/** Outline of an arched doorway for `front`, from its foot to the top of its arch. */
export const archedDoor = (x: number, w: number, foot: number, spring: number, rise = w / 2 - 0.01): Door => ({ x, w, foot, top: spring + rise, rise }) // prettier-ignore
export { arch, coat, dim, flat, onWall, panel, ring, roof, slope, wall }
export type { Coat, Look, Vec2 }
