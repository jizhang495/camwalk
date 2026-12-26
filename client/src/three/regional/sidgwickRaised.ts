import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { cover, cutWall, hole, lining, pane, quad, type Hole, type Point } from './sidgwickFronts'
import {
  bay,
  courtLevel,
  heights,
  origin,
  pierPlaces,
  pierRing,
  turn,
  type Wing,
  type wings,
} from './sidgwickRaisedPlan'

// Fronts, undercroft and roof of the Raised Faculty Building. The three outlines
// share these painters. Sources and estimates are listed in blocks/w26378136.ts.
// Each wing is drawn in its own frame: X along the front, +Z out of it, heights
// above the court.
export const finish = {
  stone: 'portland:#e2e9f6',
  joint: 'portland:#b9bfcb',
  concrete: 'asphalt:#dadcd4',
  soffit: 'plaster:#b9c6d8',
  pier: 'asphalt:#d3d2c9',
  hollow: 'matte:#eef3fb',
  black: 'enamel:#1f2226',
  fascia: 'metal:#25282b',
  frame: 'metal:#d4d8d8',
  bar: 'metal:#2c3033',
  /** Panes with pale curtains behind them, as in the strips of the south and east wings. */
  curtains: ['glass:#8d9a9b', 'glass:#7b898c', 'glass:#a0abaa', 'glass:#6f7d81'],
  glass: ['glass:#43525a', 'glass:#4d5d64', 'glass:#3a474e', 'glass:#56666b'],
}
const { slabLow, slabTop, wallTop, roof, flat } = heights,
  proud = 0.15,
  overhang = 0.35,
  recess = 0.28

/** Paint in the frame of a wing. The three outlines have three foundations, but one level. */
export function inFrame(k: Kit, site: Feature, { at, yaw }: Wing, paint: () => void) {
  const lift = k.scope === 'building' ? 0 : courtLevel - foundationLevel(site)
  k.at(origin[0], lift, origin[1], turn, () => k.at(at[0], 0, at[1], yaw, paint))
}
export type Side = 'front' | 'right' | 'back' | 'left'
/** Turn to one side of a wing, with X from the left end of that side seen from outside. */
export function onSide(k: Kit, { long, deep }: Wing, side: Side, paint: (w: number) => void) {
  if (side === 'front') paint(long)
  else if (side === 'back') k.at(long, 0, -deep, Math.PI, () => paint(long))
  else if (side === 'right') k.at(long, 0, 0, Math.PI / 2, () => paint(deep))
  else k.at(0, 0, -deep, -Math.PI / 2, () => paint(deep))
}

/** One opening by its middle. `wide` has a narrow light on the left, `triple` one on both sides. */
export type Window = { x: number; row: keyof typeof rows; kind?: 'wide' | 'triple' }
export const rows = {
  low: { y: 4.49, h: 1.6 },
  mid: { y: 6.62, h: 2.2, rail: 0.6 },
  /** Below the high library window of the south front. */
  short: { y: 6.62, h: 1.75, rail: 0.5 },
  square: { y: 5.5, h: 0.46 },
  top: { y: 10.1, h: 1.24 },
  /** Two storeys high, in front of the library. */
  tall: { y: 4.49, h: 5.41, rail: 2.86 },
} satisfies Record<string, { y: number; h: number; rail?: number }>
const lights = { single: [1.32], wide: [0.46, 1.42], triple: [0.5, 1.3, 0.5] }
const tallLights = [0.66, 1.38, 0.66]
const widths = ({ row, kind }: Window) => (row === 'tall' ? tallLights : lights[kind ?? 'single'])
const sum = (list: number[]) => list.reduce((a, b) => a + b, 0)

/** Part of the strip below the roof, with its sill and an optional rail across tall panes. */
export type Strip = { from: number; to: number; sill: number; rail?: number }
export type End = 1 | 0 | -1
export type Front = {
  windows: Window[]
  strip?: Strip[]
  /** Deep dark slits beside the ends, by their left edges. */
  slits?: number[]
  /** Joints between two building stages, seen as fine upright lines. */
  joints?: number[]
  /** Visible part between two other wings. */
  from?: number
  to?: number
  /** Slab and roof edge at both ends: round an outer corner, up to an inner one, or straight on. */
  ends?: [End, End]
  bars?: string
  /** Panes of the strip. */
  panes?: string[]
}
const slit = { w: 1, y: 5, deep: 0.7 }

export function paintFront(k: Kit, w: number, front: Front) {
  const { windows, strip = [], slits = [], joints = [], from = 0, to = w, ends = [1, 1] } = front
  const boxes = windows.map((o) => {
    const { y, h } = rows[o.row],
      wide = sum(widths(o))
    return hole(o.x - wide / 2, y, wide, h)
  })
  const band = strip.map(({ from, to, sill }) => hole(from, sill, to - from, wallTop - sill))
  const dark = slits.map((x) => hole(x, slit.y, slit.w, wallTop - slit.y))
  cutWall(k, to, slabTop, wallTop, [...boxes, ...band, ...dark], finish.stone, 0, from)
  for (const x of joints)
    k.box(x, (slabTop + wallTop) / 2, 0.001, 0.016, wallTop - slabTop, 0.006, finish.joint)
  windows.forEach((o, i) => glaze(k, o, boxes[i], i))
  glazedStrip(k, strip, front.bars ?? finish.bar, front.panes ?? finish.glass)
  for (const o of dark) {
    lining(k, o, slit.deep, [finish.stone, finish.stone, finish.fascia, finish.stone])
    pane(k, o.x, o.y, -slit.deep, o.w, o.h, finish.glass[2])
    for (const y of [6.4, 8.8, 10.4]) k.box(o.x + o.w / 2, y, 0.05 - slit.deep, o.w, 0.07, 0.06, finish.bar)
  }
  slab(k, from, to, ends, windows)
  roofEdge(k, from, to, ends)
}

/** Pale metal frame almost flush with the stone, and the glass behind it. */
function glaze(k: Kit, o: Window, { x, y, w, h }: Hole, i: number) {
  const { frame, glass, stone } = finish,
    bar = 0.07,
    back = 0.12,
    { rail } = rows[o.row] as { rail?: number }
  lining(k, { x, y, w, h }, back, [stone, stone, stone, stone])
  k.box(x + w / 2, y + bar / 2, -0.03, w, bar, 0.12, frame)
  k.box(x + w / 2, y + h - bar / 2, -0.03, w, bar, 0.12, frame)
  let left = x
  widths(o).forEach((light, j, all) => {
    k.box(left + bar / 2, y + h / 2, -0.03, bar, h, 0.12, frame)
    // Curtains and blinds make every pane a little different.
    pane(k, left, y, -0.085, light, h, glass[(i * 3 + j) % glass.length])
    if (o.row === 'low' && (i * 7 + j * 3) % 5 === 0)
      pane(k, left, y + h * 0.42, -0.074, light, h * 0.58, 'glass:#8e9a9b')
    // Side lights have no rail, except in the tall library windows.
    if (rail && (o.row === 'tall' || light > 1))
      k.box(left + light / 2, y + rail, -0.035, light, 0.075, 0.11, frame)
    left += light
    if (j < all.length - 1) k.box(left, y + h / 2, -0.03, 0.05, h, 0.13, frame)
  })
  k.box(x + w - bar / 2, y + h / 2, -0.03, bar, h, 0.12, frame)
  // Every opening has a thin projecting sill.
  k.box(x + w / 2, y - 0.02, 0.02, w + 0.06, 0.035, 0.12, frame)
}

/** Alternate wide and narrow panes under the roof, set back behind the stone. */
function glazedStrip(k: Kit, strip: Strip[], bars: string, glass: string[]) {
  const { stone, fascia } = finish
  strip.forEach(({ from, to, sill, rail }, i) => {
    const w = to - from,
      h = wallTop - sill
    quad(k, [from, sill, -recess], [from, sill, 0], [to, sill, 0], [to, sill, -recess], stone, [
      [from, 0],
      [from, recess],
      [to, recess],
      [to, 0],
    ])
    k.box((from + to) / 2, sill - 0.03, 0.02, w, 0.06, 0.06, stone)
    // Jambs reach up to the sill of the next part, or to the roof.
    for (const [x, next, s] of [
      [from, strip[i - 1], 1],
      [to, strip[i + 1], -1],
    ] as const) {
      const top = next && Math.abs((s > 0 ? next.to : next.from) - x) < 0.01 ? next.sill : wallTop
      if (top <= sill) continue
      const [near, far]: [number, number] = s > 0 ? [0, -recess] : [-recess, 0]
      quad(k, [x, sill, near], [x, sill, far], [x, top, far], [x, top, near], stone, [
        [0, sill],
        [recess, sill],
        [recess, top],
        [0, top],
      ])
    }
    quad(k, [from, wallTop, 0], [from, wallTop, -recess], [to, wallTop, -recess], [to, wallTop, 0], fascia)
    const pairs = Math.max(1, Math.round(w / 2.06)),
      step = w / pairs
    for (let j = 0; j < pairs; j++) {
      const x = from + j * step,
        wide = step * 0.67
      pane(k, x, sill, -recess, wide, h, glass[(j * 2 + i) % 4])
      pane(k, x + wide, sill, -recess, step - wide, h, glass[(j * 3 + i + 1) % 4])
      for (const u of [x, x + wide]) k.box(u + 0.04, sill + h / 2, 0.05 - recess, 0.08, h, 0.12, bars)
    }
    k.box(to - 0.04, sill + h / 2, 0.05 - recess, 0.08, h, 0.12, bars)
    for (const y of [sill + 0.04, wallTop - 0.04, ...(rail ? [rail] : [])])
      k.box((from + to) / 2, y, 0.045 - recess, w, rail === y ? 0.13 : 0.08, 0.11, bars)
  })
}

/** Rough edge of the floor slab, with a block under each low window. */
function slab(k: Kit, from: number, to: number, [l, r]: [End, End], windows: Window[]) {
  const { concrete } = finish,
    a = from - Math.max(l, 0) * proud,
    b = to + Math.max(r, 0) * proud,
    high = slabTop - slabLow
  pane(k, a, slabLow, proud, b - a, high, concrete)
  quad(k, [a, slabTop, 0], [a, slabTop, proud], [b, slabTop, proud], [b, slabTop, 0], concrete)
  const dark = 'plaster:#6b6a6a'
  k.box((a + b) / 2, slabTop - 0.36, proud, b - a, 0.018, 0.006, dark)
  const n = Math.round((to - from) / 2.06)
  for (let i = 1; i < n; i++)
    k.box(from + ((to - from) * i) / n, slabLow + high / 2, proud, 0.016, high, 0.006, dark)
  for (const o of windows)
    if (o.row === 'low' || o.row === 'tall') {
      const w = sum(widths(o)) + 0.2
      k.box(o.x, slabTop - 0.17, proud + 0.05, w, 0.36, 0.12, 'asphalt:#c2c2b8')
    }
}

/** Near-black roof edge over a thin pale line. */
function roofEdge(k: Kit, from: number, to: number, [l, r]: [End, End]) {
  // At an inner corner the edge stops at the one of the next wing.
  const a = from - l * overhang,
    b = to + r * overhang
  pane(k, a, wallTop, overhang, b - a, roof - wallTop, finish.fascia)
  const [p, q] = [Math.min(from, a), Math.max(to, b)]
  quad(k, [p, wallTop, 0], [q, wallTop, 0], [q, wallTop, overhang], [p, wallTop, overhang], finish.fascia)
  k.box((a + b) / 2, wallTop - 0.012, overhang - 0.02, b - a, 0.05, 0.07, 'metal:#c9ccc8')
  k.box((a + b) / 2, roof + 0.015, overhang - 0.06, b - a, 0.05, 0.13, 'metal:#3a3e41')
  const n = Math.round((b - a) / 3.1)
  for (let i = 1; i < n; i++)
    k.box(
      a + ((b - a) * i) / n,
      (roof + wallTop) / 2,
      overhang,
      0.02,
      roof - wallTop - 0.06,
      0.006,
      'metal:#15181a'
    )
}

/** Flat roof with a low glass dome over every bay. The outline is in the frame of the wing. */
export function flatRoof(k: Kit, wing: Wing, ring: Vec2[], skip: (n: number) => boolean = () => false) {
  cover(k, ring, roof, 'asphalt:#8b8d8c')
  const pitch = bay(wing)
  for (let i = 0; i < wing.bays; i++) {
    if (skip(i)) continue
    k.box((i + 0.5) * pitch, roof + 0.13, -wing.deep / 2, 1.25, 0.28, 1.25, 'metal:#b6bab8')
    k.box((i + 0.5) * pitch, roof + 0.3, -wing.deep / 2, 1.05, 0.08, 1.05, 'glass:#a7b3b3')
  }
}

// ---------------------------------------------------------------- undercroft

/**
 * A triangle turned towards a point, whichever way its corners run. The scan lies on
 * it from below or from the side, so that it never stretches on the steep parts.
 */
function facing(k: Kit, a: Point, b: Point, c: Point, tint: string, eye: Point) {
  const [u, v] = [b, c].map((p) => p.map((n, i) => n - a[i]))
  const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
  const seen = n.reduce((s, x, i) => s + x * (eye[i] - a[i]), 0) > 0
  const [nx, ny, nz] = n.map(Math.abs)
  const [s, t] = ny >= Math.max(nx, nz) ? [0, 2] : nx > nz ? [2, 1] : [0, 1]
  const corners = seen ? [a, b, c] : [a, c, b]
  k.tri(
    corners[0],
    corners[1],
    corners[2],
    tint,
    corners.map((p): Vec2 => [p[s], p[t]])
  )
}

const slopeRun = 1.45
/** Underside of the slab: it falls from both edges to the piers and is flat between them. */
export function underside({ deep }: Wing, z: number) {
  const out = Math.min(proud - z, z + deep + proud)
  return out < slopeRun ? slabLow - ((slabLow - flat) * Math.max(0, out)) / slopeRun : flat
}
const hollow = { half: 1.53, end: 0.55, round: 1.15, lean: 0.4, top: 3.62 }

/** Round-cornered outline of a hollow, `inset` metres inside its rim. */
function rim(wing: Wing, x: number, inset: number): Vec2[] {
  const [a, b, r] = [hollow.half - inset, wing.deep / 2 - hollow.end - inset, hollow.round - inset * 0.5]
  const ring: Vec2[] = []
  for (const [s, t, from] of [
    [1, 1, 0],
    [-1, 1, 1],
    [-1, -1, 2],
    [1, -1, 3],
  ])
    for (let i = 0; i <= 4; i++) {
      const q = ((from + i / 4) * Math.PI) / 2
      ring.push([x + s * (a - r) + r * Math.cos(q), t * (b - r) + r * Math.sin(q) - wing.deep / 2])
    }
  return ring
}

/** Both rims of a hollow, with a corner wherever the lower one crosses a crease. */
function creased(low: Vec2[], high: Vec2[], ...creases: number[]) {
  const rims: { low: Vec2[]; high: Vec2[] } = { low: [], high: [] }
  const mix = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  low.forEach((p, i) => {
    const j = (i + 1) % low.length,
      q = low[j]
    rims.low.push(p)
    rims.high.push(high[i])
    creases
      .map((z) => (z - p[1]) / (q[1] - p[1]))
      .filter((t) => t > 0.001 && t < 0.999)
      .sort((s, t) => s - t)
      .forEach((t) => {
        rims.low.push(mix(p, q, t))
        rims.high.push(mix(high[i], high[j], t))
      })
  })
  return rims
}

/** The sculpted soffit, with one pale hollow in each bay between the ribs. */
export function soffit(k: Kit, wing: Wing, ends: [number, number] = [proud, proud]) {
  const pitch = bay(wing),
    { deep, long, bays } = wing,
    breaks = [proud, proud - slopeRun, slopeRun - deep - proud, -deep - proud]
  // At both ends the soffit rises to the edge of the slab as it does along the fronts,
  // so that it also meets the raised edge of the next wing.
  const [first, last] = [0.42, long - 0.42]
  for (const [x, out] of [
    [first, -ends[0]],
    [last, long + ends[1]],
  ])
    for (let i = 1; i < breaks.length; i++) {
      const [a, b] = [breaks[i - 1], breaks[i]]
      const p: Point = [x, underside(wing, a), a],
        q: Point = [x, underside(wing, b), b],
        eye: Point = [x, -50, -deep / 2]
      facing(k, p, q, [out, slabLow, b], finish.soffit, eye)
      facing(k, p, [out, slabLow, b], [out, slabLow, a], finish.soffit, eye)
    }
  for (let i = 0; i < bays; i++) {
    const x = (i + 0.5) * pitch
    const [l, r] = [i ? i * pitch : first, i < bays - 1 ? (i + 1) * pitch : last]
    const { low, high } = creased(rim(wing, x, 0), rim(wing, x, hollow.lean), breaks[1], breaks[2])
    const at = ([u, z]: Vec2): Point => [u, underside(wing, z), z]
    // Cut along both creases, so that every piece around the hollow is flat.
    const part = (from: number, to: number, side = 0) =>
      low
        .filter(([u, z]) => z < from + 0.001 && z > to - 0.001 && (u - x) * side >= 0)
        .sort((p, q) => (side ? q[1] - p[1] : p[0] - q[0]))
    const [z0, z1, z2, z3] = breaks
    const pieces: Vec2[][] = [
      [[l, z0], [l, z1], ...part(z0, z1), [r, z1], [r, z0]],
      [[l, z1], ...part(z1, z2, -1), [l, z2]],
      [[r, z1], ...part(z1, z2, 1), [r, z2]],
      [[l, z3], [l, z2], ...part(z2, z3), [r, z2], [r, z3]],
    ]
    for (const piece of pieces)
      for (const [a, b, c] of ShapeUtils.triangulateShape(
        piece.map((p) => new Vector2(...p)),
        []
      ))
        facing(k, at(piece[a]), at(piece[b]), at(piece[c]), finish.soffit, [x, -50, 0])
    const middle: Point = [x, hollow.top - 0.3, -deep / 2],
      top = ([u, z]: Vec2): Point => [u, hollow.top, z]
    low.forEach((p, j) => {
      const m = (j + 1) % low.length
      facing(k, at(p), at(low[m]), top(high[m]), finish.soffit, middle)
      facing(k, at(p), top(high[m]), top(high[j]), finish.soffit, middle)
      facing(k, top([x, -deep / 2]), top(high[j]), top(high[m]), finish.hollow, [x, 0, -deep / 2])
    })
  }
}
/** Upright sides of any outline, with the courses running on round the corners. */
export function prism(k: Kit, ring: Vec2[], low: number, high: number, tint: string) {
  let run = 0
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length],
      w = Math.hypot(b[0] - a[0], b[1] - a[1])
    quad(k, [a[0], low, a[1]], [b[0], low, b[1]], [b[0], high, b[1]], [a[0], high, a[1]], tint, [
      [run, low],
      [run + w, low],
      [run + w, high],
      [run, high],
    ])
    run += w
  })
}

/** Rough piers with a cut inner corner and paler lines where the concrete was poured. */
export function drawPiers(k: Kit, name: keyof typeof wings, wing: Wing) {
  pierPlaces(name).forEach((place, i) => {
    prism(k, pierRing(wing, place), -0.05, 2.95, finish.pier)
    // Fluted metal covers the pipe on the west side of every fourth pier.
    if (i % 4 > 1) return
    const x = place[0] - 0.41
    k.box(x - 0.02, 1.37, place[1], 0.05, 2.74, 0.19, 'metal:#9da3a4')
    for (const z of [-0.06, 0, 0.06]) k.box(x - 0.05, 1.37, place[1] + z, 0.02, 2.74, 0.025, 'metal:#c0c5c5')
  })
}
