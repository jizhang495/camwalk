import * as T from 'three'
import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import { paintedSheet, terrain, type Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { spread } from './estateFlats'
import {
  across,
  bin,
  box,
  heights,
  patch,
  planStairFlats,
  stairs,
  width,
  type Bar,
  type StairPlan,
} from './goldingPlan'
import { coat, dim, panel, shaded, sheet, type Coat, type Point } from './homeFinish'
import { casement, paintWall, type Hole } from './homeFronts'
import { clip, heightAt, toWorld, type HomePlan, type Plane } from './homePlan'
import { alongEdge, tiles, wallTop } from './homeRoof'

// Council flats of about 1975 on the site of the Golding Road prefabs: four homes
// to a block, in two brick bars with an open passage between them. The stairs climb
// along the front of the passage behind a boarded box, with a tall glazed bay over
// their foot and a slot of glass in front of the brickwork at the other end.
//
// Photographs by John Sutton, all CC BY-SA 2.0:
// https://www.geograph.org.uk/photo/5130487 (25 September 2016, 21–27 from the south-west)
// https://www.geograph.org.uk/photo/7795785 (12 June 2024, 57–71 behind, 39–42 Ashbury Close in front)
// https://www.geograph.org.uk/photo/3947604 (9 April 2014, a gable beside its link in Ashbury Close)
// https://www.geograph.org.uk/photo/6042063 (2 February 2019, Ashbury Close)
// Widths and heights are measured in them against the 7.2 m gable. The survey of 11
// December 2019 gives the roofs, the flat links and the side on which each box
// stands out. The far side of the links, the interior and the garden sides of the
// bars are not in any photograph.

export type StairFlatOptions = {
  /** Colour of the upright boards. They are red-brown in 2016 and nearly black in 2024. */
  boards?: string
  /** Two lines of house numbers beside the passage, only where a photograph shows them. */
  numbers?: [string, string]
  /** Slab path from the passage to the nearest pavement or footway, as U and V. */
  path?: Vec2[]
}

// The same brick as the houses of the estate in streets/w4196875.ts.
const brick = coat('brick:#a76c53'),
  within = shaded(brick, 0.72),
  // Dark bricks on end over every opening.
  soldier: Coat = { ...coat('brick:#77706c'), turn: Math.PI / 2 }
const cover = 'concrete:#5b5148'
const white = '#edece6',
  sillTint = '#4d403a',
  black = '#26272a',
  trim = '#5d6163',
  concrete = '#b7b2a6',
  tread = '#9a958a'
const pane = 'plateGlass:#a1b7be'
const doors = ['#e8e7e1', '#7c2528', '#26384d', '#3a3e42']

const length = ([a, b]: Vec2, [c, d]: Vec2) => Math.hypot(c - a, d - b)
const between = ([a, b]: Vec2, [c, d]: Vec2, t: number): Vec2 => [a + t * (c - a), b + t * (d - b)]

// Heads line up at 2.14 and 4.64 m, one storey of 2.5 m apart.
const lower = 2.14,
  upper = 4.64
/** The same window on both floors: centre, width, height and lights. */
const both = (x: number, w: number, h: number, lights: number): Hole[] =>
  [lower, upper].map((top): Hole => ({ kind: 'window', x, w, low: top - h, top, deep: 0.075, lights }))
type Row = (at: (d: number) => number, long: number) => Hole[]
const narrow = (x: number) => both(x, 0.7, 0.88, 1)
const wide = (x: number) => both(x, 1.6, 1.27, 2)
/** Beside the box, from the passage: a kitchen window and a living room. Seen at 21–27. */
const beside: Row = (at, long) => [
  ...both(at(1.47), 1.14, 0.97, 1),
  ...wide(at(long > 6.8 ? 5.4 : long - 1.38)),
]
/** Long side of an end bar, from its free gable. Seen at 65–71. */
const outer: Row = (at, long) => [
  ...narrow(at(1.05)),
  ...narrow(at(2.7)),
  ...wide(at(5.8)),
  ...both(at(9), 0.8, 0.9, 1),
  ...(long > 14 ? wide(at(12.2)) : []),
]
/** Gable beside the box, from the passage. Seen in Ashbury Close. */
const gable: Row = (at) => both(at(1.65), 0.9, 0.87, 1)
/** Free gable at the other end of a bar, from the front. Seen in Ashbury Close. */
const end: Row = (at) => narrow(at(1.05))
/** Far side of a bar along the passage. An estimate. */
const court: Row = (at, long) => [
  ...wide(at(1.75)),
  ...(long > 6.8 ? [...narrow(at(4)), ...wide(at(6))] : narrow(at(3.9))),
]
/** The rest of a long side past the link. An estimate. */
const inner: Row = (at, long) => [
  ...narrow(at(1.1)),
  ...(long > 4 ? wide(at(3)) : []),
  ...(long > 7.5 ? narrow(at(5.8)) : []),
]

function paintWindow(k: Kit, { x, w, low, top, deep, lights }: Hole, seed: number) {
  const h = top - low
  casement(k, x, low, w, h, -deep, lights, 'plain', white, seed)
  // The lower third of a wide window opens on its own.
  if (lights > 1 && seed % 4) k.box(x, low + h * 0.34, -deep + 0.03, w - 0.1, 0.05, 0.062, white)
  k.box(x, low - 0.025, 0.012, w + 0.05, 0.05, deep + 0.09, sillTint)
  panel(k, x - w / 2 - 0.02, x + w / 2 + 0.02, top, top + 0.22, 0.01, soldier, x)
}
function paintDoor(k: Kit, { x, w, low, top, deep }: Hole, paint: string) {
  const high = top - low,
    z = -deep
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.03), low + high / 2, z + 0.04, 0.06, high, 0.08, white)
  k.box(x, top - 0.03, z + 0.04, w - 0.12, 0.06, 0.08, white)
  k.box(x, low + high / 2 - 0.03, z + 0.02, w - 0.12, high - 0.06, 0.04, paint)
  sheet(k, x - 0.2, x + 0.2, low + 1.1, top - 0.25, z + 0.043, 'glass:#4b5a66')
  k.box(x + 0.3, low + 1, z + 0.055, 0.035, 0.13, 0.04, 'metal:#b7b2a4')
}
function downpipe(k: Kit, x: number, foot: number) {
  const top = heights.eaves - 0.3
  k.cyl(x, (top + foot) / 2, 0.06, 0.036, 0.036, top - foot, black, 6)
  k.rod(x, top, 0.06, x, heights.eaves - 0.06, overhang, 0.034, black, 6)
}

type Side = {
  from: Vec2
  to: Vec2
  planes?: Plane[]
  top?: number
  base?: number
  holes?: Hole[]
  paint?: Coat
}
type Site = { k: Kit; plan: StairPlan; seed: number; ground: (p: Vec2) => number }
function paintSide({ k, plan, seed }: Site, side: Side, finish?: (w: number, foot: number) => void) {
  const { from, to, planes, holes = [], paint = brick } = side
  const [a, b] = [toWorld(plan.frame, from), toWorld(plan.frame, to)]
  const w = length(from, to)
  const foot = k.scope === 'district' ? wallProfile(a, b, plan.level, -0.12).base : -0.12
  // Keep the bond running from one block to the next.
  const phase = (a[0] * (b[0] - a[0]) + a[1] * (b[1] - a[1])) / w
  const tops: Vec2[] =
    side.top === undefined
      ? wallTop(planes!, { p: from, q: to })
      : [
          [0, side.top],
          [w, side.top],
        ]
  alongEdge(k, from, to, () => {
    paintWall(k, { w, base: side.base ?? foot, tops, holes, paint: () => paint, phase })
    holes.forEach((o, i) => {
      if (o.kind === 'window') paintWindow(k, o, seed + Math.floor(Math.abs(phase)) + i)
    })
    finish?.(w, foot)
  })
}

const overhang = 0.19
/** White board and black gutter along the eaves, between two distances from the start of a wall. */
function eaves(k: Kit, p: Vec2, q: Vec2, from: number, to: number) {
  if (to - from < 0.2) return
  alongEdge(k, p, q, () => {
    const x = (from + to) / 2,
      w = to - from
    k.box(x, heights.eaves - 0.115, 0.022, w, 0.17, 0.044, white)
    k.box(x, heights.eaves - 0.062, overhang + 0.03, w, 0.09, 0.1, black)
    k.box(x, heights.eaves - 0.04, overhang / 2, w, 0.02, overhang, '#3b3835')
  })
}
function paintRoof({ k, plan }: Site, bar: Bar) {
  const { ring, ridge, planes, joined } = bar
  const eave = ridge === 'u' ? 0 : 1
  const outline = spread(
    ring,
    ring.map((_, i) => (i % 2 === eave ? overhang : joined[i] ? 0 : 0.06))
  )
  // The shared tiler only needs the frame and the eaves of a home.
  const base = { frame: plan.frame, eaves: heights.eaves } as HomePlan
  const top: Point[] = []
  planes.forEach((plane, i) => {
    const other = planes[1 - i]
    const part = clip(outline, [other[0] - plane[0], other[1] - plane[1], other[2] - plane[2]])
    tiles(k, base, { ring: part, plane }, cover)
    if (i) return
    top.push(
      ...part
        .filter((p) => Math.abs(heightAt(plane, p) - heightAt(other, p)) < 1e-4)
        .map((p): Point => [p[0], heightAt(plane, p) + 0.015, -p[1]])
    )
  })
  if (top.length > 1) k.rod(...top[0], ...top[1], 0.1, '#4a423b', 6)
  // One soil pipe comes out of every roof.
  const [a, b] = [between(ring[0], ring[2], 0.32), between(ring[1], ring[3], 0.32)]
  const p = ridge === 'u' ? between(a, b, 0.5) : a
  const y = Math.min(...planes.map((plane) => heightAt(plane, p)))
  k.cyl(p[0], y + 0.16, -p[1], 0.045, 0.045, 0.5, '#cfcdc6', 7)
  k.cyl(p[0], y + 0.03, -p[1], 0.05, 0.16, 0.1, '#8d8b85', 7)
  // Thin dark verges up the gables.
  outline.forEach((from, i) => {
    if (i % 2 === eave || joined[i]) return
    const to = outline[(i + 1) % 4]
    const tops = wallTop(planes, { p: from, q: to })
    alongEdge(k, from, to, () => {
      for (let j = 1; j < tops.length; j++) {
        const [[u, h], [v, g]] = [tops[j - 1], tops[j]]
        const d = Math.hypot(v - u, g - h)
        if (d > 0.1)
          k.box(
            (u + v) / 2,
            (h + g) / 2 - 0.04,
            -0.025,
            d,
            0.09,
            0.06,
            '#3a3634',
            0,
            0,
            Math.atan2(g - h, v - u)
          )
      }
    })
  })
}

function paintBar(on: Site, which: 0 | 1) {
  const { k, plan } = on
  const bar = plan.bars[which]
  const { ring, ridge, planes, joined } = bar
  const nearBox = plan.row.bay > 0 === (which === 1) ? box.past : box.over
  const inside = which ? 3 : 1
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % 4],
      w = length(p, q)
    const long = ridge === 'u' ? i % 2 === 0 : i % 2 === 1
    /** Distances from the start or the end of the wall. */
    const from = (start: boolean) => (d: number) => (start ? d : w - d)
    if (i === inside) return insideWall(p, q, long)
    let holes: Hole[] = []
    const flush = Math.abs(p[1]) < 0.4 && i === 0
    // The passage lies at the end of the left bar and at the start of the right one.
    const beginning = i === 0 ? which === 1 : i === 2 ? which === 0 : i === 1
    const at = from(beginning)
    if (!joined[i]) {
      const row = flush
        ? long
          ? beside
          : gable
        : i === 2
          ? long
            ? court
            : end
          : i === 0
            ? end
            : long
              ? outer
              : end
      holes = row(at, w)
    }
    paintSide(on, { from: p, to: q, planes, holes }, (_, foot) => {
      if (joined[i]) return
      // A dark course at the upper floor.
      k.box(w / 2, 2.71, 0, w - 0.02, 0.018, 0.01, '#6d4437')
      if (!long) return
      // Rainwater pipes run down at the free corners and in the middle of a long side.
      if (i % 2) downpipe(k, at(7.9), foot)
      else if (!joined[(i + (beginning ? 1 : 3)) % 4]) downpipe(k, at(w - 0.14), foot)
      if (!flush) return
      // Air brick and flue of the ground-floor kitchen.
      k.box(at(1.05), 0.62, 0.004, 0.22, 0.15, 0.012, '#8a4a35')
      k.cyl(at(3.1), 0.62, 0.03, 0.05, 0.05, 0.07, '#3a3a3a', 8, Math.PI / 2)
    })
    if (long) {
      const cut = flush ? nearBox : 0
      eaves(k, p, q, beginning ? cut : 0, beginning ? w : w - cut)
    }
  })

  /** The wall towards the link: brickwork outside, the passage and landing within, a gable above the flat roof. */
  function insideWall(p: Vec2, q: Vec2, long: boolean) {
    const at = (v: number) => between(p, q, (v - p[1]) / (q[1] - p[1]))
    const forward = q[1] > p[1]
    const span = (v0: number, v1: number): [Vec2, Vec2] => (forward ? [at(v0), at(v1)] : [at(v1), at(v0)])
    const [v0, v1] = forward ? [p[1], q[1]] : [q[1], p[1]]
    if (v0 < -0.5) {
      const [from, to] = span(v0, 0)
      paintSide(on, { from, to, planes })
      if (long) eaves(k, from, to, 0, length(from, to))
    }
    {
      // Ground-floor and upper doors of the two flats on this side.
      const [from, to] = span(Math.max(v0, 0), plan.back)
      const deep = length(from, to)
      const v = which ? 3.35 : 3.9
      const x = forward ? v : deep - v
      const step = on.ground(at(v)) + 0.02
      const holes = [step, heights.floor + 0.02].map(
        (low): Hole => ({ kind: 'door', x, w: 0.92, low, top: low + 2.03, deep: 0.07, lights: 0 })
      )
      paintSide(on, { from, to, top: heights.roof - 0.12, holes, paint: within }, () =>
        holes.forEach((o, i) => paintDoor(k, o, doors[(on.seed + which + 2 * i) % doors.length]))
      )
      if (!long) paintSide(on, { from, to, base: heights.roof - 0.14, planes })
    }
    if (v1 - plan.back > 0.1) {
      const [from, to] = span(plan.back, v1)
      const w = length(from, to)
      const holes = long && w > 2.5 ? inner((d) => (forward ? d : w - d), w) : []
      paintSide(on, { from, to, planes, holes }, (_, foot) => {
        if (long && w > 3) downpipe(k, forward ? w - 0.14 : 0.14, foot)
      })
      if (long) eaves(k, from, to, 0, w)
    }
  }
}

/** Fixed light with a bar across it, standing at Z in a wall frame. */
function light(k: Kit, x0: number, x1: number, y0: number, y1: number, z: number, post = 0.075) {
  const x = (x0 + x1) / 2,
    y = (y0 + y1) / 2
  for (const s of [x0 + post / 2, x1 - post / 2]) k.box(s, y, z, post, y1 - y0, 0.07, white)
  for (const h of [y0 + 0.035, y1 - 0.035, y0 + 0.405 * (y1 - y0)])
    k.box(x, h, z, x1 - x0 - 2 * post, 0.07, 0.064, white)
  sheet(k, x0 + post, x1 - post, y0 + 0.07, y1 - 0.07, z - 0.01, pane)
}
/** Narrow upright boards over a dark backing. */
function boarding(
  k: Kit,
  x0: number,
  x1: number,
  y0: number,
  y1: number,
  z: number,
  tint: string,
  seed: number
) {
  const n = Math.max(3, Math.round((x1 - x0) / 0.098)),
    each = (x1 - x0) / n
  k.box((x0 + x1) / 2, (y0 + y1) / 2, z - 0.02, x1 - x0, y1 - y0, 0.03, dim(tint, 0.45))
  for (let i = 0; i < n; i++) {
    const shade = [1, 0.93, 1.05, 0.97, 0.9][(i * 7 + seed + ((i * i) % 3)) % 5]
    k.box(x0 + (i + 0.5) * each, (y0 + y1) / 2, z + 0.004, each - 0.01, y1 - y0, 0.022, dim(tint, shade))
  }
}

function paintBin(k: Kit, lid: string) {
  // A wheeled bin about its middle, with its front to +Z.
  k.box(0, 0.5, 0, bin.wide - 0.06, 0.88, 0.52, dim(lid, 0.8))
  k.box(0, 0.99, 0.01, bin.wide, 0.07, 0.62, lid)
  k.box(0, 0.95, -0.31, bin.wide - 0.1, 0.05, 0.05, dim(lid, 0.7))
  for (const s of [-1, 1]) k.cyl(s * 0.24, 0.12, -0.24, 0.11, 0.11, 0.06, '#1c1d1e', 10, 0, 0, Math.PI / 2)
}

function paintLink(on: Site, { boards = '#74433a', numbers }: StairFlatOptions) {
  const { k, plan, seed } = on
  const w = width(plan),
    { back } = plan
  const X = (s: number) => across(plan, s)
  /** Block between two positions across the passage, two depths and two heights. */
  const block = (s0: number, s1: number, v0: number, v1: number, y0: number, y1: number, tint: string) =>
    k.box(
      (X(s0) + X(s1)) / 2,
      (y0 + y1) / 2,
      -(v0 + v1) / 2,
      Math.abs(X(s1) - X(s0)),
      y1 - y0,
      Math.abs(v1 - v0),
      tint
    )
  /** The same two positions from left to right. */
  const span = (s0: number, s1: number) => [X(s0), X(s1)].sort((a, b) => a - b) as Vec2
  const { head, floor, box: under, roof } = heights
  const foot = on.ground([X(w - 0.6), 0])

  // Upper floor behind the stairs, and the landing at the top step.
  block(0, w, stairs.to, back, head, floor, concrete)
  block(0, stairs.top, -0.24, stairs.to, head, floor, concrete)
  // One straight flight along the front, seen from below.
  const { top, from, to, risers } = stairs
  const run = w - 0.12 - top,
    going = run / (risers - 1),
    rise = (floor - foot) / risers
  const slope = Math.atan2(floor - foot - rise, run) * plan.row.bay
  k.box(
    X(top + run / 2 - 0.02),
    (floor + foot - rise) / 2 - 0.12,
    -(from + to) / 2,
    Math.hypot(run, floor - foot - rise) - 0.12,
    0.17,
    to - from,
    concrete,
    0,
    0,
    -slope
  )
  for (let i = 1; i < risers; i++) {
    const s = top + run - (i - 0.5) * going,
      y = foot + i * rise
    block(s - going / 2 - 0.012, s + going / 2, from + 0.02, to - 0.02, y - rise - 0.02, y, tread)
  }
  // White rail beside the flight and along the edge of the upper floor.
  const rail = (s: number, y: number, S: number, Y: number) =>
    k.rod(X(s), y, -to - 0.02, X(S), Y, -to - 0.02, 0.022, white, 6)
  rail(top, floor + 0.95, top + run, foot + 0.95 + rise)
  rail(top, floor + 0.95, w - 0.05, floor + 0.95)
  rail(top, floor + 0.5, w - 0.05, floor + 0.5)
  for (let i = 0; i < 5; i++) {
    const s = top + (i * (w - 0.1 - top)) / 4
    k.box(X(s), floor + 0.47, -to - 0.02, 0.03, 0.96, 0.03, white)
    k.box(
      X(top + 0.1 + (i * (run - 0.2)) / 4),
      floor - ((0.1 + (i * (run - 0.2)) / 4) * rise) / going + 0.47,
      -to + 0.02,
      0.03,
      0.98,
      0.03,
      white
    )
  }

  // The box over the front.
  const { out, over, slot, bay } = box
  const stands = Math.abs(plan.bars[plan.row.bay > 0 ? 1 : 0].ring[plan.row.bay > 0 ? 0 : 1][1]) < 0.4
  const past = stands ? box.past : 0
  const s1 = slot - over,
    s2 = w + past - bay
  const fascia = 4.74,
    sill = 2.27
  {
    const [a, b] = span(s1, s2)
    k.at(0, 0, 0, 0, () => boarding(k, a, b, under, roof - 0.12, out - 0.01, boards, seed))
    // White edges where the boards meet the glass.
    for (const x of [a, b])
      k.box(x, (under + roof - 0.12) / 2, out - 0.03, 0.035, roof - 0.12 - under, 0.09, white)
  }
  for (const [end, s, S, glass] of [
    ['slot', -over, s1, out - 0.2],
    ['bay', s2, w + past, out - 0.03],
  ] as const) {
    const [a, b] = span(s, S)
    const mid = (a + b) / 2,
      long = b - a
    k.box(mid, (under + sill) / 2, out / 2, long, sill - under, out, white)
    k.box(mid, sill + 0.02, out / 2 + 0.025, long + 0.04, 0.035, out + 0.05, '#dddcd6')
    k.box(mid, (fascia + roof - 0.12) / 2, out / 2, long, roof - 0.12 - fascia, out, white)
    light(k, a + 0.01, b - 0.01, sill + 0.035, fascia, glass, end === 'bay' ? 0.1 : 0.075)
    // Glazed return towards the brickwork.
    if (end === 'bay' && !stands) continue
    const right = X(S) > X(s) === (end === 'bay')
    k.at(right ? b - 0.035 : a + 0.035, 0, 0, right ? Math.PI / 2 : -Math.PI / 2, () => {
      const [l, r] = right ? [-glass, 0] : [0, glass]
      light(k, l, r, sill + 0.035, fascia, 0, 0.06)
    })
  }

  // Far side: the same boards and one tall light under a white fascia. An estimate.
  k.at(0, 0, -back, Math.PI, () => {
    const at = (s0: number, s: number) => [-X(s0), -X(s)].sort((a, b) => a - b) as Vec2
    const [a, b] = at(0, 1),
      [c, d] = at(1, w)
    k.box(-X(w / 2), (head + floor) / 2 + 0.02, 0.01, w, floor - head + 0.1, 0.08, '#c9c5ba')
    light(k, a, b, floor + 0.07, fascia, 0.02)
    boarding(k, c, d, floor + 0.05, fascia + 0.02, 0.02, boards, seed + 3)
    k.box(-X(w / 2), (fascia + roof - 0.12) / 2, 0.02, w, roof - 0.12 - fascia, 0.08, white)
  })

  // Flat roof with a grey metal edge. The ceiling is below it.
  const lid = (s: number, S: number, v0: number, v1: number) => {
    block(s, S, v0, v1, roof - 0.12, roof, trim)
    block(s + 0.07, S - 0.07, v0 + 0.07, v1 - 0.02, roof, roof + 0.008, '#5e6163')
  }
  lid(0, w, -out - 0.05, back + 0.09)
  lid(-over - 0.05, 0.12, -out - 0.05, 0.02)
  if (past) lid(w - 0.12, w + past + 0.05, -out - 0.05, 0.02)
  block(0, w, 0, back, roof - 0.16, roof - 0.12, '#dcdad2')

  // Bins below the stairs and beside the wall.
  const stand = (s: number, v: number, yaw: number, lid: string) =>
    k.at(X(s), on.ground([X(s), v]), -v, yaw, () => paintBin(k, lid))
  stand(bin.from + bin.wide / 2 + 0.02, bin.at, 0, '#24458c')
  const side = (plan.row.bay * -Math.PI) / 2
  stand(w - 0.4, bin.rear + bin.wide / 2, side, '#2b2e30')
  stand(w - 0.4, bin.rear + 1.5 * bin.wide + 0.05, side, '#2f6a43')

  // Enamelled plate on the brick beside the passage. No photograph shows the figures in Golding Road.
  plate(k, X(-0.36), 1.56, 0.012, numbers)
}

function plate(k: Kit, x: number, y: number, z: number, lines?: [string, string]) {
  k.box(x, y, z, 0.34, 0.34, 0.016, '#e4e3dc')
  if (!lines || typeof document === 'undefined') return
  const { map, onBeforeRender } = paintedSheet(128, 128, (ctx) => {
    ctx.fillStyle = '#e4e3dc'
    ctx.fillRect(0, 0, 128, 128)
    ctx.fillStyle = '#23241f'
    ctx.font = '700 46px Arial,sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    lines.forEach((line, i) => ctx.fillText(line, 64, 38 + i * 54, 116))
  })
  const material = new T.MeshStandardMaterial({ map, roughness: 0.5 })
  material.onBeforeRender = onBeforeRender
  const mesh = new T.Mesh(new T.PlaneGeometry(0.32, 0.32), material)
  mesh.position.set(x, y, z + 0.01)
  k.mountSign(mesh)
}

/** Slabs through the passage and out to the mapped paths. */
function paving(k: Kit, plan: StairPlan, { path = [] }: StairFlatOptions) {
  const { frame } = plan
  const lay = (ring: Vec2[], y: number) =>
    k.convexGround(
      ring.map(([u, v]): [number, number] => [u, -v]),
      y,
      'flags:#b5b0a4'
    )
  terrain(k, () =>
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      lay(patch(plan, -box.over, width(plan), -1.25, plan.back + 1.1), 0.012)
      path.slice(1).forEach((b, i) => {
        const a = path[i]
        const d = length(a, b)
        const [u, v] = [((b[1] - a[1]) / d) * 0.75, ((a[0] - b[0]) / d) * 0.75]
        lay(
          [
            [a[0] - u, a[1] - v],
            [a[0] + u, a[1] + v],
            [b[0] + u, b[1] + v],
            [b[0] - u, b[1] - v],
          ],
          0.008
        )
      })
    })
  )
}

export function paintStairFlats(k: Kit, site: Feature, options: StairFlatOptions = {}) {
  const plan = planStairFlats(site)
  const { frame } = plan
  const street = k.scope === 'district'
  const lift = street ? plan.level - foundationLevel(site) : 0
  const on: Site = {
    k,
    plan,
    seed: Number.parseInt(site.id.slice(1)) || 0,
    ground: (p) => (street ? walkHeight(...toWorld(frame, p)) - plan.level : 0),
  }
  k.at(frame.x, lift, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
    for (const which of [0, 1] as const) {
      paintBar(on, which)
      paintRoof(on, plan.bars[which])
    }
    paintLink(on, options)
  })
  paving(k, plan, options)
}
