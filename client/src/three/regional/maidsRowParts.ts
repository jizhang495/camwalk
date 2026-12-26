import type { Vec2 } from '../../geo'
import { opening, panel, sheet, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { back, buff, red } from './dollsVillas'
import { dark, lead, lowLight, sash, slate } from './dollsCloseParts'
import { chimney, lantern, roof, type Section } from './earlStreetParts'
import { roundDoor } from './emmanuelRoadParts'
import { panelledDoor } from './jesusLaneHouses'
import { landingOf, risersOf, tread, wideOf, type Stoop } from './maidsRowPlan'
import { brick, downpipe, gable, groove, type Grade } from './parkerParts'
import { slope } from './wesleyCourt'

// Details of the terraces on Maids' Causeway, about 1825 to 1830: white wedge lintels, white
// arches round the doors, stone steps with iron rails of narrow lattice, and small guards on
// the sills. Shapes follow the photographs cited in maidsRow.ts. Sizes are read off them and
// fitted to the 2022 height survey. Tints are matched by eye.
export const white = '#f1efe7',
  stone = 'stone:#b9b1a0',
  worn = 'stone:#a49c8b',
  coping = 'stone:#a8a294'
const both = [-1, 1]
export { buff, red }

/** Painted lintel, wider at the top than the window below it. */
export function wedge(k: Kit, o: Opening, high = 0.25, splay = 0.16, tint = white) {
  const z = 0.035,
    l = o.x - o.w / 2 - 0.02,
    r = o.x + o.w / 2 + 0.02,
    y = o.head - 0.005,
    t = y + high
  const [a, b, c, d]: Point[] = [
    [l, y, z],
    [r, y, z],
    [r + splay, t, z],
    [l - splay, t, z],
  ]
  const wall = ([x, h]: Point): Point => [x, h, -0.01]
  sheet(k, a, b, c, d, tint)
  sheet(k, d, c, wall(c), wall(d), tint)
  sheet(k, wall(a), wall(b), b, a, tint, 0.7)
  sheet(k, wall(a), a, d, wall(d), tint, 0.85)
  sheet(k, b, wall(b), wall(c), c, tint, 0.85)
}

/** A flat iron rail beside the steps: narrow strips of diamonds under one handrail. The stations run out from the wall as [out, foot]. */
export function lattice(k: Kit, x: number, stations: Vec2[], tint = dark) {
  const high = 0.9,
    part = 0.055,
    cells = 4
  for (let i = 1; i < stations.length; i++) {
    const [z, y] = stations[i - 1],
      [Z, Y] = stations[i],
      long = Math.hypot(Z - z, Y - y)
    k.box(x, (y + Y) / 2 + high, (z + Z) / 2, 0.04, 0.026, long + 0.02, tint, -Math.atan2(Y - y, Z - z))
    const n = Math.max(1, Math.round((Z - z) / 0.29))
    for (let j = 0; j < n; j++) {
      const t = (j + 0.5) / n,
        c = z + (Z - z) * t,
        foot = y + (Y - y) * t + 0.02,
        rise = high - 0.03,
        h = rise / cells
      for (const s of both) k.box(x, foot + rise / 2, c + s * part, 0.016, rise, 0.016, tint)
      for (let q = 0; q < cells; q++)
        for (const s of both)
          k.box(x, foot + (q + 0.5) * h, c, 0.012, Math.hypot(h, 2 * part), 0.014, tint, s * Math.atan2(2 * part, h))
    }
  }
}

/** Stone steps with a landing at the door, brick below, and a rail of lattice on each side. */
export function stoop(k: Kit, s: Stoop, x: number, ground: number, { rails = true, tint = dark, tone = 'stock:#b0aa9b' } = {}) {
  const top = ground + s.high,
    n = risersOf(s),
    rise = s.high / n,
    deep = landingOf(s),
    wide = wideOf(s),
    foot = ground - 0.35
  for (let i = 0; i < n; i++) {
    const y = top - i * rise,
      l = i ? deep + (i - 1) * tread : 0.012,
      r = deep + i * tread
    k.box(x, (y - 0.06 + foot) / 2, (l + r) / 2, wide - 0.08, y - 0.06 - foot, r - l + 0.01, tone)
    k.box(x, y - 0.035, (l + r) / 2 + 0.015, wide, 0.07, r - l + 0.04, i % 2 ? worn : stone)
  }
  if (!rails || s.high < 0.5) return
  const end = deep + (n - 1) * tread
  for (const t of both) {
    const u = x + t * (wide / 2 - 0.07)
    lattice(
      k,
      u,
      [
        [0.05, top],
        [deep - 0.04, top],
        [end - 0.1, top - (n - 1) * rise + 0.02],
      ],
      tint
    )
    k.box(u, top - (n - 1) * rise + 0.45, end - 0.1, 0.034, 0.94, 0.034, tint)
    k.ball(u, top - (n - 1) * rise + 0.95, end - 0.1, 0.035, 0.035, 0.035, tint)
  }
}

export type Entry = {
  tint: string
  ribs?: number
  /** White pilaster strips carry the arch down to the step. */
  jambs?: boolean
  ring?: string
  lamp?: -1 | 1
}
export const arch = { half: 0.47, door: 2.12 }
/** The hole for a door under a round arch, `floor` being the level of the step. */
export const doorway = (x: number, floor: number): Opening =>
  opening(x, 2 * arch.half, floor, floor + arch.door + arch.half, 0.24)
/** Panelled door in a white painted arch on plain blocks. */
export function archedDoor(k: Kit, o: Opening, wall: string, { tint, ribs = 0, jambs, ring = white, lamp }: Entry) {
  const spring = o.sill + arch.door
  roundDoor(k, o.x, o.sill, {
    a: arch.half,
    spring,
    depth: o.depth,
    wall,
    lining: ring,
    ring,
    wide: 0.23,
    relief: 0.03,
    tint: 'enamel:' + tint,
    ribs,
    groove: groove(tint),
  })
  for (const s of both) {
    k.box(o.x + s * (arch.half + 0.125), spring - 0.07, 0.01, 0.27, 0.2, 0.07, ring)
    const w = jambs ? 0.2 : 0.09
    k.box(o.x + s * (arch.half + w / 2 - 0.004), (o.sill + spring - 0.17) / 2, 0.005, w, spring - 0.17 - o.sill, 0.05, ring)
  }
  if (lamp) lantern(k, o.x + lamp * (arch.half + 0.42), spring - 0.1, 0.02)
}

/** Iron guard on a sill. `slim` is a single pair of thin rails and `loops` carries a row of rings. */
export function sillGuard(k: Kit, o: Opening, style: 'box' | 'slim' | 'loops') {
  const w = o.w + 0.1,
    y = o.sill + 0.03,
    slim = style === 'slim',
    h = slim ? 0.2 : 0.34,
    z = slim ? 0.05 : 0.17
  for (const d of slim ? [0.05, h] : [0.04, 0.13, h]) k.box(o.x, y + d, z, w, 0.018, 0.018, dark)
  for (const s of both) k.box(o.x + (s * w) / 2, y + h / 2, z / 2, 0.018, slim ? 0.02 : h, z, dark)
  const n = slim ? 3 : 8
  for (let i = 0; i <= n; i++) k.box(o.x + (i / n - 0.5) * w, y + h / 2, z, 0.014, h, 0.014, dark)
  if (style === 'loops')
    for (let i = 0; i < 8; i++) {
      const u = o.x + ((i + 0.5) / 8 - 0.5) * w
      for (const s of both) k.box(u + s * 0.025, y + h + 0.07, z, 0.012, 0.13, 0.012, dark)
      k.box(u, y + h + 0.14, z, 0.05, 0.012, 0.012, dark)
    }
}

/** Dormer with a flat lead roof and a sash or a pair of casements. */
export function flatDormer(
  k: Kit,
  x: number,
  z: number,
  low: number,
  { w = 0.95, h = 1.15, deep = 1.5, cheek = white, frame = white, lights = 2, tall = false } = {}
) {
  const y = low + h / 2
  k.box(x, y - 0.1, z - deep / 2, w, h + 0.2, deep, cheek)
  k.box(x, y - 0.02, z + 0.015, w - 0.02, h, 0.05, frame)
  const each = (w - 0.14) / lights
  for (let i = 0; i < lights; i++) {
    const u = x + ((i + 0.5) / lights - 0.5) * (w - 0.14)
    for (const s of both) panel(k, u, y + s * (h / 4 - 0.04), z + 0.046, each - 0.05, h / 2 - 0.12, 'glass:#46525d', 1, 0.7)
    if (tall) panel(k, u, y, z + 0.056, 0.022, h - 0.18, frame)
  }
  k.box(x, low + h + 0.03, z - deep / 2 + 0.05, w + 0.16, 0.08, deep + 0.2, lead)
}
/** Late Victorian dormer with a steep gable and white bargeboards. */
export function gabledDormer(k: Kit, x: number, z: number, low: number, depth: (y: number) => number, tone: string) {
  const w = 1.02,
    h = 1.12,
    top = low + h,
    peak = top + 0.72,
    half = w / 2 + 0.14,
    y = low + h / 2
  k.box(x, y - 0.1, z - 0.62, w, h + 0.2, 1.25, tone)
  k.box(x, y, z + 0.02, w - 0.04, h, 0.06, white)
  for (const s of both) {
    for (const t of both) panel(k, x + s * 0.23, y + t * (h / 4 - 0.03), z + 0.056, 0.38, h / 2 - 0.13, 'glass:#46525d', 1, 0.7)
  }
  k.tri([x - w / 2, top, z + 0.03], [x + w / 2, top, z + 0.03], [x, peak - 0.12, z + 0.03], tone)
  for (const s of both) {
    slope(k, slate, [x + s * half, top - 0.08, z + 0.24], [x + s * half, top - 0.08, depth(top - 0.08)], [x, peak, depth(peak)], [x, peak, z + 0.24])
    const long = Math.hypot(half, peak - top + 0.08)
    k.box(x + (s * half) / 2, (top + peak) / 2 - 0.1, z + 0.22, long, 0.17, 0.05, white, 0, 0, -s * Math.atan2(peak - top + 0.08, half))
  }
  k.cyl(x, peak + 0.06, z + 0.22, 0.012, 0.035, 0.5, white, 6)
}

export type Floor = {
  xs: number[]
  sill: number
  head: number
  w?: number
  guard?: Parameters<typeof sillGuard>[2]
  /** No lintel: the bricks over the window carry the paint of the wall. */
  bare?: boolean
  columns?: number
  rows?: number
  /** What fills these openings in place of a sash. */
  draw?: (k: Kit, o: Opening) => void
}
export type Home = {
  l: number
  w: number
  tone: string
  floors: Floor[]
  /** Small lights at the foot of the wall. */
  cellar?: { xs: number[]; w?: number; bars?: number; low?: number; high?: number }
  top: number
  section: Section
  parapet?: boolean
  deep: number
  /** Metres by which the right side leans out towards the back. */
  lean?: number
  /** Heights from which the side walls are drawn, on the left and the right. */
  ends: Vec2
  flank?: [string, string]
  entry?: Entry
  stoop?: Stoop
  steps?: Parameters<typeof stoop>[4]
  /** Stack on the right party wall: metres behind the front, plan, top and pots. */
  stack?: { x?: number; back: number; plan: Vec2; top: number; pots: string[] }
  pipes?: number[]
  rear?: { floors: Vec2[]; xs?: number[] }
}

/** Street wall, roof, back and stack of one house. Draws its door as well unless the caller has its own. */
export function house(k: Kit, h: Home, base: number, grade: Grade, own?: (g: number) => { hole: Opening; draw: (o: Opening) => void }) {
  const g = grade(h.l + (h.stoop?.x ?? h.w / 2) - (h.stoop ? h.l : 0), 0.4),
    { l, w, tone, deep } = h,
    r = l + w,
    top = g + h.top,
    section = h.section.map(([d, y, f]) => [d, g + y, f]) as Section
  type Hole = Opening & { floor?: number; kind?: 'door' | 'cellar' }
  const holes: Hole[] = h.floors.flatMap((f, i) => f.xs.map((x) => ({ ...opening(x, f.w ?? 1, g + f.sill, g + f.head, 0.13), floor: i })))
  const { cellar, entry, stoop: s } = h
  for (const x of cellar?.xs ?? []) {
    const low = grade(l + x, 0.2) + (cellar!.low ?? 0.1)
    holes.push({ ...opening(x, cellar!.w ?? 0.95, low, low + (cellar!.high ?? 0.55), 0.12), kind: 'cellar' })
  }
  const special = own?.(g)
  if (special) holes.push({ ...special.hole, x: special.hole.x - l, kind: 'door' })
  else if (entry && s) holes.push({ ...doorway(s.x - l, g + s.high), kind: 'door' })
  brick(
    k,
    [l, 0],
    [r, 0],
    base,
    top,
    tone,
    holes,
    (o) => {
      const { floor, kind } = o as Hole
      if (kind === 'door') return special ? special.draw(o) : archedDoor(k, o, tone, entry!)
      if (kind === 'cellar') {
        lowLight(k, o, cellar!.bars ?? 3)
        return wedge(k, o, 0.16, 0.1)
      }
      const f = h.floors[floor!]
      if (f.draw) f.draw(k, o)
      else sash(k, o, Math.round(o.x * 3 + l), f.columns, f.rows)
      if (!f.bare) wedge(k, o)
      if (f.guard) sillGuard(k, o, f.guard)
    },
    white
  )
  if (s) stoop(k, s, s.x, g, h.steps)
  const flank = h.flank ?? [tone, tone]
  const R = r + (h.lean ?? 0)
  roof(k, { l, r, L: l, R, dl: deep, dr: deep }, section, flank, { near: h.parapet ? 0 : 0.16, rear: 0.14, ends: [h.ends[0], h.ends[1]] })
  if (h.parapet) {
    const e = section[0][0]
    k.box((l + r) / 2, top + 0.02, -e / 2, w, 0.07, e + 0.07, dark)
    brick(k, [r, -e], [l, -e], section[0][1] - 0.2, top, tone)
    brick(k, [r, 0], [r, -e], h.ends[1], top, flank[1])
    brick(k, [l, -e], [l, 0], h.ends[0], top, flank[0])
    // A course of bricks stands out below the parapet.
    k.box((l + r) / 2, top - 0.62, 0.005, w, 0.07, 0.05, tone)
  } else {
    k.box((l + r) / 2, top - 0.07, 0.05, w, 0.1, 0.12, '#2c2b29')
    k.box((l + r) / 2, top - 0.02, 0.17, w, 0.11, 0.12, dark)
  }
  for (const x of h.pipes ?? []) downpipe(k, x, 0, grade(x, 0.2), h.parapet ? top - 0.7 : top - 0.1, dark, h.parapet)
  if (h.stack) {
    const { x = r, back: b, plan, top: y, pots } = h.stack
    chimney(k, x, b, plan, g + Math.min(...h.section.map(([, v]) => v)) - 0.3, g + y, pots, tone, 0.6)
  }
  const last = section[section.length - 1][1]
  const xs = h.rear?.xs ?? [0.27, 0.73]
  back(
    k,
    [l, R],
    -deep,
    base,
    last,
    tone,
    (h.rear?.floors ?? []).flatMap(([a, b]) => xs.map((f) => opening(f * w, 0.95, g + a, g + b, 0.1)))
  )
  k.box((l + r) / 2, last - 0.08, -deep - 0.19, w, 0.1, 0.11, dark)
  return g
}

/** Low room against the back of a house, under slates or a flat roof that falls away from it. */
export function outshot(k: Kit, [l, r]: Vec2, [near, far]: Vec2, base: number, [high, low]: Vec2, tone: string, holes: Opening[] = [], finish = slate) {
  slope(k, finish, [r + 0.06, low - 0.03, far - 0.1], [l - 0.06, low - 0.03, far - 0.1], [l - 0.06, high, near], [r + 0.06, high, near])
  gable(k, [l, far], [l, near], base, [[0, low - 0.04], [near - far, high - 0.04]], tone)
  gable(k, [r, near], [r, far], base, [[0, high - 0.04], [near - far, low - 0.04]], tone)
  back(k, [l, r], far, base, low - 0.02, tone, holes)
  k.box((l + r) / 2, low - 0.06, far - 0.14, r - l + 0.12, 0.09, 0.1, dark)
}

/** Yard building on four corners, near left and right, then far right and left. The ridge runs away from the house. */
export function shed(k: Kit, [a, b, c, d]: [Vec2, Vec2, Vec2, Vec2], base: number, eaves: number, ridge: number, tone: string, holes: Opening[] = []) {
  brick(k, d, a, base, eaves, tone)
  brick(k, b, c, base, eaves, tone, holes, (o) => sash(k, o, 2))
  const mid = (p: Vec2, q: Vec2): Vec2 => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2],
    [m, n] = [mid(a, b), mid(d, c)]
  for (const [p, q] of [
    [a, b],
    [c, d],
  ]) {
    const w = Math.hypot(p[0] - q[0], p[1] - q[1])
    if (p === c) brick(k, p, q, base, eaves, tone, [opening(w / 2, 1.2, base + 0.2, base + 2.3, 0.1)], (o) => {
      k.box(o.x, (o.sill + o.head) / 2, -0.06, o.w, o.head - o.sill, 0.06, '#56604f')
    })
    else brick(k, [b[0], b[1]], [a[0], a[1]], base, eaves, tone)
    gable(k, p === c ? c : a, p === c ? d : b, eaves, [[0, eaves], [w / 2, ridge - 0.03], [w, eaves]], tone)
  }
  const over = 0.12,
    fall = (ridge - eaves) / (Math.hypot(a[0] - b[0], a[1] - b[1]) / 2)
  const out = (p: Vec2, q: Vec2): Point => {
    const w = Math.hypot(p[0] - q[0], p[1] - q[1])
    return [p[0] + ((p[0] - q[0]) / w) * over, eaves - over * fall, p[1] + ((p[1] - q[1]) / w) * over]
  }
  slope(k, slate, out(d, c), out(a, b), [m[0], ridge, m[1]], [n[0], ridge, n[1]])
  slope(k, slate, out(b, a), out(c, d), [n[0], ridge, n[1]], [m[0], ridge, m[1]])
}

/** Square-headed door with a light over it, in a painted case with flat pilasters. */
export function casedDoor(k: Kit, o: Opening, tint: string, { frame = white, light = 0.34, reeds = 0, blocks = false } = {}) {
  const { x, w, sill: foot, head, depth } = o,
    z = -depth
  for (const s of both) {
    const u = x + s * (w / 2 + 0.1)
    k.box(u, (foot + head) / 2, 0.03, 0.22, head - foot, 0.09, frame)
    k.box(u, foot + 0.12, 0.04, 0.24, 0.24, 0.1, frame)
    for (let i = 0; i < reeds; i++) k.box(u + ((i + 0.5) / reeds - 0.5) * 0.18, (foot + 0.24 + head) / 2, 0.08, 0.02, head - foot - 0.26, 0.016, groove(frame))
    k.box(x + s * (w / 2 - 0.02), (foot + head) / 2, z / 2, 0.05, head - foot, depth, frame)
    if (blocks) k.box(u, head + 0.1, 0.05, 0.24, 0.24, 0.12, frame)
  }
  k.box(x, head + 0.1, 0.03, w + 0.42, 0.21, 0.09, frame)
  k.box(x, head + 0.24, 0.09, w + 0.56, 0.07, 0.22, frame)
  k.box(x, head - light - 0.03, z + 0.05, w - 0.06, 0.07, 0.11, frame)
  k.box(x, head - 0.02, z + 0.05, w - 0.06, 0.05, 0.11, frame)
  panel(k, x, head - light / 2, z + 0.03, w - 0.08, light, 'glass:#2c3337', 0.9, 0.6)
  panelledDoor(k, x, foot + 0.02, w - 0.08, head - light - foot - 0.08, z + 0.01, 'enamel:' + tint, [
    [0.05, 0.37],
    [0.43, 0.77],
    [0.81, 0.96],
  ], groove(tint))
}
