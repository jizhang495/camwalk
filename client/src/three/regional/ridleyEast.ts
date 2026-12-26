import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { course, hoodMould, label, mullion, orders, string, strip, wall } from './newCourtStone'
import { plane, sheet } from './newnhamGate'
import {
  bar,
  both,
  fill,
  headAt,
  light,
  parallel,
  pierced,
  pitch,
  quad,
  rake,
  type Light,
  type Line,
  type Point,
} from './selwynStone'

// Masonry of the east range of Ridley Hall, in the Tudor manner of Charles
// Luck: red brick, stone mullions, battlements between small coped gables
// and ribbed stacks. Heights are metres above the foundation. In the space
// of a wall X runs from its left end and +Z faces outdoors.
export const brick = 'brick:#ecc0a4',
  // The same brick on loose faces, which the shader leaves brighter than boxes.
  face = sheet(brick),
  flue = 'brick:#d5a78c',
  cap = 'brick:#b98468',
  dress = 'stone:#dccba8',
  aged = 'stone:#a3977f',
  tile = 'slate:#b9968a',
  ridgeTile = 'slate:#c4735a',
  pane = 'glass:#2b3440',
  cames = '#59605f',
  iron = 'enamel:#1f2424',
  oak = 'matte:#5a4330',
  lead = 'felt:#66686a'

export type Win = {
  x: number
  /** Lights side by side. */
  n: number
  sill: number
  top: number
  /** Width of one light. */
  w?: number
  /** Levels of the cross bars. */
  bars?: number[]
  /** Round heads within the square frame, on the top row only or on all. */
  heads?: 'top' | 'all'
  /** Drip mould with turned ends. */
  drip?: boolean
  /** Large panes in black casements, as in the Principal's Lodge. */
  clear?: boolean
  /** Without its stone frame, where it stands in a stone bay. */
  bare?: boolean
}
const post = 0.11,
  depth = 0.18
const reach = ({ n, w = 0.5 }: Win) => (n * w + (n - 1) * post) / 2
export const hole = (o: Win): Light => light(o.x, reach(o) * 2, o.sill, o.top, 0, 0, dress)

/** Upright and level bars of lead or iron in one light, as flat strips. */
function grid(k: Kit, l: number, r: number, low: number, high: number, z: number, clear: boolean) {
  const line = (a: number, b: number, c: number, d: number, tint: string) =>
    quad(k, [a, c, z], [b, c, z], [b, d, z], [a, d, z], tint)
  const t = 0.032,
    tint = clear ? iron : cames
  line(l, l + t, low, high, iron)
  line(r - t, r, low, high, iron)
  line(l + t, r - t, low, low + t, iron)
  line(l + t, r - t, high - t, high, iron)
  if (clear) {
    if (high - low > 1) line(l + t, r - t, (low + high) / 2 - 0.02, (low + high) / 2 + 0.02, tint)
    return
  }
  const cols = Math.max(2, Math.round((r - l) / 0.17)),
    rows = Math.max(2, Math.round((high - low) / 0.23))
  for (let i = 1; i < cols; i++) {
    const x = l + ((r - l) * i) / cols
    line(x - 0.007, x + 0.007, low + t, high - t, tint)
  }
  for (let i = 1; i < rows; i++) {
    const y = low + ((high - low) * i) / rows
    line(l + t, r - t, y - 0.007, y + 0.007, tint)
  }
}

/** Stone over a rounded light, up to a square head. */
export function round(k: Kit, x: number, r: number, spring: number, top: number, z: number, tint = dress) {
  const n = 3,
    rise = top - spring - 0.03
  for (const s of both)
    for (let i = 0; i < n; i++) {
      const [a, b] = [Math.sin((Math.PI * i) / (2 * n)), Math.sin((Math.PI * (i + 1)) / (2 * n))]
      const p: Point = [x + s * r * a, spring + headAt(a, r, rise), z],
        q: Point = [x + s * r * b, spring + headAt(b, r, rise), z],
        u: Point = [x + s * r * b, top, z],
        v: Point = [x + s * r * a, top, z]
      if (s > 0) quad(k, p, q, u, v, tint)
      else quad(k, q, p, v, u, tint)
    }
}

/** A mullioned window. Cut the wall with `hole` first. */
export function window(k: Kit, o: Win, tint = dress) {
  const { x, n, sill, top, w = 0.5, bars = [], heads, clear = false, bare = false } = o
  const half = reach(o),
    l = x - half,
    r = x + half,
    f = 0.16,
    z = bare ? 0 : 0.012
  if (!bare) {
    // The frame lies flush with the brick, its jambs in long and short stones.
    quad(k, [l - f, top, z], [r + f, top, z], [r + f, top + f, z], [l - f, top + f, z], tint)
    const count = Math.max(3, 2 * Math.round((top - sill) / 0.56) + 1),
      h = (top + f - sill) / count
    for (const s of both) {
      const edge = x + s * half,
        side = (a: number, b: number, c: number, d: number) =>
          quad(k, [Math.min(a, b), c, z], [Math.max(a, b), c, z], [Math.max(a, b), d, z], [Math.min(a, b), d, z], tint) // prettier-ignore
      side(edge, edge + s * f, sill, top)
      for (let i = 0; i < count; i += 2)
        side(edge + s * f, edge + s * (f + 0.13), sill + i * h, sill + (i + 1) * h)
    }
    k.box(x, sill - 0.07, 0.03, 2 * half + 2 * f + 0.1, 0.14, 0.13, tint)
  }
  const uv = (a: number, b: number, c: number, d: number): Vec2[] => [
    [a, c],
    [b, c],
    [b, d],
    [a, d],
  ]
  quad(k, [l, sill, z], [l, sill, -depth], [l, top, -depth], [l, top, z], tint, uv(0, depth, sill, top), [1, 0.62]) // prettier-ignore
  quad(k, [r, sill, -depth], [r, sill, z], [r, top, z], [r, top, -depth], tint, uv(0, depth, sill, top), [0.62, 1]) // prettier-ignore
  quad(k, [l, top, -depth], [r, top, -depth], [r, top, z], [l, top, z], tint, uv(l, r, 0, depth), [0.55, 0.55])
  quad(k, [l, sill, z], [r, sill, z], [r, sill + 0.05, -depth], [l, sill + 0.05, -depth], tint)
  quad(k, [l, sill, -depth], [r, sill, -depth], [r, top, -depth], [l, top, -depth], pane)
  const levels = [sill + 0.05, ...bars, top]
  for (let i = 0; i < n; i++) {
    const a = l + i * (w + post),
      b = a + w
    if (i) mullion(k, a - post / 2, sill, top, -0.035, post, -depth, tint)
    for (let j = 1; j < levels.length; j++) {
      const low = levels[j - 1] + (j > 1 ? 0.05 : 0),
        high = levels[j] - (j < levels.length - 1 ? 0.05 : 0)
      grid(k, a, b, low, high, 0.012 - depth, clear)
      if (heads === 'all' || (heads && j === levels.length - 1))
        round(k, a + w / 2, w / 2, high - w * 0.62, high, -0.06, tint)
    }
  }
  for (const y of bars) k.box(x, y, -depth / 2 - 0.022, 2 * half, 0.1, depth - 0.045, tint)
  if (o.drip) label(k, x, half + 0.1, top + f + 0.13, 0.4, aged)
}

/** A pointed window of two or more lights below tracery, in a moulded frame. */
export type Gothic = {
  x: number
  half: number
  sill: number
  spring: number
  rise: number
  n: number
  bar: number
}
const gothicLight = (o: Gothic) => light(o.x, o.half * 2, o.sill, o.spring, o.rise, 0, dress)
export const gothicHole = (o: Gothic) => parallel(gothicLight(o), 0.17)
export function gothic(k: Kit, o: Gothic) {
  const g = gothicLight(o),
    { x, half, sill, spring, rise, n, bar: middle } = o
  orders(k, g, 0.17, 0, 0.2, 1, [dress])
  hoodMould(k, g, 0.27, 0, 0.1, 0.12, aged, 0.12)
  k.box(x, sill - 0.08, 0.02, 2 * half + 0.5, 0.16, 0.16, dress)
  quad(k, [x - half, sill, 0], [x + half, sill, 0], [x + half, sill + 0.06, -0.2], [x - half, sill + 0.06, -0.2], dress) // prettier-ignore
  // Short jamb stones that bond with the brick.
  for (const s of both)
    for (let y = sill + 0.1; y < spring; y += 0.62) {
      const a = x + s * (half + 0.17),
        b = a + s * 0.14
      quad(k, [Math.min(a, b), y, 0.01], [Math.max(a, b), y, 0.01], [Math.max(a, b), y + 0.3, 0.01], [Math.min(a, b), y + 0.3, 0.01], dress) // prettier-ignore
    }
  fill(k, { ...g, w: g.w + 0.04 }, -0.21, pane)
  const w = (2 * half) / n
  const crown = (u: number) => spring + headAt((u - x) / half, half, rise)
  for (let i = 0; i < n; i++) {
    const c = x - half + (i + 0.5) * w,
      r = w / 2 - 0.04
    grid(k, c - r, c + r, sill + 0.06, middle - 0.05, -0.198, false)
    grid(k, c - r, c + r, middle + 0.05, spring, -0.198, false)
    round(k, c, r + 0.02, middle - 0.05 - r, middle - 0.03, -0.13)
    const peak = Math.min(spring + r * 0.9, crown(c) - 0.05)
    bar(
      k,
      [
        [c - r, spring - 0.12],
        [c - r * 0.72, spring + (peak - spring) * 0.55],
        [c, peak],
        [c + r * 0.72, spring + (peak - spring) * 0.55],
        [c + r, spring - 0.12],
      ],
      -0.12,
      0.07,
      0.08,
      dress
    )
    if (i) mullion(k, c - w / 2, sill, Math.min(spring + 0.1, crown(c - w / 2)), -0.1, 0.11, -0.2, dress)
  }
  // Two curved bars part the head above the lights into a small eye.
  if (n === 2)
    for (const s of both)
      bar(
        k,
        [
          [x, spring + 0.02],
          [x + s * half * 0.2, spring + rise * 0.42],
          [x + s * half * 0.12, spring + rise * 0.72],
          [x, spring + rise * 0.95],
        ],
        -0.12,
        0.06,
        0.08,
        dress
      )
  k.box(x, middle, -0.16, 2 * half, 0.1, 0.1, dress)
}

/** A string course or plinth moulding along a wall. */
export const band = (k: Kit, l: number, r: number, y: number, h = 0.17, out = 0.12, tint = aged) =>
  strip(k, l, r, 0, string(y, y + h, out), tint, true)
/** Brick plinth below two courses of splayed stone. */
export function plinth(k: Kit, l: number, r: number, base: number, top = 0.62) {
  strip(
    k,
    l,
    r,
    0,
    [
      [0.1, base],
      [0.1, top - 0.12],
    ],
    face,
    true
  )
  strip(
    k,
    l,
    r,
    0,
    [
      [0.11, top - 0.12],
      [0.12, top],
      [0.05, top + 0.1],
      [0, top + 0.14],
    ],
    dress,
    true
  )
}

/** Gable in a wall: middle, half width, and the levels of its foot and point. */
export type Gable = { x: number; half: number; foot: number; apex: number }
/** The top of a wall with gables rising out of it. */
export function skyline(w: number, top: number, gables: Gable[]): Line {
  const points: Vec2[] = []
  const add = (x: number, y: number) => {
    const last = points[points.length - 1]
    points.push([last && x <= last[0] ? last[0] + 0.002 : x, y])
  }
  add(0, gables.some((g) => g.x - g.half < 0.02) ? gables[0].foot : top)
  for (const { x, half, foot, apex } of gables) {
    if (x - half > 0.02) add(x - half, top)
    add(x - half, foot)
    add(x, apex)
    add(x + half, foot)
    if (x + half < w - 0.02) add(x + half, top)
  }
  const end = gables[gables.length - 1]
  if (!end || end.x + end.half < w - 0.02) add(w, top)
  return points
}
/** Stone coping, kneelers and finial of a gable. */
export function coping(k: Kit, { x, half, foot, apex }: Gable, { finial = 0.9, thick = 0.14 } = {}) {
  const z = -0.13,
    deep = 0.42
  for (const s of both) {
    rake(k, x + s * (half + 0.02), foot + 0.02, x, apex + 0.05, thick, z, deep, aged)
    k.box(x + s * (half - 0.08), foot - 0.06, z + 0.01, 0.4, 0.26, deep + 0.03, dress)
    // Bond stones that reach from the coping into the brick.
    for (const t of half > 1.5 ? [0.3, 0.66] : [0.5]) {
      const px = x + s * half * (1 - t),
        py = foot + (apex - foot) * t
      quad(k, [px - 0.17, py - 0.42, 0.011], [px + 0.17, py - 0.42, 0.011], [px + 0.17 * (s > 0 ? 0.2 : 1), py - 0.05, 0.011], [px - 0.17 * (s > 0 ? 1 : 0.2), py - 0.05, 0.011], dress) // prettier-ignore
    }
  }
  k.box(x, apex + 0.02, z, 0.3, 0.3, deep + 0.02, dress)
  if (!finial) return
  k.cyl(x, apex + 0.2 + finial * 0.3, z, 0.055, 0.1, finial * 0.6, dress, 6)
  k.cyl(x, apex + 0.2 + finial * 0.66, z, 0.12, 0.06, finial * 0.14, dress, 6)
  k.cyl(x, apex + 0.2 + finial * 0.84, z, 0.03, 0.1, finial * 0.24, dress, 6)
}

/** Tiles on both sides of a small gable, back to where the main slope swallows its ridge. */
export function cross(k: Kit, { x, half, foot, apex }: Gable, back: number) {
  for (const s of both)
    plane(
      k,
      [
        [x + s * half, foot, -0.12],
        [x, apex - 0.05, -0.12],
        [x, apex - 0.05, -back],
      ],
      tile
    )
  k.rod(x, apex - 0.02, -0.3, x, apex - 0.02, -back, 0.075, ridgeTile, 5)
}

/** A gabled roof between two eaves, from one end to the other along X or Z. */
export function gabled(
  k: Kit,
  along: 'x' | 'z',
  [from, to]: Vec2,
  [a, m, b]: [number, number, number],
  [low, ridge, high]: [number, number, number],
  tint = tile
) {
  const p = (t: number, u: number, y: number): Point => (along === 'x' ? [t, y, u] : [u, y, t])
  pitch(k, p(from, a, low), p(to, a, low), p(to, m, ridge), p(from, m, ridge), tint)
  pitch(k, p(to, b, high), p(from, b, high), p(from, m, ridge), p(to, m, ridge), tint)
  const [c, d] = [p(from, m, ridge + 0.03), p(to, m, ridge + 0.03)]
  k.rod(...c, ...d, 0.1, ridgeTile, 5)
}

export type Crown = { foot: number; gap: number; top: number }
/** Battlements: a string, a brick parapet and coped merlons, with a merlon at each end. */
export function battlements(
  k: Kit,
  l: number,
  r: number,
  { foot, gap, top }: Crown,
  pitchTo = 1.05,
  slot = 0.4,
  z = 0
) {
  const w = r - l,
    n = Math.max(1, Math.round((w + slot) / pitchTo)),
    solid = (w - (n - 1) * slot) / n,
    thick = 0.3
  strip(k, l, r, z, string(foot - 0.02, foot + 0.18, 0.15), aged, true)
  k.box((l + r) / 2, (foot + gap) / 2, z - thick / 2, w, gap - foot, thick, brick)
  for (let i = 0; i < n; i++) {
    const m = l + solid / 2 + i * (solid + slot)
    k.box(m, (gap + top) / 2 - 0.05, z - thick / 2, solid, top - gap - 0.1, thick, brick)
    k.box(m, top - 0.05, z - thick / 2, solid + 0.12, 0.1, thick + 0.14, aged)
    if (i < n - 1)
      k.box(m + (solid + slot) / 2, gap + 0.04, z - thick / 2 + 0.01, slot + 0.2, 0.11, thick + 0.06, dress)
  }
}

/** A stepped buttress in brick with stone set-offs. */
export function buttress(k: Kit, x: number, w: number, base: number, stages: [top: number, out: number][]) {
  const l = x - w / 2,
    r = x + w / 2
  let low = base
  stages.forEach(([top, out], i) => {
    const next = stages[i + 1]?.[1] ?? 0,
      foot = top - Math.min(0.5, (out - next) * 1.5)
    k.box(x, (low + foot) / 2, out / 2 - 0.05, w, foot - low, out + 0.1, brick)
    const side: Vec2[] = [
      [0, foot],
      [out, foot],
      [next, top],
      [0, top],
    ]
    // Stone slope with a drip, and brick behind it.
    quad(k, [l - 0.03, foot, out + 0.03], [r + 0.03, foot, out + 0.03], [r + 0.03, top, next], [l - 0.03, top, next], aged) // prettier-ignore
    k.box(x, foot - 0.05, out / 2 + 0.02, w + 0.06, 0.12, out + 0.05, aged)
    for (const s of both) {
      const u = s < 0 ? l - 0.03 : r + 0.03,
        ring = (s < 0 ? side : side.slice().reverse()).map(([z, y]): Point => [u, y, z])
      quad(k, ring[0], ring[1], ring[2], ring[3], aged, s < 0 ? side : side.slice().reverse())
    }
    low = top - 0.02
  })
}

/** Cast iron downpipe with a square head. */
export function downpipe(k: Kit, x: number, top: number, foot: number, z = 0) {
  k.rod(x, foot, z + 0.11, x, top - 0.2, z + 0.11, 0.05, iron, 6)
  k.box(x, top - 0.12, z + 0.13, 0.26, 0.26, 0.22, iron)
  k.box(x, top + 0.02, z + 0.13, 0.32, 0.05, 0.27, iron)
  for (let y = foot + 0.9; y < top - 0.6; y += 1.9) k.box(x, y, z + 0.09, 0.19, 0.07, 0.17, iron)
}

/** A long ribbed stack with a corbelled head and a row of pots. W runs along X. */
export function stack(
  k: Kit,
  x: number,
  z: number,
  w: number,
  d: number,
  foot: number,
  top: number,
  pots: number,
  turn = 0
) {
  const neck = top - 0.72
  k.at(x, 0, z, turn, () => {
    k.box(0, (foot + neck) / 2, 0, w, neck - foot, d, flue)
    const n = Math.max(2, Math.round(w / 0.42)),
      m = Math.max(2, Math.round(d / 0.42))
    for (let i = 0; i < n; i++)
      k.box(((i + 0.5) / n - 0.5) * w, (foot + neck) / 2, 0, 0.17, neck - foot, d + 0.17, flue)
    for (let i = 0; i < m; i++)
      k.box(0, (foot + neck) / 2, ((i + 0.5) / m - 0.5) * d, w + 0.17, neck - foot, 0.17, flue)
    ;[
      [0, 0.12, 0.26],
      [0.12, 0.13, 0.38],
      [0.25, 0.2, 0.28],
      [0.45, 0.13, 0.42],
      [0.58, 0.14, 0.3],
    ].forEach(([y, h, by], i) => k.box(0, neck + y + h / 2, 0, w + by, h, d + by, i % 2 ? cap : flue))
    for (let i = 0; i < pots; i++) {
      const u = ((i + 0.5) / pots - 0.5) * (w - 0.1)
      k.cyl(u, top + 0.22, 0, 0.1, 0.13, 0.48, '#c3a27c', 8)
      k.cyl(u, top + 0.45, 0, 0.13, 0.13, 0.06, '#b8966f', 8)
    }
  })
}
/** A single octagonal flue on a square foot. */
export function shaft(k: Kit, x: number, z: number, r: number, foot: number, base: number, top: number) {
  k.box(x, (foot + base) / 2, z, r * 2.3, base - foot, r * 2.3, flue)
  k.box(x, base + 0.03, z, r * 2.5, 0.1, r * 2.5, aged)
  const eight = (low: number, high: number, half: number, tint: string) => {
    for (const t of [0, Math.PI / 4])
      k.box(x, (low + high) / 2, z, half * 2, high - low, half * 0.828, tint, 0, t)
    for (const t of [Math.PI / 2, (3 * Math.PI) / 4])
      k.box(x, (low + high) / 2, z, half * 2, high - low, half * 0.828, tint, 0, t)
  }
  eight(base + 0.06, top - 0.6, r, flue)
  eight(top - 0.62, top - 0.48, r + 0.1, cap)
  eight(top - 0.48, top - 0.3, r + 0.03, flue)
  eight(top - 0.3, top - 0.14, r + 0.15, cap)
  eight(top - 0.14, top, r + 0.09, flue)
  k.cyl(x, top + 0.18, z, 0.12, 0.15, 0.4, '#c3a27c', 8)
}

export type Storey = {
  low: number
  high: number
  tint: string
  /** Windows of the front and of each canted side: sill, head and cross bars. */
  glass?: { sill: number; top: number; bars: number[]; heads?: 'top' | 'all' }
}
export type BayShape = { half: number; front: number; out: number; n: number; w?: number; clear?: boolean }
export const bayPlan = ({ half, front, out }: Pick<BayShape, 'half' | 'front' | 'out'>, by = 0): Vec2[] => [
  [-half - by, 0],
  [-front - by * 0.6, out + by],
  [front + by * 0.6, out + by],
  [half + by, 0],
]
/** A canted bay about its middle, storey by storey. */
export function canted(k: Kit, shape: BayShape, storeys: Storey[]) {
  const plan = bayPlan(shape)
  for (let i = 1; i < plan.length; i++)
    wall(k, plan[i - 1], plan[i], (w) => {
      const main = i === 2
      for (const { low, high, tint, glass } of storeys) {
        const o: Win | undefined = glass && {
          x: w / 2,
          n: main ? shape.n : 1,
          w: main ? shape.w : Math.min(shape.w ?? 0.5, w - 0.36),
          clear: shape.clear,
          bare: true,
          ...glass,
        }
        pierced(k, 0, w, low, high, tint, o ? [hole(o)] : [])
        if (o) window(k, o, tint)
      }
    })
}
/** A moulding round a bay. */
export const around = (
  k: Kit,
  shape: Pick<BayShape, 'half' | 'front' | 'out'>,
  y: number,
  h = 0.17,
  out = 0.13,
  tint = aged
) => course(k, bayPlan(shape), string(y, y + h, out), tint, { caps: false })
/** Battlements of stone or brick on a bay, over a flat lead. */
export function bayCrown(
  k: Kit,
  shape: Pick<BayShape, 'half' | 'front' | 'out'>,
  foot: number,
  top: number,
  tint: string
) {
  const plan = bayPlan(shape),
    gap = foot + (top - foot) * 0.48
  for (let i = 1; i < plan.length; i++)
    wall(k, plan[i - 1], plan[i], (w) => {
      const n = i === 2 ? Math.max(2, Math.round((w + 0.3) / 0.85)) : 1,
        slot = 0.32,
        solid = i === 2 ? (w - (n - 1) * slot) / n : w * 0.6
      k.box(w / 2, (foot + gap) / 2, -0.12, w, gap - foot, 0.24, tint)
      for (let j = 0; j < n; j++) {
        const x = i === 2 ? solid / 2 + j * (solid + slot) : w / 2
        k.box(x, (gap + top) / 2 - 0.04, -0.12, solid, top - gap - 0.08, 0.24, tint)
        k.box(x, top - 0.04, -0.11, solid + 0.1, 0.09, 0.34, aged)
      }
      k.box(w / 2, gap + 0.01, -0.11, w, 0.06, 0.28, dress)
    })
  const roof = plan.map(([x, z]): Point => [x * 0.98, gap - 0.12, z * 0.98])
  quad(k, roof[0], roof[1], roof[2], roof[3], lead)
}

/** Four thin faces of a level cover over a convex ring in map metres. */
export function cover(k: Kit, ring: Vec2[], y: number, tint = lead) {
  const area = ring.reduce((s, [x, z], i) => {
    const [u, v] = ring[(i + 1) % ring.length]
    return s + z * u - x * v
  }, 0)
  const points = (area > 0 ? ring : ring.slice().reverse()).map(([x, z]): Point => [x, y, z])
  for (let i = 2; i < points.length; i++) k.tri(points[0], points[i - 1], points[i], tint)
}

/** Shield in a panel with a round head, between the windows of the great oriel. */
export function shield(k: Kit, x: number, low: number, high: number, w: number) {
  const m = (low + high) / 2,
    z = 0.02,
    s = Math.min(w * 0.33, 0.19)
  round(k, x, w / 2 - 0.03, high - w * 0.45, high, z, dress)
  quad(k, [x - w / 2 + 0.03, low, 0.006], [x + w / 2 - 0.03, low, 0.006], [x + w / 2 - 0.03, high, 0.006], [x - w / 2 + 0.03, high, 0.006], aged) // prettier-ignore
  k.box(x, m + 0.05, 0.03, s * 2, s * 1.6, 0.05, dress)
  k.tri([x - s, m + 0.05 - s * 0.8, 0.054], [x, m - s * 1.75, 0.045], [x + s, m + 0.05 - s * 0.8, 0.054], dress)
  k.box(x, m + 0.06, 0.056, s * 1.2, 0.05, 0.02, aged)
  k.box(x, m + 0.06, 0.056, 0.05, s * 1.2, 0.02, aged)
}
export { both, course, fill, hoodMould, light, orders, parallel, pierced, plane, quad, strip, wall }
export type { Light, Line, Point }
