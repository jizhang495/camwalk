import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { panes, rect, sides, type Plot } from './fitzroyParts'
import { cover as roofsOver, masonry, Roof, wall as face, type Deck, type Eave, type Hole } from './fitzroySouthParts'
export { masonry } from './fitzroySouthParts'
import { coat } from './homeFinish'
import { plate, type Point } from './magdaleneRiver'

// Construction shared by Paradise Street, Grafton Street and James Street:
// brick and painted fronts of two storeys with sashes, arched doors, slate
// roofs with wings behind and stacks on the ridge. Points of a plan are
// [metres along the front, metres behind it], in the frame of `plot`.
// Colours are read from photographs of 2008 to 2026.
export const sooty = 'gault:#b3a283',
  pale = 'gault:#d9c9a4',
  painted = 'paintedStock:#f1efe8',
  redBrick = 'gault:#a95c42',
  cream = 'enamel:#f0ede4',
  welsh = 'slate:#8b8c90',
  clay = 'slate:#a07a68',
  black = 'metal:#2b2d2e',
  dim = 'glass:#3a4550',
  stone = 'matte:#ddd0b6'
const pot = 'matte:#b5623f'

/** Tint of a finish for blocks and faces that take no factor. */
export const small = (finish: string) => (finish.startsWith('gault:') ? coat(finish).tint : finish)

/** Points on part of an ellipse, from angle A to angle B in radians. */
export const arc = (x: number, y: number, rx: number, ry: number, a: number, b: number, n = 10): Vec2[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = a + ((b - a) * i) / n
    return [x + rx * Math.cos(t), y + ry * Math.sin(t)]
  })
/** Curved head of an opening from its right springing to its left one. */
const head = (l: number, r: number, spring: number, rise: number, pointed = false): Vec2[] => {
  if (rise <= 0) return [[r, spring], [l, spring]]
  const x = (l + r) / 2,
    half = (r - l) / 2
  if (!pointed) return arc(x, spring, half, rise, 0, Math.PI)
  // Two arcs that meet in a point. Each has its centre on the springing line.
  const R = (half * half + rise * rise) / (2 * half),
    end = Math.asin(Math.min(1, rise / R)),
    right = arc(r - R, spring, R, R, 0, end, 5)
  return [...right, ...right.slice(0, -1).reverse().map(([u, v]): Vec2 => [2 * x - u, v])]
}
export type Head = { rise?: number; pointed?: boolean }
/** Outline of an opening with a curved head. T is the springing. */
export const shape = (l: number, b: number, r: number, t: number, { rise = 0, pointed }: Head = {}): Vec2[] => [
  [l, b],
  [r, b],
  ...head(l, r, t, rise, pointed),
]
/** The sides of an opening of any outline, from the wall face back to DEEP. */
export function returns(k: Kit, ring: Vec2[], deep: number, finish: string, z = 0) {
  const tint = small(finish)
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length],
      l = Math.hypot(q[0] - p[0], q[1] - p[1])
    if (l < 0.004) return
    const [a, b, c, d]: Point[] = [[...p, z], [...q, z], [...q, z - deep], [...p, z - deep]]
    k.tri(a, b, c, tint, [[0, 0], [l, 0], [l, deep]])
    k.tri(a, c, d, tint, [[0, 0], [l, deep], [0, deep]])
  })
}
/** Curved band round the head of an opening, W metres wide and proud of the wall. */
export function hood(k: Kit, l: number, r: number, spring: number, h: Head, w: number, tint: string, out = 0.03, gap = 0) {
  const inner = head(l - gap, r + gap, spring, (h.rise ?? 0) + gap, h.pointed),
    outer = head(l - gap - w, r + gap + w, spring, (h.rise ?? 0) + gap + w, h.pointed)
  for (let i = 1; i < inner.length; i++) {
    const q: Vec2[] = [inner[i - 1], outer[i - 1], outer[i], inner[i]]
    masonry(k, q, [], tint, out)
  }
  if (out > 0.02) for (const line of [inner, outer]) returns(k, [...line, ...line.slice(1, -1).reverse()].slice(0, line.length), out, tint, out)
}

export type Lintel = { kind: 'flared' | 'flat'; tint: string; h?: number }
export type Look = {
  cols?: number
  rows?: number
  /** Rows after which the two sashes meet, or a thick transom. */
  meet?: number[]
  paint?: string
  glass?: string
  jamb?: string
  sill?: string
  deep?: number
  stile?: number
  bar?: number
  lintel?: Lintel
}
/** Sash or casement in its opening, with sill and lintel. */
export const sash =
  ({ cols = 1, rows = 2, meet = rows === 2 ? [1] : rows === 4 ? [2] : [], paint = cream, glass = dim, jamb = sooty, sill = cream, deep = 0.11, stile = 0.07, bar = 0.026, lintel }: Look = {}) =>
  (k: Kit, { l, b, r, t }: Hole) => {
    const x = (l + r) / 2
    returns(k, rect(l, b, r, t), deep, jamb)
    panes(k, x, (b + t) / 2, -deep + 0.005, r - l, t - b, cols, rows, paint, { stile, bar, glass, meet })
    if (sill !== 'none') k.box(x, b - 0.04, 0, r - l + 0.16, 0.1, 0.14, sill)
    if (!lintel) return
    const { kind, tint, h = 0.24 } = lintel,
      flare = kind === 'flared' ? 0.11 : 0
    masonry(k, [[l - 0.03, t], [r + 0.03, t], [r + 0.03 + flare, t + h], [l - 0.03 - flare, t + h]], [], tint, 0.014)
  }
/** Opening centred on X. */
export const at = (x: number, b: number, w: number, h: number, paint: Hole['paint']): Hole => ({
  l: x - w / 2,
  r: x + w / 2,
  b,
  t: b + h,
  paint,
})

export type Arch = Head & {
  cols: number
  /** Rows of panes below the springing. */
  rows: number
  meet?: number[]
  paint?: string
  glass?: string
  jamb?: string
  deep?: number
  sill?: string
}
/** Window with a curved head: panes below the springing and one light above it. */
export function archWindow(x: number, b: number, w: number, spring: number, o: Arch): Hole {
  const [l, r] = [x - w / 2, x + w / 2],
    { cols, rows, meet = [], paint = cream, glass = dim, jamb = sooty, deep = 0.16, sill = stone, rise = 0.5 } = o,
    ring = shape(l, b, r, spring, o)
  return {
    l,
    b,
    r,
    t: spring + rise,
    ring,
    paint(k) {
      returns(k, ring, deep, jamb)
      panes(k, x, (b + spring) / 2, -deep + 0.005, w, spring - b, cols, rows, paint, { stile: 0.07, glass, meet })
      plate(k, shape(l, spring, r, spring, o), [], glass, -deep + 0.02)
      hood(k, l + 0.07, r - 0.07, spring, { ...o, rise: rise - 0.07 }, 0.07, paint, -deep + 0.05)
      if (sill !== 'none') k.box(x, b - 0.06, 0.01, w + 0.16, 0.12, 0.16, sill)
    },
  }
}

export type Leaf = Head & {
  /** Colour of the door itself. */
  leaf: string
  frame?: string
  /** Six or four panels, upright boards, or two rows of small panes above panels. */
  face?: 'six' | 'four' | 'boards' | 'glazed'
  /** Height of the light over the door inside a straight head. */
  light?: number
  /** What fills the curved head. */
  fill?: string
  /** Colour and width of the band round the head. */
  arch?: [tint: string, w: number]
  jamb?: string
  deep?: number
  step?: string
  number?: string
}
/** Door in its opening, H metres high up to the springing. */
export function door(x: number, y: number, w: number, h: number, o: Leaf): Hole {
  const [l, r] = [x - w / 2, x + w / 2],
    { leaf, frame = cream, face = 'six', light = 0, fill = dim, jamb = sooty, deep = 0.16, step = 'matte:#bdb7aa', rise = 0 } = o,
    ring = shape(l, y - 0.35, r, y + h, o)
  return {
    l,
    b: y - 0.35,
    r,
    t: y + h + rise,
    ring,
    paint(k) {
      const z = -deep,
        top = h - light,
        shade = 'enamel:#' + darker(leaf)
      returns(k, ring, deep + 0.02, jamb)
      k.box(x, y + top / 2, z, w - 0.1, top, 0.05, leaf)
      for (const s of sides) k.box(x + s * (w / 2 - 0.03), y + h / 2, z + 0.03, 0.08, h, 0.07, frame)
      k.box(x, y + top - 0.03, z + 0.032, w - 0.14, 0.07, 0.07, frame)
      if (light) {
        k.box(x, y + h - light / 2, z, w - 0.1, light, 0.03, dim)
        k.box(x, y + h - 0.03, z + 0.032, w - 0.14, 0.06, 0.07, frame)
      }
      if (rise) {
        masonry(k, shape(l, y + h, r, y + h, o), [], fill, z + 0.03)
        if (fill === dim) k.box(x, y + h, z + 0.05, w, 0.07, 0.07, frame)
      }
      const u = w - 0.24,
        rows: [number, number][] = face === 'six' ? [[0.17, 0.3], [0.52, 0.32], [0.82, 0.14]] : face === 'four' ? [[0.24, 0.36], [0.7, 0.42]] : []
      for (const [m, q] of rows) for (const s of sides) k.box(x + (s * u) / 4, y + top * m, z + 0.03, u / 2 - 0.07, top * q - 0.06, 0.02, shade)
      if (face === 'boards') for (let i = 1; i < 6; i++) k.box(x - u / 2 - 0.05 + ((u + 0.1) * i) / 6, y + top / 2, z + 0.026, 0.014, top - 0.1, 0.012, shade)
      if (face === 'glazed') {
        for (const s of sides) k.box(x + (s * u) / 4, y + top * 0.2, z + 0.03, u / 2 - 0.07, top * 0.28, 0.02, shade)
        panes(k, x, y + top * 0.68, z + 0.03, u, top * 0.54, 3, 3, leaf, { stile: 0.05, glass: dim })
      }
      k.box(x + u / 2 - 0.02, y + top * 0.48, z + 0.06, 0.05, 0.07, 0.07, 'metal:#c2ab6c')
      k.box(x, y + top * 0.42, z + 0.035, 0.24, 0.05, 0.02, 'metal:#b79f63')
      if (o.number) k.sign(x, y + top * 0.9, z + 0.045, 0.2, 0.13, o.number, 'transparent', '#d9c58c', 0, { border: false, height: 0.8 })
      k.box(x, y - 0.13, -deep / 2 + 0.05, w - 0.02, 0.3, deep + 0.18, step)
      if (o.arch) hood(k, l, r, y + h, o, o.arch[1], o.arch[0], 0.02)
    },
  }
}
/** A colour at three quarters of its strength, for mouldings. */
export function darker(finish: string, by = 0.76) {
  const n = parseInt(finish.split('#')[1], 16)
  return [n >> 16, (n >> 8) & 255, n & 255]
    .map((c) => Math.round(c * by).toString(16).padStart(2, '0'))
    .join('')
}

/** Height of the roofs over a point. Beside them, that of the nearest edge within half a metre. */
export const cover = (roofs: Roof[], decks: Deck[] = []) => {
  const over = roofsOver(roofs, decks)
  return (p: Vec2) => {
    for (const r of [0, 0.08, 0.16, 0.25, 0.35, 0.55]) {
      const h = Math.max(...Array.from({ length: 8 }, (_, i) => over([p[0] + r * Math.cos((i * Math.PI) / 4), p[1] + r * Math.sin((i * Math.PI) / 4)])))
      if (Number.isFinite(h)) return h
    }
    return -Infinity
  }
}

/** Openings down to the ground end just above the foot of the wall, so that they stay inside it. */
const lifted = (holes: Hole[], base: number) =>
  holes.map((h): Hole => ({ ...h, b: Math.max(h.b, base + 0.03), ring: h.ring?.map(([x, y]): Vec2 => [x, Math.max(y, base + 0.03)]) }))
/** Wall from A to B up to the roof, with its openings cut out. */
export function wall(k: Kit, a: Vec2, b: Vec2, base: number, top: number | ((p: Vec2) => number), tint: string, holes: Hole[] = [], coping?: string) {
  face(k, a, b, base, top, tint, lifted(holes, base), coping)
}
/** Every wall of the outline that has not been drawn by hand. */
export function otherWalls(k: Kit, p: Plot, drawn: number[], top: (q: Vec2) => number, tint: string, coping?: string, holes: Record<number, Hole[]> = {}) {
  p.ring.forEach((a, i) => {
    if (!drawn.includes(i)) wall(k, a, p.ring[(i + 1) % p.ring.length], p.base, top, tint, holes[i], coping)
  })
}

/** Part of the front from S0 to S1. Openings are given in the frame of the whole front. */
export function front(k: Kit, p: Plot, s0: number, s1: number, top: number | ((q: Vec2) => number), face: string, holes: Hole[], d = 0) {
  wall(
    k,
    [s0, d],
    [s1, d],
    p.base,
    top,
    face,
    holes.map((h) => ({
      ...h,
      l: h.l - s0,
      r: h.r - s0,
      ring: h.ring?.map(([x, y]): Vec2 => [x - s0, y]),
      // Painters draw in the frame of the front, so move them with the wall.
      paint: h.paint && ((kit: Kit) => kit.at(-s0, 0, 0, 0, () => h.paint!(kit, h))),
    }))
  )
}

export type Main = {
  s: Vec2
  d: Vec2
  /** Height of the front eave, the ridge and the rear eave above the pavement. */
  e: number
  ridge: number
  at: number
  rear: number
  tint?: string
  /** How far the roof passes the gables at its left and right end. */
  ends?: Vec2
  out?: number
}
/** Roof with its ridge along the street. */
export function main({ s: [l, r], d: [f, b], e, ridge, at, rear, tint = welsh, ends = [0.05, 0.05], out = 0.18 }: Main) {
  return new Roof(
    [
      { a: [l, f], b: [r, f], h: e, slope: (ridge - e) / (at - f), out },
      { a: [r, f], b: [r, b], out: ends[1] },
      { a: [r, b], b: [l, b], h: rear, slope: (ridge - rear) / (b - at), out },
      { a: [l, b], b: [l, f], out: ends[0] },
    ],
    tint
  )
}
/** Roof over a wing, with its ridge away from the street and a gable at its end. */
export function wing([l, r]: Vec2, [f, b]: Vec2, e: number, ridge: number, tint = welsh, out = 0.12) {
  const slope = (ridge - e) / ((r - l) / 2),
    eave = { h: e, slope, out }
  return new Roof(
    [
      { a: [l, f], b: [r, f], out: 0, bare: true },
      { a: [r, f], b: [r, b], ...eave },
      { a: [r, b], b: [l, b], out: 0.08 },
      { a: [l, b], b: [l, f], ...eave },
    ],
    tint
  )
}
/** One slope that falls away from the street. */
export function lean([l, r]: Vec2, [f, b]: Vec2, high: number, low: number, tint = welsh) {
  return new Roof(
    [
      { a: [l, f], b: [r, f], out: 0, bare: true },
      { a: [r, f], b: [r, b], out: 0.04 },
      { a: [r, b], b: [l, b], h: low, slope: (high - low) / (b - f), out: 0.12 },
      { a: [l, b], b: [l, f], out: 0.04 },
    ],
    tint
  )
}
/** Eaves all round, for hipped roofs. */
export const hips = (ring: Vec2[], h: number, slope: number, tint = welsh, out = 0.3) =>
  new Roof(ring.map((a, i): Eave => ({ a, b: ring[(i + 1) % ring.length], h, slope, out })), tint)

/** Brick stack with its pots in a row along X. Give the depth of its middle. */
export function stack(k: Kit, s: number, d: number, foot: number, top: number, w: number, deep: number, pots: number, finish = sooty) {
  const tint = small(finish)
  k.box(s, (foot + top) / 2, -d, w, top - foot, deep, tint)
  k.box(s, top - 0.24, -d, w + 0.1, 0.09, deep + 0.1, tint)
  k.box(s, top - 0.03, -d, w + 0.12, 0.13, deep + 0.12, tint)
  const long = w >= deep,
    run = (long ? w : deep) - 0.36
  for (let i = 0; i < pots; i++) {
    const u = pots > 1 ? (i / (pots - 1) - 0.5) * run : 0,
      h = i % 2 ? 0.46 : 0.4
    k.cyl(long ? s + u : s, top + 0.03 + h / 2, long ? -d : -d + u, 0.1, 0.125, h, pot, 7)
  }
}

/** Raised quoins on alternate courses at the corner of a wall face. DIR points from the corner along the wall. */
export function quoins(k: Kit, x: number, dir: 1 | -1, low: number, high: number, tint: string, wide = 0.34, step = 0.3, out = 0.012) {
  for (let y = low, i = 0; y < high - 0.02; y += step, i++) {
    const w = i % 2 ? wide : wide * 0.62,
      t = Math.min(high, y + step)
    masonry(k, dir > 0 ? rect(x, y, x + w, t) : rect(x - w, y, x, t), [], tint, out)
  }
}

/** Paving inside the outline, under an open ground floor. */
export function pave(k: Kit, ring: Vec2[], tint: string) {
  if (k.scope === 'district') terrain(k, () => k.convexGround(ring.map(([s, d]): Vec2 => [s, -d]), 0.006, tint))
}
