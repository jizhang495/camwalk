import type { Feature, Vec2 } from '../../geo'
import type { BuildingDetail } from '../blocks/types'
import { foundationLevel, roofProfiles, wallProfile } from '../foundations'
import { rigid, terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { walkHeight } from '../walkHeight'
import { coat, dim, on, panel, sheet, slope, spandrels, type Coat, type Point } from './defrevilleParts'
import { face } from './homeFinish'
import { clip, heightAt, type Plane } from './homePlan'
import { black, both, brickArch, deep, lead, sash, soldiers, white, type Opening } from './matthewsCornerParts'
import {
  apart,
  bayAt,
  bayFront,
  doorAt,
  flatDoor,
  meet,
  outOf,
  pairs,
  plus,
  towards,
  type Pair,
} from './matthewsPairsPlan'

// Two-storey corner pairs of St Matthew's Gardens, built about 2000: a house and two
// flats of buff brick under one hipped roof, with a slated canted bay, a lead canopy, a
// half-octagon turret and a blank gable along the passage.
//
// 157 to 161 is measured in Geograph 8287743 (3 April 2026), where a course of bricks is
// 75 mm. Gables: Geograph 8287946 (3 April 2026) and 3551735 (5 July 2013). The front of
// 83 with its dark door is at the end of the street in Geograph 7354497 (2 December 2022).
// The height survey of 11 December 2019 shows the same bent roof on all four pairs. The
// backs are not on any photograph.

const buff = coat('painted:#cfb38c'),
  slates = coat('slate:#78706a'),
  leads = coat('zinc:#7f878b')
const frame = '#f0efea',
  ridgeTile = '#675d53',
  under = '#f3f0e6'

/** Underside of the eaves, edge of the slates, overhang, pitch and height of the slates over the wall. */
const soffitAt = 5,
  edgeAt = 5.2,
  over = 0.6,
  pitch = 0.65,
  head = edgeAt + over * pitch
const turretOver = 0.55
/** Sill and head of the windows of the two floors, and of the bay. */
const low = { low: 0.95, top: 2.24 },
  high = { low: 3.63, top: 4.78 },
  bayed = { low: 0.57, top: 2.17 }

/** Colours of the front doors. Only 157, 161 and 83 are on photographs. */
const doors: Record<string, string> = {
  w884149426: '#a6a9ac',
  w884149425: '#a3121d',
  w884149411: '#25282c',
}

const dot = ([x, y]: Vec2, [u, v]: Vec2) => x * u + y * v
const minus = (a: Plane, b: Plane): Plane => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]

type Hole = Opening & { panes?: 1 | 2; raw?: boolean; frosted?: boolean }

class Part {
  street: boolean
  /** Height of the pavement at the front doors. Every height below counts from here. */
  level: number
  constructor(
    readonly k: Kit,
    readonly pair: Pair,
    readonly site: Feature
  ) {
    this.street = k.scope === 'district'
    const { free, party, end, extra } = pair
    const spots: Vec2[] = [this.out(free, party, doorAt + extra, 0.35)]
    if (end) spots.push(this.out(end.corner, party, flatDoor, -0.35))
    this.level = this.street ? spots.reduce((s, [x, y]) => s + walkHeight(x, -y), 0) / spots.length : 0
  }
  /** Point in front of a wall. */
  out(p: Vec2, q: Vec2, t: number, by: number): Vec2 {
    const d = towards(p, q)
    return plus(plus(p, d, t), outOf(d, this.pair.turned), by)
  }
  ground([x, y]: Vec2) {
    return this.street ? walkHeight(x, -y) - this.level : 0
  }
  foot([a, b]: Vec2, [c, d]: Vec2) {
    return this.street ? wallProfile([a, -b], [c, -d], this.level, -0.12).base : 0
  }
  /**
   * A wall from p to q on the way round. `paint` gets its length and a function which
   * turns the distance from p into the place along the wall, seen from outside.
   */
  wall(p: Vec2, q: Vec2, paint: (w: number, at: (t: number) => number) => void) {
    const { turned } = this.pair
    const [a, b] = turned ? [q, p] : [p, q]
    on(this.k, a, b, (w) => paint(w, (t) => (turned ? w - t : t)))
  }
  /** Brickwork with openings cut out of it. */
  skin(w: number, base: number, top: number, holes: Hole[] = [], phase = 0, paint = buff) {
    const { k } = this
    const ys = [base, base + 0.6, top, ...holes.flatMap((h) => [h.low, h.top])]
      .filter((y) => y >= base && y <= top)
      .sort((a, b) => a - b)
    const light = (y: number) => 0.85 + 0.15 * Math.min(1, (y - base) / 0.6)
    const sorted = holes.slice().sort((a, b) => a.x - b.x)
    for (let i = 1; i < ys.length; i++) {
      const [l, h] = [ys[i - 1], ys[i]]
      if (h - l < 1e-4) continue
      let left = 0
      const pier = (to: number) => {
        if (to - left > 1e-3) panel(k, left, to, l, h, 0, paint, phase, light(l), light(h))
      }
      for (const o of sorted) {
        if (o.low >= h - 1e-4 || o.top <= l + 1e-4) continue
        pier(o.x - o.w / 2)
        left = o.x + o.w / 2
      }
      pier(w)
    }
    for (const o of holes) {
      if (o.raw) continue
      const { x, w: wide, low: sill, top: to, rise = 0 } = o
      const inner = { ...paint, gain: paint.gain * 0.7 }
      for (const s of both)
        k.at(x + (s * wide) / 2, 0, 0, (-s * Math.PI) / 2, () =>
          panel(k, s > 0 ? -deep : 0, s > 0 ? 0 : deep, sill, to - rise, 0, inner)
        )
      if (rise) spandrels(k, { x, w: wide, sill, head: to, rise }, paint, deep)
      else k.box(x, to + 0.004, -deep / 2 - 0.003, wide, 0.012, deep, dim('#cbb483', 0.6))
    }
  }
  /** A wall with sashes. Lower ones have a brick arch, upper ones bricks on end below the eaves. */
  front(
    p: Vec2,
    q: Vec2,
    list: (at: (t: number) => number, w: number) => Hole[],
    top = soffitAt,
    more?: (at: (t: number) => number, w: number) => void
  ) {
    this.wall(p, q, (w, at) => {
      const holes = list(at, w)
      this.skin(w, this.foot(p, q), top, holes, p[0] + p[1])
      for (const o of holes) {
        if (!o.panes) continue
        sash(this.k, o, o.panes)
        if (o.frosted) pale(this.k, o)
        if (o.rise) brickArch(this.k, o)
        else soldiers(this.k, o.x, o.top + 0.004, o.w + 0.02, soffitAt - o.top - 0.006)
      }
      more?.(at, w)
    })
  }
}
const lower = (x: number, w: number, floor = low): Hole => ({ x, w, ...floor, rise: w * 0.1, panes: 2 })
const upper = (x: number, w: number): Hole => ({ x, w, ...high, panes: 2 })
/** Obscured glass of a bathroom, in front of the panes and behind the bars. */
function pale(k: Kit, { x, w, low, top }: Hole) {
  const y = (low + top) / 2
  sheet(k, x - w / 2 + 0.05, x + w / 2 - 0.05, y + 0.02, top - 0.05, -deep + 0.0415, 'glass:#8d9aa1')
  sheet(k, x - w / 2 + 0.05, x + w / 2 - 0.05, low + 0.05, y - 0.02, -deep + 0.0195, 'glass:#87949b')
}

/** A pane with a round top. */
function lancet(k: Kit, x: number, foot: number, w: number, top: number, z: number, tint: string) {
  const r = w / 2,
    y = top - r
  sheet(k, x - r, x + r, foot, y, z, tint)
  for (let i = 0; i < 6; i++) {
    const [a, b] = [(i * Math.PI) / 6, ((i + 1) * Math.PI) / 6]
    k.tri(
      [x, y, z],
      [x + r * Math.cos(a), y + r * Math.sin(a), z],
      [x + r * Math.cos(b), y + r * Math.sin(b), z],
      tint
    )
  }
}
const doorWide = 0.94
/** Panelled door in a white frame. `slot` has one long pane and a bar, the others two round-headed panes. */
function door(k: Kit, x: number, step: number, top: number, tint: string, handle: number, slot = false) {
  const z = -0.07,
    w = doorWide
  k.box(x, step - 0.05, 0.06, w + 0.06, 0.1, 0.3, 'concrete:#b9b3a6')
  for (const s of both)
    k.box(x + s * (w / 2 - 0.03), (step + top) / 2, z + 0.045, 0.06, top - step, 0.09, frame)
  k.box(x, top - 0.03, z + 0.045, w - 0.12, 0.06, 0.09, frame)
  k.box(x, step + 0.025, z + 0.045, w - 0.12, 0.05, 0.09, frame)
  k.box(x, (step + top) / 2, z + 0.015, w - 0.12, top - step - 0.06, 0.05, tint)
  const shade = dim(tint, 0.72)
  if (slot) {
    const u = x - handle * 0.02
    sheet(k, u - 0.085, u + 0.085, step + 0.93, top - 0.2, z + 0.042, shade)
    sheet(k, u - 0.065, u + 0.065, step + 0.95, top - 0.22, z + 0.045, 'glass:#2b3138')
    for (const s of both)
      sheet(k, x + s * 0.2 - 0.12, x + s * 0.2 + 0.12, step + 0.2, step + 0.68, z + 0.042, shade)
    k.cyl(x + handle * 0.33, step + 1.15, z + 0.09, 0.013, 0.013, 0.42, 'metal:#c8c7c2', 6)
    return
  }
  for (const s of both) {
    const u = x + s * 0.17
    lancet(k, u, step + 1, 0.2, top - 0.15, z + 0.042, dim(tint, 0.84))
    lancet(k, u, step + 1.02, 0.15, top - 0.18, z + 0.045, 'glass:#6d777d')
    for (const [a, b] of [
      [0.16, 0.42],
      [0.5, 0.84],
    ])
      sheet(k, u - 0.11, u + 0.11, step + a, step + b, z + 0.042, dim(tint, 0.88))
  }
  k.box(x, step + 0.92, z + 0.045, 0.24, 0.05, 0.02, 'metal:#d8d7d2')
  k.box(x + handle * 0.35, step + 1, z + 0.06, 0.025, 0.2, 0.04, 'metal:#c8c7c2')
}
/** Small lead canopy with a hollow curve. Its inner end stands against the turret. */
function canopy(k: Kit, a: number, b: number, y: number, s: number) {
  // From a to b along the wall. s points from the free end towards the turret.
  const line: Vec2[] = [
    [1, 0],
    [0.74, 0.09],
    [0.52, 0.2],
    [0.34, 0.33],
    [0.2, 0.46],
    [0.12, 0.56],
  ]
  const out = 0.52
  const at = ([f, h]: Vec2, near: boolean, front: boolean): Point => [
    near ? a + s * 0.42 * (1 - f) : b,
    y + 0.09 + h,
    front ? 0.02 + (out - 0.02) * f : 0,
  ]
  const quad = (points: Point[], gain: number) => {
    const ring = s > 0 ? points : points.slice().reverse()
    face(
      k,
      ring,
      { ...leads, gain: leads.gain * gain },
      ring.map(([u, v, z]): Vec2 => [u + z, v])
    )
  }
  for (let i = 1; i < line.length; i++) {
    const [p, q] = [line[i - 1], line[i]]
    quad([at(p, true, true), at(p, false, true), at(q, false, true), at(q, true, true)], 0.88 + 0.03 * i)
    quad([at(p, true, false), at(p, true, true), at(q, true, true), at(q, true, false)], 0.84)
    quad([at(p, false, true), at(p, false, false), at(q, false, false), at(q, false, true)], 0.8)
    const [m, n] = [at(p, true, false), at(q, true, false)]
    k.box((m[0] + n[0]) / 2 - s * 0.04, (m[1] + n[1]) / 2 + 0.03, 0.012, 0.16, n[1] - m[1] + 0.05, 0.022, lead)
  }
  const w = Math.abs(b - a),
    x = (a + b) / 2
  k.box(x, y + 0.045, out / 2, w, 0.09, out, white)
  k.box(x + s * 0.2, y + 0.69, 0.012, w - 0.4, 0.12, 0.024, lead)
}
/** Rainwater pipe from the gutter to the ground, close to the wall. */
function pipe(k: Kit, x: number, foot: number) {
  k.rod(x, edgeAt - 0.09, over, x, 4.62, 0.07, 0.034, black, 6)
  k.cyl(x, (4.62 + foot) / 2, 0.07, 0.034, 0.034, 4.62 - foot, black, 6)
  for (const y of [4.55, 3.05, 1.55, 0.3]) k.cyl(x, y, 0.07, 0.046, 0.046, 0.07, black, 6)
}

/** Canted bay of a house, with its slated roof. */
function bay(b: Part) {
  const { k, pair } = b
  const { bay: ring, free, party } = pair
  const top = 2.36
  for (let i = 1; i < 4; i++)
    b.wall(ring[i - 1], ring[i], (w) => {
      const o = lower(w / 2, i === 2 ? 0.9 : 0.6, bayed)
      b.skin(w, b.foot(ring[i - 1], ring[i]), top, [o], i)
      sash(k, o, 2)
      brickArch(k, o, 0.014, 0.2)
      k.box(w / 2, bayed.low - 0.05, 0.03, w + 0.04, 0.1, 0.18, white)
    })
  // White boards, then slates up to the wall.
  const along = towards(free, party),
    out = outOf(along, pair.turned)
  const c = bayAt + pair.extra
  const at = (t: number, by: number, y: number): Point => {
    const [x, z] = plus(plus(free, along, c + t), out, by)
    return [x, y, -z]
  }
  const reach = 0.11,
    eave = 2.51
  const [s, f, o] = [1.3 + reach * 1.5, bayFront + reach * 0.41, 0.65 + reach]
  const edge: Vec2[] = [
    [-s, 0],
    [-f, o],
    [f, o],
    [s, 0],
  ]
  const plan = edge.map(([t, by]): Vec2 => {
    const [x, , z] = at(t, by, 0)
    return [x, -z]
  })
  for (let i = 1; i < 4; i++)
    b.wall(plan[i - 1], plan[i], (w) => k.box(w / 2, eave - 0.095, -0.06, w, 0.17, 0.12, white))
  const [m, n] = [at(-0.5, 0, 3.13), at(0.5, 0, 3.13)]
  const e = edge.map(([t, by]) => at(t, by, eave))
  slope(k, [e[1], e[2], n, m], slates)
  slope(k, [e[0], e[1], m], slates)
  slope(k, [e[2], e[3], n], slates)
  k.rod(...e[1], ...m, 0.045, ridgeTile, 6)
  k.rod(...e[2], ...n, 0.045, ridgeTile, 6)
  // Lead dressed into the wall over the slates, in steps along both sides.
  b.wall(free, party, (_w, along) => {
    const x = (t: number) => along(c + t)
    k.box(x(0), 3.16, 0.014, 1.06, 0.12, 0.03, lead)
    for (const side of both)
      for (let i = 0; i < 6; i++) {
        const t = (i + 0.5) / 6
        k.box(x(side * (0.5 + (s - 0.5) * t)), 3.18 - 0.62 * t, 0.01, (s - 0.5) / 6 + 0.02, 0.13, 0.02, lead)
      }
  })
}

type Line = { p: Vec2; d: Vec2; out: Vec2 }
const eave = ({ p, out }: Line): Plane => [-out[0] * pitch, -out[1] * pitch, head + dot(p, out) * pitch]
const shifted = ({ p, d, out }: Line, by = over): [Vec2, Vec2] => [plus(p, out, by), d]
const cross = (a: Line, b: Line, by = over, other = by) => meet(...shifted(a, by), ...shifted(b, other))
const lift = (plane: Plane, p: Vec2): Point => [p[0], heightAt(plane, p), -p[1]]
/** The parts of an outline where each plane is the lowest. */
const lowest = (outline: Vec2[], planes: Plane[]) =>
  planes.map((plane) =>
    planes.reduce(
      (piece, other) => (other === plane || !piece.length ? piece : clip(piece, minus(other, plane))),
      outline
    )
  )

/** One side of a party wall. `clip` wants its ring anticlockwise. */
const share = (ring: Vec2[], turned: boolean, plane: Plane) =>
  clip(turned ? ring.slice().reverse() : ring, plane)

/** The roof which a house and its flats share, in plan points. */
function roof(pair: Pair) {
  const { turned, free, party, back, rear, end } = pair
  const line = (p: Vec2, q: Vec2): Line => {
    const d = towards(p, q)
    return { p, d, out: outOf(d, turned) }
  }
  const front = line(free, end?.corner ?? party),
    behind = line(end?.bend ?? back, rear),
    hip = line(rear, free)
  const [f, r, h] = [front, behind, hip].map(eave)
  // Where the front meets the slope behind it.
  const ridge = minus(f, r)
  const onRidge = (p: Vec2, d: Vec2): Vec2 =>
    plus(p, d, -heightAt(ridge, p) / (ridge[0] * d[0] + ridge[1] * d[1]))
  const across = towards(party, back)
  // The hips meet on the ridge, half the depth behind the free end.
  const near = onRidge(free, [front.d[0] - front.out[0], front.d[1] - front.out[1]])
  const [a, d] = [cross(front, hip), cross(behind, hip)]
  if (!end) {
    const split = onRidge(party, across)
    const e = meet(...shifted(front), party, across),
      g = meet(...shifted(behind), party, across)
    return {
      front,
      behind,
      hip,
      near,
      split,
      a,
      d,
      e,
      g,
      top: heightAt(f, split),
      planes: [f, r, h],
      house: [
        { ring: [a, e, split, near], plane: f },
        { ring: [near, split, g, d], plane: r },
        { ring: [d, a, near], plane: h },
      ],
      flats: [],
    }
  }
  // The end is bent. The creases run from the front corner to the ridge and on to the bend at the back.
  const { corner, far, bend } = end
  const crease = towards(corner, bend),
    gable = towards(corner, far)
  const turn = onRidge(corner, crease),
    top = heightAt(f, turn)
  const rising = (p: Vec2, way: Vec2): Plane => {
    const by = (top - head) / dot([turn[0] - p[0], turn[1] - p[1]], way)
    return [way[0] * by, way[1] * by, head - dot(p, way) * by]
  }
  const w1 = rising(corner, gable),
    w2 = rising(bend, [-gable[0], -gable[1]])
  const gap = minus(w1, w2)
  const peak = plus(corner, gable, -heightAt(gap, corner) / (gap[0] * gable[0] + gap[1] * gable[1]))
  const e = meet(...shifted(front), corner, crease)
  const square: Vec2 = [-gable[1], gable[0]]
  const o = plus(bend, gable, over)
  const g = meet(...shifted(behind), o, square),
    v = plus(far, gable, over)
  // Everything on one side of the party wall belongs to the house.
  const normal: Vec2 = [-across[1], across[0]]
  const s = Math.sign(dot([free[0] - party[0], free[1] - party[1]], normal))
  const mine: Plane = [normal[0] * s, normal[1] * s, -dot(party, normal) * s]
  const other: Plane = [-mine[0], -mine[1], -mine[2]]
  const main = [
    { ring: [a, e, turn, near], plane: f },
    { ring: [near, turn, bend, g, d], plane: r },
  ]
  return {
    front,
    behind,
    hip,
    near,
    split: onRidge(party, across),
    a,
    d,
    e,
    g,
    turn,
    peak,
    v,
    top,
    planes: [f, r, h],
    house: [
      ...main.map(({ ring, plane }) => ({ ring: share(ring, turned, mine), plane })),
      { ring: [d, a, near], plane: h },
    ],
    flats: [
      ...main.map(({ ring, plane }) => ({ ring: share(ring, turned, other), plane })),
      { ring: [corner, peak, turn], plane: w1 },
      { ring: [turn, peak, v, g, bend], plane: w2 },
    ],
  }
}
type Roof = ReturnType<typeof roof>

/** Light from the pavement on the white boards over it. */
const glow: Point = [1.7, 1.75, 1.85]
/** A level face which looks down. */
function down(k: Kit, plan: Vec2[]) {
  const points = plan.map(([x, y]): Point => [x, soffitAt, -y])
  const [a, b, c] = points
  const turn = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])
  const order = turn > 0 ? points.slice().reverse() : points
  for (let i = 2; i < order.length; i++) k.tri(order[0], order[i - 1], order[i], under, undefined, glow)
}
/** White board and black gutter along an edge of the roof. */
function gutter(b: Part, p: Vec2, q: Vec2) {
  if (apart(p, q) < 0.12) return
  b.wall(p, q, (w) => {
    b.k.box(w / 2, soffitAt + 0.085, -0.012, w + 0.01, 0.17, 0.024, white)
    b.k.rod(-0.02, edgeAt - 0.055, 0.042, w + 0.02, edgeAt - 0.055, 0.042, 0.055, black, 7)
  })
}
/** Two faces of a white board which closes the end of the boxed eaves. */
function cap(k: Kit, wallEnd: Vec2, tip: Vec2) {
  const ring: Point[] = [
    [wallEnd[0], soffitAt, -wallEnd[1]],
    [tip[0], soffitAt, -tip[1]],
    [tip[0], edgeAt - 0.01, -tip[1]],
    [wallEnd[0], head - 0.01, -wallEnd[1]],
  ]
  for (const points of [ring, ring.slice().reverse()]) {
    k.tri(points[0], points[1], points[2], white)
    k.tri(points[0], points[2], points[3], white)
  }
}
const tiles = (k: Kit, p: Vec2, y: number, q: Vec2, z: number) =>
  k.rod(p[0], y, -p[1], q[0], z, -q[1], 0.07, ridgeTile, 6)

/** Buff brick stack on the ridge with a corbelled cap, lead round its foot and one pot. */
function stack(k: Kit, [x, y]: Vec2, ridge: number, along: Vec2) {
  k.at(x, ridge, -y, Math.atan2(along[1], along[0]), () => {
    face4(k, 0.68, 0.56, -0.55, 0.44)
    k.box(0, -0.12, 0, 0.74, 0.3, 0.62, lead)
    const stone = '#d3c39c'
    for (const [w, d, low, high] of [
      [0.76, 0.64, 0.4, 0.46],
      [0.72, 0.6, 0.46, 0.56],
      [0.8, 0.68, 0.56, 0.62],
      [0.88, 0.76, 0.62, 0.68],
      [0.95, 0.83, 0.68, 0.74],
    ])
      k.box(0, (low + high) / 2, 0, w, high - low, d, stone)
    k.cyl(0, 0.92, 0, 0.115, 0.125, 0.38, '#a08f74', 10)
    k.cyl(0, 1.1, 0, 0.13, 0.13, 0.05, '#ab9a7e', 10)
    k.cyl(0, 1.127, 0, 0.09, 0.09, 0.004, '#1d1a19', 10)
  })
}
/** Four brick faces round a stack. */
function face4(k: Kit, w: number, d: number, low: number, high: number) {
  for (let i = 0; i < 4; i++) {
    const [a, b] = i % 2 ? [d, w] : [w, d]
    k.at(0, 0, 0, (i * Math.PI) / 2, () => panel(k, -a / 2, a / 2, low, high, b / 2, buff))
  }
}
/** Television dish on its arm. */
function dish(k: Kit, x: number, y: number, z: number) {
  k.rod(x, y - 0.35, 0.02, x, y, z, 0.018, '#7e8284', 5)
  k.ball(x, y + 0.1, z + 0.02, 0.29, 0.3, 0.05, '#6a6e70')
  k.rod(x, y - 0.1, z, x, y - 0.06, z + 0.3, 0.012, '#7e8284', 5)
}

/** The house at the free end. */
function house(b: Part, r: Roof) {
  const { k, pair } = b
  const { free, party, back, rear, extra, end } = pair
  const step = b.ground(b.out(free, party, doorAt + extra, 0.35)) + 0.04
  const top = Math.max(2.06, step + 1.98)
  const s = pair.turned ? -1 : 1
  b.front(
    free,
    party,
    (at) => [
      { x: at(doorAt + extra), w: doorWide, low: step, top },
      upper(at(bayAt + extra), 0.88),
      { ...upper(at(doorAt + 0.04 + extra), 0.62), frosted: true },
    ],
    soffitAt,
    (at, w) => {
      door(k, at(doorAt + extra), step, top, doors[pair.house] ?? '#2f4a5e', -s)
      canopy(k, at(3.52 + extra), at(end ? 4.6 : Math.min(w, 4.6 + extra)), top + 0.17, s)
      pipe(k, at(3.44 + extra), b.foot(free, party) + 0.1)
      if (pair.house === 'w884149426')
        k.sign(at(doorAt) + 0.27, step + 0.93, -0.021, 0.12, 0.06, '157', 'transparent', '#3a3c3e', 0, {
          font: 'Arial,sans-serif',
          border: false,
          height: 0.9,
          weight: 400,
        })
    }
  )
  bay(b)
  // The back and the free end are estimates.
  b.front(
    back,
    rear,
    (at, w) => [
      lower(at(1.05), 0.88),
      { x: at(w - 1.45), w: 1.5, low: b.ground(b.out(back, rear, w - 1.45, 0.35)) + 0.04, top: 2.16 },
      upper(at(1.05), 0.88),
      upper(at(w - 1.45), 0.88),
    ],
    soffitAt,
    (at, w) => gardenDoors(b, at(w - 1.45), b.ground(b.out(back, rear, w - 1.45, 0.35)) + 0.04)
  )
  b.wall(rear, free, (w) => {
    b.skin(w, b.foot(rear, free), soffitAt, [], rear[0])
    if (pair.house === 'w884149426') dish(k, w - 0.45, 5.75, 0.62)
  })
  if (!end)
    // The roof runs on over the flats next door. This wall closes it until they are modelled.
    b.wall(party, back, (w, at) => {
      b.skin(w, b.foot(party, back), head - 0.02, [], party[0])
      gableTop(k, w, at, apart(party, r.split), r.top - 0.02)
    })
  for (const { ring, plane } of r.house)
    slope(
      k,
      ring.map((p) => lift(plane, p)),
      slates
    )
  tiles(k, r.near, r.top, r.split, r.top)
  tiles(k, r.near, r.top, r.a, edgeAt)
  tiles(k, r.near, r.top, r.d, edgeAt)
  const p = meet(...shifted(r.front), party, towards(party, back)),
    q = meet(...shifted(r.behind), party, towards(party, back))
  down(k, [free, party, p, r.a])
  down(k, [rear, free, r.a, r.d])
  down(k, [back, rear, r.d, q])
  gutter(b, r.a, end ? plus(p, r.front.d, -0.5) : p)
  gutter(b, q, r.d)
  gutter(b, r.d, r.a)
  if (!end) stack(k, plus(r.near, r.front.d, 0.45), r.top, r.front.d)
}
/** Brickwork between the eaves and the slopes. `peak` is the distance of the ridge from the start of the wall. */
function gableTop(k: Kit, w: number, at: (t: number) => number, peak: number, top: number, foot = head - 0.02) {
  const ring: Vec2[] = [
    [at(0), foot],
    [at(w), foot],
    [at(peak), top],
  ]
  if (at(1) < at(0)) ring.reverse()
  face(
    k,
    ring.map(([x, y]): Point => [x, y, 0]),
    buff,
    ring
  )
}
/** Glazed doors to a garden, and their small brick step. */
function gardenDoors(b: Part, x: number, step: number) {
  const { k } = b
  const top = 2.16,
    y = (step + top) / 2,
    h = top - step,
    z = -deep
  k.box(x, step - 0.05, 0.1, 1.7, 0.1, 0.4, 'concrete:#b9b3a6')
  for (const s of both) {
    k.box(x + s * 0.71, y, z + 0.035, 0.08, h, 0.08, frame)
    k.box(x + s * 0.05, y, z + 0.035, 0.09, h, 0.07, frame)
    k.box(x + s * 0.38, step + 0.13, z + 0.03, 0.6, 0.26, 0.06, frame)
    sheet(k, x + s * 0.38 - 0.3, x + s * 0.38 + 0.3, step + 0.2, top - 0.06, z + 0.012, 'glass:#354153')
    k.box(x + s * 0.38, step + 1.05, z + 0.02, 0.58, 0.03, 0.03, frame)
  }
  k.box(x, top - 0.05, z + 0.035, 1.5, 0.1, 0.08, frame)
  soldiers(k, x, top + 0.004, 1.52)
}

/** The flats with the turret and the bent end. */
function flats(b: Part, r: Roof) {
  const { k, pair } = b
  const { party, back, turned } = pair
  const { corner, far, bend, turret } = pair.end!
  const s = turned ? -1 : 1
  const foot = b.foot(party, corner)
  b.wall(party, turret[0], (w) => b.skin(w, foot, soffitAt))
  for (let i = 1; i < 6; i++)
    b.front(turret[i - 1], turret[i], (_at, w) => {
      if (i === 1 || i === 5) return []
      const wide = i === 3 ? 0.67 : 0.62
      return [lower(w / 2, wide), upper(w / 2, wide)]
    })
  const step = b.ground(b.out(corner, party, flatDoor, -0.35)) + 0.04
  const top = Math.max(2.12, step + 1.98)
  b.front(
    turret[5],
    corner,
    (at, w) => [{ x: at(w - flatDoor), w: doorWide, low: step, top }, upper(at(w - 0.7), 0.64)],
    soffitAt,
    (at, w) => {
      const x = at(w - flatDoor)
      door(k, x, step, top, doors[pair.flats!] ?? '#e4e2da', s, pair.flats === 'w884149425')
      soldiers(k, x, top + 0.004, doorWide + 0.04)
      pipe(k, at(w - 0.05), foot + 0.1)
    }
  )
  gable(b, r)
  // Backs, by the pattern of the front.
  b.front(far, bend, (at, w) => [lower(at(w / 2), 0.64), upper(at(w / 2), 0.64)])
  b.front(
    bend,
    back,
    (at, w) => [
      lower(at(1.3), 0.88),
      { x: at(w / 2 + 0.2), w: 1.5, low: b.ground(b.out(bend, back, w / 2 + 0.2, 0.35)) + 0.04, top: 2.16 },
      lower(at(w - 1.3), 0.88),
      upper(at(1.3), 0.88),
      upper(at(w / 2 + 0.2), 0.62),
      upper(at(w - 1.3), 0.88),
    ],
    soffitAt,
    (at, w) => {
      gardenDoors(b, at(w / 2 + 0.2), b.ground(b.out(bend, back, w / 2 + 0.2, 0.35)) + 0.04)
      pipe(k, at(w - 0.3), b.foot(bend, back) + 0.1)
    }
  )

  for (const { ring, plane } of r.flats)
    if (ring.length > 2)
      slope(
        k,
        ring.map((p) => lift(plane, p)),
        slates
      )
  tiles(k, r.split, r.top, r.turn!, r.top)
  // The ridge ends behind the raised gable.
  const stop = plus(r.peak!, towards(r.peak!, r.turn!), 0.25)
  tiles(k, r.turn!, r.top, stop, r.top)
  tiles(k, r.turn!, r.top, r.g, edgeAt)
  // Lead in the valley over the front corner.
  k.rod(corner[0], head + 0.005, -corner[1], r.turn![0], r.top + 0.005, -r.turn![1], 0.03, dim(lead, 0.7), 4)
  turretRoof(b, r)
  const q = meet(...shifted(r.behind), party, towards(party, back))
  down(k, [bend, back, q, r.g])
  down(k, [far, bend, r.g, r.v!])
  gutter(b, r.g, q)
  gutter(b, r.v!, r.g)
  cap(k, far, r.v!)
  cap(k, corner, r.e)
  stack(k, plus(r.near, r.front.d, apart(r.near, r.split) + 0.48), r.top, r.front.d)
}
/** Roof of the turret, its eaves and the eaves beside it. */
function turretRoof(b: Part, r: Roof) {
  const { k, pair } = b
  const { corner, turret: t } = pair.end!
  const faces = t.slice(1).map((q, i): Line => {
    const d = towards(t[i], q)
    return { p: t[i], d, out: outOf(d, pair.turned) }
  })
  const planes = faces.map(({ p, out }): Plane => {
    const at = edgeAt + turretOver * pitch
    return [-out[0] * pitch, -out[1] * pitch, at + dot(p, out) * pitch]
  })
  const edge = faces.slice(1).map((f, i) => cross(faces[i], f, turretOver))
  const start = plus(plus(t[0], faces[0].out, turretOver), r.front.out, -1.7),
    stop = plus(plus(t[5], faces[4].out, turretOver), r.front.out, -1.7)
  const outline = [start, ...edge, stop]
  const pieces = lowest(pair.turned ? outline.slice().reverse() : outline, planes)
  const key = ([x, y]: Vec2) => Math.round(x * 50) + ',' + Math.round(y * 50)
  const seen = new Set<string>()
  pieces.forEach((ring, i) => {
    if (ring.length < 3) return
    slope(
      k,
      ring.map((p) => lift(planes[i], p)),
      slates
    )
    ring.forEach((p, j) => {
      const q = ring[(j + 1) % ring.length]
      seen.add(key(p) + ' ' + key(q))
      if (!seen.has(key(q) + ' ' + key(p)) || apart(p, q) < 0.25) return
      tiles(k, p, heightAt(planes[i], p), q, heightAt(planes[i], q))
    })
  })
  // The main eaves meet the sides of the turret.
  const onto = (f: Line) => meet(...shifted(r.front), ...shifted(f, turretOver))
  const [left, right] = [onto(faces[0]), onto(faces[4])]
  const line = [left, ...edge, right]
  for (let i = 1; i < line.length; i++) {
    down(
      k,
      [t[i - 1], t[i], line[i], line[i - 1]].filter((p, j, all) => j === 0 || apart(p, all[j - 1]) > 0.01)
    )
    gutter(b, line[i - 1], line[i])
  }
  down(k, [t[5], corner, r.e, right])
  gutter(b, right, r.e)
}

/** Blank gable along the passage, with a raised coping, a recessed door and the meters. */
function gable(b: Part, r: Roof) {
  const { k, pair } = b
  const { corner, far } = pair.end!
  b.wall(corner, far, (w, at) => {
    const s = Math.sign(at(1) - at(0))
    const peak = apart(corner, r.peak!)
    const foot = b.foot(corner, far)
    const place = 1.98,
      wide = 1.25,
      set = 0.95
    const floor = b.ground(b.out(corner, far, place, 0.3)) + 0.01
    const top = Math.max(2.03, floor + 2.02)
    const x = at(place)
    b.skin(w, foot, head - 0.02, [{ x, w: wide, low: floor, top, raw: true }], corner[0])
    const rise = 0.26
    gableTop(k, w, at, peak, r.top + rise - 0.06)
    // Recess with brick sides, a white ceiling and the door of the upper flat.
    const shade = { ...buff, gain: buff.gain * 0.72 }
    for (const e of both)
      k.at(x + (e * wide) / 2, 0, 0, (-e * Math.PI) / 2, () =>
        panel(k, e > 0 ? -set : 0, e > 0 ? 0 : set, floor, top, 0, shade, 0, 0.9, 1)
      )
    panel(k, x - wide / 2, x + wide / 2, floor, top, -set, { ...buff, gain: buff.gain * 0.55 })
    k.box(x, top + 0.02, -set / 2, wide, 0.04, set, '#d9d6cc')
    k.box(x, floor - 0.03, -set / 2, wide, 0.06, set, 'flags:#b5ad9d')
    k.at(x, 0, -set + 0.09, 0, () => door(k, 0, floor + 0.04, top - 0.06, '#dedbd2', s))
    // Slabs of the coping, weathered stone over the brickwork.
    for (const [a, z] of [
      [0, peak],
      [w, peak],
    ]) {
      const [p, q] = [
        [at(a), head + 0.1],
        [at(z), r.top + rise],
      ]
      const [m, n] = p[0] < q[0] ? [p, q] : [q, p]
      const l = Math.hypot(n[0] - m[0], n[1] - m[1]),
        turn = Math.atan2(n[1] - m[1], n[0] - m[0])
      const [u, v] = [(m[0] + n[0]) / 2, (m[1] + n[1]) / 2]
      k.box(u, v - 0.035, -0.13, l + 0.05, 0.07, 0.34, '#b3aa97', 0, 0, turn)
      // Lead and brick between the coping and the slates.
      k.box(u, v - 0.2, -0.16, l - 0.1, 0.27, 0.24, dim(lead, 0.72), 0, 0, turn)
    }
    // Meter boxes with their ducts and a bell.
    for (const t of [0.5, 0.96]) {
      const u = at(t)
      k.box(u, 0.82, 0.075, 0.4, 0.6, 0.15, '#d8d5cc')
      k.box(u, 0.82, 0.153, 0.35, 0.55, 0.008, '#e2dfd7')
      k.cyl(u - 0.05, (0.52 + foot) / 2, 0.06, 0.028, 0.028, 0.52 - foot, '#a9a69e', 6)
    }
    k.box(at(0.3), 1.32, 0.03, 0.09, 0.2, 0.06, '#77797a')
    if (pair.flats === 'w884149425') dish(k, at(w - 1.3), 5.15, 0.5)
  })
}

// Shrubs of a bed: distance along the front, out from the wall, width, height and colour. The first
// list counts from the free end and the second from the party wall.
type Shrub = [number, number, number, number, string]
const gold = '#b9a820',
  sage = '#76845e',
  leafy = '#55682f'
/** 157 to 161 on 3 April 2026: golden euonymus before the bay, grey-green bushes round the turret. */
const planted: Shrub[][] = [
  [
    [0.42, 0.6, 0.85, 0.35, '#8c7f86'],
    [0.98, 0.72, 0.85, 0.48, leafy],
    [1.72, 1.02, 1.5, 0.95, gold],
    [2.55, 1.06, 1.5, 1.06, gold],
  ],
  [
    [0.66, 1.5, 1.35, 0.78, gold],
    [1.25, 1.72, 1.2, 0.82, sage],
    [2.0, 1.72, 1.6, 1.3, sage],
    [2.72, 1.3, 0.85, 1.65, leafy],
  ],
]
/** Low hedges, as the pictures of 39 (2025) and 83 (2022) show from further away. */
const hedged: Shrub[][] = [
  [0.5, 1.05, 1.6, 2.15, 2.7].map((t, i): Shrub => [t, i ? 1 : 0.75, 1.05, 0.6 + (i % 2) * 0.05, leafy]),
  [
    [0.62, 1.5, 1.25, 0.7, sage],
    [1.25, 1.74, 1.2, 0.75, leafy],
    [1.95, 1.74, 1.3, 0.85, sage],
    [2.6, 1.5, 1.15, 0.95, leafy],
  ],
]

/** Slabs up to the walls and the beds in them. */
function yard(b: Part) {
  const { k, pair, site } = b
  if (!b.street) return
  const { free, party, end, turned, extra, beds } = pair
  const mine = site.id === pair.house
  const patch = (points: Vec2[], finish: string, y: number) =>
    terrain(k, () =>
      k.convexGround(
        (turned ? points : points.slice().reverse()).map(([x, y]): Vec2 => [x, -y]),
        y,
        finish
      )
    )
  const slabs = 'flags:#c3bba9'
  const [p, q] = mine ? [free, party] : [party, end!.corner]
  const w = apart(p, q),
    [near, wide] = kerb[pair.house].slice(mine ? 0 : 1)
  patch([p, q, b.out(p, q, w, wide), b.out(p, q, 0, near)], slabs, -0.014)
  if (!mine) {
    // Flags from the gable to the middle of the passage, and the corner between the two fronts.
    const { corner, far } = end!
    const g = apart(corner, far),
      reach = passage[site.id]
    const [m, n] = [b.out(corner, far, 0, reach), b.out(corner, far, g, reach)]
    patch([corner, far, n, m], slabs, -0.014)
    patch([corner, m, b.out(p, q, w, wide)], slabs, -0.014)
  }
  const bed = beds[mine ? 0 : 1]
  patch(bed.slice().reverse(), 'aggregate:#6d5a48', -0.006)
  const list = (pair.house === 'w884149426' ? planted : hedged)[mine ? 0 : 1]
  list.forEach(([t, out, width, height, tint], i) => {
    const [x, y] = b.out(p, q, t + (mine ? extra : 0), out)
    rigid(k, k.ground(x, -y), () =>
      leafyShrub(k, [x, -0.02, -y], width, height, foliage(tint), { seed: i * 1.9 + x })
    )
  })
}
/** From the front to the footway of the loop road at the free end, the party wall and the front corner. */
const kerb: Record<string, number[]> = {
  w884149426: [1.3, 2.8, 4.9],
  w884149424: [3.4, 5.2, 6.3],
  w884149430: [2, 3.1, 4.4],
  w884149428: [1.6, 3.7, 5.1],
  w884149411: [1.7, 3.6],
}
/** From each gable to the middle of the mapped path. */
const passage: Record<string, number> = {
  w884149425: 1.7,
  w884149423: 2.9,
  w884149429: 3.4,
  w884149427: 1.7,
}

export function paintPair(k: Kit, site: Feature) {
  const pair = pairs().get(site.id)
  if (!pair) return false
  const b = new Part(k, pair, site),
    r = roof(pair)
  // Both halves share the level of the pavement, but each stands on its own foundation.
  const up = b.street ? b.level - foundationLevel(site) : 0
  k.at(0, up, 0, 0, () => (site.id === pair.house ? house(b, r) : flats(b, r)))
  yard(b)
  // Sight lines use the same roof.
  if (b.street)
    roofProfiles.set(site, (x, z) => {
      const heights = r.planes.map((plane) => heightAt(plane, [x, -z]))
      return b.level + Math.max(head, Math.min(r.top, site.id === pair.house ? Math.min(...heights) : r.top))
    })
  return true
}

/** One half of a pair for the list of models. The view is as in `BuildingDetail`. */
export const cornerPair = (
  id: string,
  name: string,
  view: BuildingDetail['view'],
  partOf?: string
): BuildingDetail => ({
  id,
  name,
  ...(partOf ? { partOf } : {}),
  view,
  wall: 'painted:#cfb38c',
  roof: 'slate:#78706a',
  eaves: soffitAt,
  roofRise: 3.4,
  mass: paintPair,
})
