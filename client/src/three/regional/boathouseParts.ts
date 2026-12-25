import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { flat, ground, panel, slope, type Coat, type Point } from './defrevilleParts'
import { dim, sheet } from './homeFinish'

// Parts which the boathouses between Victoria Bridge and Fort St George Bridge
// have in common: boat doors, balconies, timber framing, stairs and ventilators.
// A plan runs along the front from its left end seen from outside (u) and into
// the building (v), like the villas in defrevilleParts, so a point lies at
// (u, y, -v). Heights count from the slipway in front, not from the foundation.

const both = [-1, 1]

/** Draw in the plan of an outer wall. `grade` gives the ground at a point of the plan. */
export function onPlan(
  k: Kit,
  site: Feature,
  edge: number,
  slip: number,
  paint: (grade: (u: number, v: number) => number) => void
) {
  const { points } = site
  const a = points[edge],
    b = points[(edge + 1) % points.length]
  const yaw = yawOf(a, b),
    [c, s] = [Math.cos(yaw), Math.sin(yaw)]
  const street = k.scope === 'district',
    level = foundationLevel(site)
  const grade = (u: number, v: number) =>
    street ? walkHeight(a[0] + u * c - v * s, a[1] - u * s - v * c) - level - slip : 0
  k.at(a[0], street ? slip : 0, a[1], yaw, () => paint(grade))
}
/** The outline of a building in the plan of one of its walls. */
export function planOf(site: Feature, edge: number): Vec2[] {
  const { points } = site
  const a = points[edge],
    b = points[(edge + 1) % points.length]
  const yaw = yawOf(a, b),
    [c, s] = [Math.cos(yaw), Math.sin(yaw)]
  return points.map(([x, z]) => {
    const [dx, dz] = [x - a[0], z - a[1]]
    return [dx * c - dz * s, -(dx * s + dz * c)]
  })
}

/** Paving on the ground in front, from a line of plan points. Left out of a single building. */
export function yard(k: Kit, slip: number, points: Vec2[], finish = 'asphalt:#8b8a88') {
  if (k.scope === 'district') k.at(0, -slip, 0, 0, () => ground(k, points, finish))
}

/** A straight timber on a wall, from one point to another. */
export function stud(k: Kit, [x, y]: Vec2, [u, v]: Vec2, wide: number, tint: string, z = 0.02, deep = 0.06) {
  const long = Math.hypot(u - x, v - y)
  if (long < 0.02) return
  k.box((x + u) / 2, (y + v) / 2, z, long, wide, deep, tint, 0, 0, Math.atan2(v - y, u - x))
}

/** Foot of a door on sloping ground: its lower side counts. */
export const footing = (grade: (u: number, v: number) => number, x: number, w: number) =>
  Math.min(grade(x - w / 2, -0.25), grade(x + w / 2, -0.25)) + 0.01

export type DoorLook = 'boards' | 'laps' | 'slant' | 'bars' | 'roller'
/** A pair of boat doors in an opening, or one roller shutter. X is the middle, z the face of the doors. */
export function boatDoor(
  k: Kit,
  x: number,
  low: number,
  top: number,
  w: number,
  tint: string,
  { look = 'boards' as DoorLook, z = -0.09, holes = 0, leaves = 2, dark = 0.72, trim = tint } = {}
) {
  const h = top - low,
    y = (low + top) / 2,
    line = dim(tint, dark)
  const l = x - w / 2
  if (look === 'bars') {
    // Open bars in front of the racks inside.
    sheet(k, l, l + w, low, top, z - 0.05, '#15181b')
    const n = Math.max(4, Math.round(w / 0.17))
    for (let i = 0; i <= n; i++)
      k.box(l + (w * i) / n, y, z, i % Math.round(n / 2) ? 0.07 : 0.13, h, 0.06, tint)
    for (const t of [low + 0.1, top - 0.1]) k.box(x, t, z + 0.02, w, 0.16, 0.06, tint)
    return
  }
  sheet(k, l, l + w, low, top, z, tint)
  if (look === 'roller') {
    for (let t = low + 0.1; t < top; t += 0.105) k.box(x, t, z + 0.008, w, 0.03, 0.03, line)
    k.box(x, low + 0.05, z + 0.02, w, 0.1, 0.05, line)
    return
  }
  const each = w / leaves
  for (let i = 0; i < leaves; i++) {
    const a = l + each * i,
      mid = a + each / 2
    for (const s of both) k.box(mid + s * (each / 2 - 0.045), y, z + 0.014, 0.085, h, 0.03, trim)
    if (look === 'laps')
      for (let t = low + 0.2; t < top - 0.05; t += 0.21)
        k.box(mid, t, z + 0.006, each - 0.17, 0.028, 0.022, line)
    if (look === 'boards') {
      const n = Math.max(2, Math.round((each - 0.17) / 0.145))
      for (let j = 1; j < n; j++)
        k.box(a + 0.085 + ((each - 0.17) * j) / n, y, z + 0.003, 0.012, h, 0.008, line)
    }
    if (look === 'slant') {
      // Boards rise from the outer foot of each leaf to the middle.
      const d = i * 2 < leaves ? 1 : -1
      const [b, c] = [a + 0.09, a + each - 0.09]
      for (let t = low - each; t < top; t += 0.21) {
        const p: Vec2 = [d > 0 ? b : c, t],
          q: Vec2 = [d > 0 ? c : b, t + each - 0.18]
        const cut = (e: Vec2, f: Vec2, at: number): Vec2 => [
          e[0] + ((f[0] - e[0]) * (at - e[1])) / (f[1] - e[1]),
          at,
        ]
        const from = p[1] < low ? cut(p, q, low) : p,
          to = q[1] > top ? cut(p, q, top) : q
        if (from[1] < top && to[1] > low) stud(k, from, to, 0.016, line, z + 0.004, 0.01)
      }
    }
    if (holes) {
      k.cyl(mid, holes, z + 0.012, 0.24, 0.24, 0.05, dim(tint, 0.8), 16, Math.PI / 2)
      k.cyl(mid, holes, z + 0.022, 0.19, 0.19, 0.05, 'glass:#5d6a70', 16, Math.PI / 2)
    }
  }
  for (const s of both) k.box(x + s * 0.09, low + 1.05, z + 0.05, 0.05, 0.17, 0.05, '#2a2c2e')
}

export type RailLook = {
  high?: number
  /** Greatest distance between posts. */
  bay?: number
  /** Heights of the level bars or wires below the handrail. */
  bars?: number[]
  /** Distance between upright bars. */
  every?: number
  thick?: number
  tint: string
  /** Colour of the thin bars. */
  thin?: string
  ends?: [boolean, boolean]
}
/** Railing from a to b, level or along a stair. Points are (u, height of the foot, v). */
export function railing(k: Kit, a: Point, b: Point, r: RailLook) {
  const {
    high = 1.05,
    bay = 1.6,
    bars = [],
    every = 0,
    thick = 0.045,
    tint,
    thin = tint,
    ends = [true, true],
  } = r
  const at = (t: number, up: number): Point => [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t + up,
    -(a[2] + (b[2] - a[2]) * t),
  ]
  const run = Math.hypot(b[0] - a[0], b[2] - a[2])
  const yaw = Math.atan2(b[2] - a[2], b[0] - a[0])
  const bar = (up: number, wide: number, tint: string) => {
    const [x, y, z] = at(0.5, up)
    k.at(x, y, z, yaw, () =>
      k.box(0, 0, 0, Math.hypot(run, b[1] - a[1]), wide, wide, tint, 0, 0, Math.atan2(b[1] - a[1], run))
    )
  }
  const post = (t: number, wide: number, low: number, tint: string) => {
    const [x, y, z] = at(t, (low + high) / 2)
    k.at(x, y, z, yaw, () => k.box(0, 0, 0, wide, high - low, wide, tint))
  }
  bar(high, thick * 1.15, tint)
  for (const up of bars) bar(up, Math.min(0.03, thick * 0.6), thin)
  const n = Math.max(1, Math.ceil(run / bay - 0.01))
  for (let i = 0; i <= n; i++) if ((i || ends[0]) && (i < n || ends[1])) post(i / n, thick, 0, tint)
  if (!every) return
  const m = Math.max(2, Math.round(run / every))
  for (let i = 1; i < m; i++) post(i / m, 0.018, bars[0] ?? 0.08, thin)
}

/** Straight stair with open treads between two strings. `a` is the foot and `b` the head, both (u, height, v). */
export function flight(k: Kit, a: Point, b: Point, wide: number, tint: string, tread = tint, closed = false) {
  const run = Math.hypot(b[0] - a[0], b[2] - a[2]),
    rise = b[1] - a[1]
  const n = Math.max(2, Math.round(rise / 0.18))
  const yaw = Math.atan2(b[2] - a[2], b[0] - a[0])
  k.at(a[0], a[1], -a[2], yaw, () => {
    for (let i = 1; i < n; i++) {
      k.box((run * (i - 0.5)) / n + 0.01, (rise * i) / n - 0.02, 0, run / n + 0.03, 0.045, wide - 0.08, tread)
      if (closed) k.box((run * (i - 1)) / n, (rise * (i - 0.5)) / n, 0, 0.03, rise / n, wide - 0.08, tint)
    }
    for (const s of both)
      k.box(
        run / 2,
        rise / 2 - 0.04,
        s * (wide / 2 - 0.025),
        Math.hypot(run, rise),
        0.24,
        0.05,
        tint,
        0,
        0,
        Math.atan2(rise, run)
      )
  })
}

/** Spiral stair round a post, from one turn to another. Angles count from the right, seen from above. */
export function spiral(
  k: Kit,
  [u, v]: Vec2,
  [low, high]: Vec2,
  r: number,
  [from, to]: Vec2,
  tint: string,
  tread = '#a7abab'
) {
  k.cyl(u, (low + high + 1) / 2, -v, 0.07, 0.07, high - low + 1, tint, 8)
  const n = Math.round((high - low) / 0.21)
  const rail = (i: number): Point => {
    const t = from + ((to - from) * i) / n
    return [u + r * Math.cos(t), low + ((high - low) * i) / n + 1, -v - r * Math.sin(t)]
  }
  for (let i = 0; i < n; i++) {
    const t = from + ((to - from) * (i + 0.5)) / n,
      y = low + ((high - low) * (i + 1)) / n
    k.at(u, y - 0.02, -v, t, () => {
      k.box(r / 2, 0, 0, r, 0.045, r * 0.34, tread)
      k.box(r, 0.45, 0, 0.022, 0.96, 0.022, tint)
    })
    k.rod(...rail(i), ...rail(i + 1), 0.026, tint, 5)
  }
}

/** White flagpole in brackets on a wall, with its cap. */
export function flagpole(k: Kit, u: number, v: number, foot: number, top: number, tint = '#e9e9e4') {
  k.cyl(u, (foot + top) / 2, -v, 0.034, 0.062, top - foot, tint, 8)
  k.cyl(u, foot + 0.6, -v, 0.075, 0.075, 1.2, tint, 8)
  k.ball(u, top + 0.05, -v, 0.075, 0.055, 0.075, tint)
}

/** A square ventilator which narrows to the top. Sides lie along the plan. */
export function taper(k: Kit, u: number, v: number, [low, high]: Vec2, below: Vec2, above: Vec2, paint: Coat) {
  const ring = ([a, b]: Vec2, y: number): Point[] => [
    [u - a, y, -(v - b)],
    [u + a, y, -(v - b)],
    [u + a, y, -(v + b)],
    [u - a, y, -(v + b)],
  ]
  const [p, q] = [ring(below, low), ring(above, high)]
  for (let i = 0; i < 4; i++) slope(k, [p[i], p[(i + 1) % 4], q[(i + 1) % 4], q[i]], paint)
}

/** The underside of a sloping plane. Points are in the local space, in any order round it. */
export function underside(k: Kit, points: Point[], tint: string) {
  const [a, b, c] = points
  const up = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) > 0
  const order = up ? points.slice().reverse() : points
  for (let i = 2; i < order.length; i++) k.tri(order[0], order[i - 1], order[i], tint)
}

/** Level board or slab in the plan. */
export function slab(k: Kit, [a, b]: Vec2, [c, d]: Vec2, top: number, deep: number, tint: string) {
  k.box((a + b) / 2, top - deep / 2, -(c + d) / 2, b - a, deep, d - c, tint)
}

/** Boarding: a painted panel with the shadow under every board. X runs from l to r. */
export function boarding(
  k: Kit,
  l: number,
  r: number,
  low: number,
  top: number,
  z: number,
  tint: string,
  pitch = 0.19
) {
  panel(k, l, r, low, top, z, flat(tint))
  const line = dim(tint, 0.76)
  for (let y = low + pitch; y < top - 0.03; y += pitch)
    k.box((l + r) / 2, y, z + 0.004, r - l, 0.014, 0.016, line)
}

/** A plain fixed or hung window: frame, panes and bars. Cheaper than a sash and right for casements. */
export function lights(
  k: Kit,
  x: number,
  low: number,
  top: number,
  w: number,
  [across, down]: Vec2,
  frame: string,
  { z = -0.06, bar = 0.035, edge = 0.06, glass = 'glass:#3a454e' } = {}
) {
  const h = top - low,
    y = (low + top) / 2
  sheet(k, x - w / 2, x + w / 2, low, top, z, glass)
  for (const s of both) {
    k.box(x + s * (w / 2 - edge / 2), y, z + 0.02, edge, h, 0.06, frame)
    k.box(x, y + s * (h / 2 - edge / 2), z + 0.02, w - 2 * edge, edge, 0.06, frame)
  }
  for (let i = 1; i < across; i++) k.box(x + (i / across - 0.5) * w, y, z + 0.014, bar, h - edge, 0.04, frame)
  for (let i = 1; i < down; i++) k.box(x, low + (h * i) / down, z + 0.012, w - edge, bar, 0.036, frame)
}
