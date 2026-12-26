import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { doorSteps } from './aucklandPlan'
import {
  coat,
  dim,
  on,
  panel,
  sheet,
  slope,
  wall,
  type Coat,
  type Light,
  type Look,
  type Point,
} from './defrevilleParts'
import { face } from './homeFinish'
import type { Plane } from './homePlan'
import { eavesOn, roofAt } from './mitchamsParts'
import { soldiers } from './modernParts'

// Yellow brick, orange gables and dark windows of Bailey Mews. Each front stands in its own frame:
// u along it, v into the house, and a roof which climbs at 45 degrees from `plane` over v = 0.
export const buff = coat('gault:#cbae7c'),
  orange = coat('brick:#b0583c'),
  slates = coat('slate:#5c5f63')
export const stone = '#d0c9b8',
  brown = '#33211d',
  pipe = '#2c2422',
  sill = '#4b382f',
  boards = '#5a4338'
export const look: Look = { brick: buff, red: orange, stone: sill, frame: brown }
const both = [-1, 1]
const glass = 'glass:#3a4753'

export type Levels = {
  /** Heads of the windows on the three floors. */
  heads: [number, number, number]
  /** Height of the main slope over v = 0. */
  plane: number
  /** Foot and top of the gables on the bays. */
  eaves: number
  peak: number
}
export type Pane = Pick<Light, 'x' | 'w' | 'low' | 'top'> & {
  lights?: number
  /** Without the course of upright bricks. */
  bare?: boolean
  /** Without the row of low lights. */
  plain?: boolean
}
/** Dark window with lights side by side over a row of low ones. */
export function pane(k: Kit, { x, w, low, top, lights = 1, plain }: Pane, z = -0.11, frame = brown) {
  const h = top - low,
    y = (low + top) / 2,
    t = 0.065
  sheet(k, x - w / 2, x + w / 2, low, top, z, glass)
  for (const s of both) {
    k.box(x + s * (w / 2 - t / 2), y, z + 0.035, t, h, 0.07, frame)
    k.box(x, y + s * (h / 2 - t / 2), z + 0.033, w - 2 * t, t, 0.066, frame)
  }
  for (let i = 1; i < lights; i++)
    k.box(x + (i / lights - 0.5) * w, y, z + 0.032, 0.08, h - 2 * t, 0.064, frame)
  if (!plain) k.box(x, low + h * 0.3, z + 0.036, w - 2 * t, 0.075, 0.072, frame)
}
/** Yellow brick with dark windows under orange heads. */
export function brickWall(
  k: Kit,
  a: Vec2,
  b: Vec2,
  tops: number | Vec2[],
  panes: Pane[],
  { base = -0.5, more }: { base?: number; more?: (w: number) => void } = {}
) {
  wall(k, a, b, tops, look, {
    base,
    lights: panes.map(({ x, w, low, top }): Light => ({ x, w, low, top, panes: 'open', head: 'none', deep: 0.12 })), // prettier-ignore
    more: (w) => {
      for (const p of panes) {
        pane(k, p)
        if (!p.bare) soldiers(k, p.x, p.top, p.w + 0.16, orange)
      }
      more?.(w)
    },
  })
}
/** Tops of a wall from a to b under the lowest of these planes. */
export function under(planes: Plane[], a: Vec2, b: Vec2): Vec2[] {
  const at = (t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  const height = (p: Plane, q: Vec2) => roofAt([p], q)
  const stops = [0, 1]
  planes.forEach((p, i) =>
    planes.slice(i + 1).forEach((q) => {
      const [s, t] = [height(p, a) - height(q, a), height(p, b) - height(q, b)]
      if (s * t < 0) stops.push(s / (s - t))
    })
  )
  const long = Math.hypot(b[0] - a[0], b[1] - a[1])
  return stops.sort((s, t) => s - t).map((t) => [t * long, roofAt(planes, at(t))])
}

/** Band, red corners and orange gable on the top of a bay. X runs across it from 0 to w. */
export function gableTop(
  k: Kit,
  w: number,
  { eaves, peak }: Pick<Levels, 'eaves' | 'peak'>,
  drop = 2.4,
  strip = 0.3
) {
  for (const s of [0, 1]) corner(k, s ? w - strip : 0, strip, eaves, drop)
  k.box(w / 2, eaves - 0.09, 0.03, w - 0.04, 0.2, 0.12, stone)
  for (const s of [0, 1]) k.box(s ? w - 0.16 : 0.16, eaves - 0.04, 0.05, 0.34, 0.36, 0.2, stone)
  const top: Vec2[] = [
    [0, eaves],
    [w, eaves],
    [w / 2, peak],
  ]
  face(
    k,
    top.map(([x, y]): Point => [x, y, 0.02]),
    orange,
    top
  )
  // Bricks left out in a diamond.
  const [x, y] = [w / 2, eaves + (peak - eaves) * 0.4]
  for (let i = -2; i <= 2; i++) {
    const n = 3 - Math.abs(i)
    for (let j = 0; j < n; j++) {
      const u = x + (j - (n - 1) / 2) * 0.15,
        v = y + i * 0.105
      sheet(k, u - 0.04, u + 0.04, v - 0.04, v + 0.04, 0.03, '#2a1a14')
    }
  }
  const run = Math.hypot(w / 2, peak - eaves),
    turn = Math.atan2(peak - eaves, w / 2)
  for (const s of both)
    k.box(x + (s * w) / 4, (eaves + peak) / 2 + 0.03, 0.05, run + 0.16, 0.07, 0.24, dim('#5c5f63', 0.8), 0, 0, -s * turn) // prettier-ignore
}
/** Orange corner of a bay on its stone corbel. */
function corner(k: Kit, x: number, w: number, eaves: number, drop: number) {
  const low = eaves - drop,
    mid = x + w / 2
  k.box(mid, (low + eaves) / 2, 0.012, w - 0.004, drop, 0.05, '#7d3a22')
  panel(k, x, x + w, low, eaves, 0.04, orange)
  k.box(mid, low - 0.09, 0.025, w + 0.02, 0.2, 0.1, stone)
}
/**
 * Small roof from a gable back to the main slope. `over` is how far it reaches out at each side.
 * `pitch` is the rise of the main slope.
 */
export function saddle(
  k: Kit,
  [u0, u1]: Vec2,
  front: number,
  { eaves, peak, plane }: Pick<Levels, 'eaves' | 'peak' | 'plane'>,
  {
    over = [0.14, 0.14],
    ahead = 0.12,
    pitch = 1,
    cover = slates as Coat,
    gutter = [true, true],
    tint = brown,
  } = {}
) {
  const mid = (u0 + u1) / 2,
    rise = (peak - eaves) / (mid - u0),
    v0 = front - ahead
  const back = (y: number) => Math.max(v0 + 0.02, (y - plane) / pitch)
  for (const s of [0, 1]) {
    const edge = s ? u1 + over[1] : u0 - over[0],
      y = eaves - over[s] * rise
    slope(
      k,
      [
        [edge, y + 0.05, -v0],
        [edge, y + 0.05, -back(y)],
        [mid, peak + 0.05, -back(peak)],
        [mid, peak + 0.05, -v0],
      ],
      cover
    )
    if (gutter[s]) k.box(edge, y - 0.01, -(v0 + back(y)) / 2, 0.1, 0.1, back(y) - v0, tint)
  }
  k.box(mid, peak + 0.06, -(v0 + back(peak)) / 2, 0.2, 0.06, back(peak) - v0, dim('#5c5f63', 0.75))
}

const floor = (L: Levels, i: number, high: number) => ({ low: L.heads[i] - high, top: L.heads[i] })
/** One half of a bay: a broad window under the gable and two narrow ones below it. */
export function half(k: Kit, a: number, w: number, front: number, L: Levels, base = -0.5, wide = 1.55) {
  brickWall(
    k,
    [a, front],
    [a + w, front],
    L.eaves,
    [
      { x: w / 2, w: wide, ...floor(L, 2, 1.1), lights: 2, bare: true, plain: true },
      { x: w / 2, w: 0.82, ...floor(L, 1, 1.18) },
      { x: w / 2, w: 0.82, ...floor(L, 0, 1.18) },
    ],
    { base, more: () => gableTop(k, w, L) }
  )
}
type Sides = { base?: number; panes?: [boolean, boolean] }
/** The two sides of a bay, from its front back to the walls beside it. */
export function flanks(
  k: Kit,
  [u0, u1]: Vec2,
  front: number,
  [left, right]: Vec2,
  L: Levels,
  { base = -0.5, panes = [true, true] }: Sides = {}
) {
  // prettier-ignore
  const small = (x: number): Pane[] => [1, 2].map((i) => ({ x, w: 0.6, ...floor(L, i, 1) }))
  const strip = 0.3
  if (right - front > 0.3)
    brickWall(k, [u1, front], [u1, right], L.eaves, panes[1] ? small(1.75) : [], {
      base,
      more: () => corner(k, 0, strip, L.eaves, 2.4),
    })
  if (left - front > 0.3)
    brickWall(k, [u0, left], [u0, front], L.eaves, panes[0] ? small(left - front - 1.75) : [], {
      base,
      more: (w) => corner(k, w - strip, strip, L.eaves, 2.4),
    })
}
/** Bay under two gables, with a downpipe in the joint between them. */
export function twinBay(k: Kit, [u0, u1]: Vec2, front: number, backs: Vec2, L: Levels, about: Sides = {}) {
  const { base = -0.5 } = about,
    gap = 0.24,
    w = (u1 - u0 - gap) / 2,
    mid = (u0 + u1) / 2
  half(k, u0, w, front, L, base)
  half(k, u1 - w, w, front, L, base)
  flanks(k, [u0, u1], front, backs, L, about)
  const shade = { ...buff, gain: buff.gain * 0.55 },
    into = front + 0.24
  on(k, [mid - gap / 2, front], [mid - gap / 2, into], (l) => panel(k, 0, l, base, L.eaves, 0, shade))
  on(k, [mid + gap / 2, into], [mid + gap / 2, front], (l) => panel(k, 0, l, base, L.eaves, 0, shade))
  on(k, [mid - gap / 2, into], [mid + gap / 2, into], (l) => panel(k, 0, l, base, L.eaves + 0.2, 0, shade))
  k.cyl(mid, (L.eaves + base) / 2, -(front + 0.09), 0.055, 0.055, L.eaves - base, pipe, 8)
  k.box(mid, L.eaves - 0.02, -(front + 0.05), gap + 0.04, 0.2, 0.2, pipe)
  saddle(k, [u0, u0 + w], front, L, { over: [0.14, gap / 2], gutter: [true, false] })
  saddle(k, [u1 - w, u1], front, L, { over: [gap / 2, 0.14], gutter: [false, true] })
}

/** Slated hood over glazed doors. */
export function hood(k: Kit, [u0, u1]: Vec2, v: number, low: number, out = 1.05, high = low + 0.6) {
  const f = -(v - out),
    b = -v,
    mid = (u0 + u1) / 2
  slope(k, [[u0, low, f], [u1, low, f], [u1, high, b], [u0, high, b]], slates) // prettier-ignore
  k.box(mid, low - 0.05, f + 0.02, u1 - u0 + 0.02, 0.13, 0.09, brown)
  k.box(mid, low - 0.03, (f + b) / 2, u1 - u0, 0.06, out, dim(boards, 0.8))
  k.tri([u0, low, f], [u0, high, b], [u0, low, b], boards)
  k.tri([u1, low, f], [u1, low, b], [u1, high, b], boards)
}
/** Glazed doors with pale curtains behind some of the leaves. */
export function doors(k: Kit, x: number, w: number, low: number, top: number, leaves = 3, drawn = [0, 2]) {
  const z = -0.1,
    each = w / leaves,
    y = (low + top) / 2
  sheet(k, x - w / 2, x + w / 2, low, top, z, glass)
  for (const i of drawn) if (i < leaves) sheet(k, x - w / 2 + i * each + 0.05, x - w / 2 + (i + 1) * each - 0.05, low + 0.08, top - 0.06, z + 0.006, '#c9c6bd') // prettier-ignore
  for (let i = 0; i <= leaves; i++) {
    const edge = i === 0 ? 0.035 : i === leaves ? -0.035 : 0
    k.box(x - w / 2 + i * each + edge, y, z + 0.04, 0.075, top - low, 0.08, brown)
  }
  for (const [h, t] of [[low + 0.05, 0.12], [top - 0.04, 0.08]]) k.box(x, h, z + 0.038, w, t, 0.076, brown) // prettier-ignore
}

type Recess = {
  /** Middles of the windows, one list for both upper floors. */
  at: number[]
  w?: number
  /** Glazed doors under the hood: middle and width. `false` leaves the ground floor plain. */
  open?: [x: number, w: number] | false
  base?: number
  /** Foot of the wall above a passage. */
  drop?: number
  /** Without a first-floor window above it. */
  top?: boolean
  lights?: number
}
/** Wall between two bays, under the main slope. The slates reach out to v = `edge`. */
export function between(
  k: Kit,
  [u0, u1]: Vec2,
  v: number,
  L: Levels,
  edge: number,
  { at, w = 1.35, open, base = -0.5, lights = 2, top }: Recess
) {
  // prettier-ignore
  const height = L.plane + v,
    head = Math.min(L.heads[2], height - 0.1)
  const panes = at.flatMap((x): Pane[] => [
    { x, w, low: head - 1.25, top: head, lights, bare: true },
    ...(top ? [] : [{ x, w, low: L.heads[1] - 1.25, top: L.heads[1], lights, bare: true }]),
  ])
  wall(k, [u0, v], [u1, v], height, look, {
    base,
    lights: [
      ...panes.map(({ x, w, low, top }): Light => ({ x, w, low, top, panes: 'open', head: 'none', deep: 0.12 })), // prettier-ignore
      ...(open ? [{ x: open[0], w: open[1], low: 0.02, top: L.heads[0] + 0.12, panes: 'open', head: 'none', deep: 0.12 } as Light] : []), // prettier-ignore
    ],
    more: () => {
      for (const p of panes) pane(k, p)
      if (open) doors(k, open[0], open[1], 0.02, L.heads[0] + 0.12, Math.round(open[1] / 0.85))
    },
  })
  eavesOn(k, [u0, v], [u1, v], L.plane + edge + 0.05, v - edge, pipe, '#6d5a4c')
}

/**
 * A flat side with windows in rows. Gablets stand on its eaves over the stairs, given by their
 * middles, and `skip` leaves out a passage: from, to and its height.
 */
export function plainSide(
  k: Kit,
  [u0, u1]: Vec2,
  L: Levels,
  gablets: number[],
  { base = -0.9, skip, top = L.plane, door = true, step = 3.2 }: { base?: number; skip?: [number, number, number]; top?: number; door?: boolean; step?: number } = {} // prettier-ignore
) {
  const w = 3,
    front = -doorSteps.projection
  const rows = L.heads.filter((h) => h < top - 0.02)
  const plain = (a: number, b: number, foot = base) => {
    const n = Math.max(foot > 0 ? 0 : 1, Math.floor((b - a) / step))
    const panes = Array.from({ length: n }, (_, i) => ((i + 0.5) * (b - a)) / n).flatMap(
      (x, i) =>
      rows.filter((h) => h - 1.2 > foot).map((h): Pane => ({ x, w: i % 2 ? 0.8 : 1.35, low: h - 1.2, top: h, lights: i % 2 ? 1 : 2, bare: h > top - 0.4 })) // prettier-ignore
    )
    brickWall(k, [a, 0], [b, 0], top, b - a > 1.7 ? panes : [], { base: foot })
    eavesOn(k, [a, 0], [b, 0], top - 0.27, 0.32, pipe, '#6d5a4c')
  }
  const cuts: [number, number, boolean][] = gablets.map((c) => [c - w / 2, c + w / 2, true])
  if (skip) cuts.push([skip[0], skip[1], false])
  let from = u0
  for (const [a, b, gable] of cuts.sort((p, q) => p[0] - q[0])) {
    if (a - from > 0.05) plain(from, a)
    from = b
    if (!gable) {
      plain(a, b, skip![2])
      continue
    }
    // Stairs behind tall windows half a floor up, over the door of the flats.
    const [x, stairs] = [w / 2, [(L.heads[0] + L.heads[1]) / 2 + 0.55, (L.heads[1] + L.heads[2]) / 2 + 0.55]]
    const low = door ? 0.02 : L.heads[0] - 1.2
    brickWall(
      k,
      [a, front],
      [b, front],
      L.eaves,
      stairs.map((h) => ({ x, w: 1.1, low: h - 1.45, top: h, lights: 2 })),
      { base, more: () => gableTop(k, w, L) }
    )
    on(k, [a, front], [b, front], () => {
      if (!door) return pane(k, { x, w: 0.9, low, top: L.heads[0], lights: 1 }, 0.01)
      sheet(k, x - 0.62, x + 0.62, low, 2.12, 0.02, glass)
      for (const s of [-0.6, 0, 0.6]) k.box(x + s, low + 1.05, 0.04, 0.08, 2.1, 0.08, brown)
      k.box(x, 2.12, 0.04, 1.28, 0.1, 0.08, brown)
      k.box(x, 0.12, 0.04, 1.2, 0.2, 0.06, brown)
      // The ground at the west end falls 0.61 m below the threshold.
      for (const { from, to, drop } of doorSteps.treads)
        k.box(x, -0.36 - drop, (from + to) / 2, doorSteps.width, 0.72, to - from, stone)
    })
    if (door) hood(k, [a + 0.6, b - 0.6], front, 2.35, 0.8, 2.62)
    for (const [p, q] of [[[b, front], [b, 0]], [[a, 0], [a, front]]] as [Vec2, Vec2][]) // prettier-ignore
      on(k, p, q, (l) => panel(k, 0, l, base, L.eaves, 0, buff))
    saddle(k, [a, b], front, L)
  }
  if (u1 - from > 0.05) plain(from, u1)
}
/** Red edge under the slates down both slopes of a gable. X runs along the wall. */
export function verge(k: Kit, tops: Vec2[], z = 0.03, tint = '#a8492b', h = 0.12) {
  for (let i = 1; i < tops.length; i++) {
    const [a, b] = [tops[i - 1], tops[i]]
    const l = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (l > 0.05) k.box((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.02, z, l, h, 0.1, tint, 0, 0, Math.atan2(b[1] - a[1], b[0] - a[0])) // prettier-ignore
  }
}
/** Dark tiles and small vents along a level ridge. */
export function ridge(k: Kit, a: number, b: number, v: number, y: number) {
  k.box((a + b) / 2, y + 0.06, -v, b - a, 0.09, 0.26, '#50545a')
  const n = Math.floor((b - a) / 1.7)
  for (let i = 0; i < n; i++) k.box(a + ((i + 0.5) * (b - a)) / n, y + 0.14, -v, 0.22, 0.12, 0.16, '#474b50')
}
