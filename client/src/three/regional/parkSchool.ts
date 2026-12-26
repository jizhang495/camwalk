import type { Feature, Vec2 } from '../../geo'
import { rng } from '../../art/pixel'
import { sheet as shaded } from '../blocks/botolphMasonry'
import type { Pitch } from '../blocks/roofPitches'
import { foundationLevel, roofProfiles } from '../foundations'
import { rigid, type Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { wallFaces } from './laneMasonry'
import {
  barrier,
  barrierLine,
  cabinet,
  cabinetFrame,
  eastGate,
  eastWall,
  eastWalls,
  playGate,
  playPaving,
  playWall,
  playWalls,
  shed,
  yardGate,
  yardWall,
  yardWalls,
} from './parkSchoolPlan'
import { along, pave, sheet, type P3 } from './placeParts'
import { onFace } from './richmondParts'
import { arch, cut, downpipe, rake, reveal, ring, smallSash, stack, type Hole } from './tenisonMasonry'
import { rooflight } from './tenisonTerraces'

// The painters of Park Street Primary School. Sources and dates are in parkSchoolPlan.ts.
// Heights are metres above the floor. Every wall is drawn from its left end as seen from outside.
// The gables have been cleaned. The long wall on New Park Street is still black with soot.
export const brick = 'stock:#cfd2d8',
  dark = 'stock:#b2b3b6',
  sooty = 'stock:#8f8a7c'
const pale = 'stock:#e0dcd0',
  red = 'brick:#b6907c',
  stone = 'stone:#fff5ea',
  slates = 'slate:#bcbfc5',
  yardBrick = 'stock:#d3d0d2',
  white = '#efece2',
  black = 'enamel:#24272a',
  lead = 'metal:#aab1b8',
  blue = 'paintedStock:#6cc5de',
  galvanised = 'metal:#9aa0a2'
const both = [-1, 1] as const

/** Eaves and ridges of the ranges. The west range is the lowest, the rear of the middle one the flattest. */
export const heights = {
  west: { eaves: 2.95, ridge: 5.45 },
  main: { eaves: 3.2, ridge: 5.95, rear: 3.6 },
  east: { eaves: 2.9, ridge: 5.45 },
}
/** The slates reach this far over the walls and the gables. */
const over = 0.16,
  verge = 0.1

type Line = [Vec2, Vec2]
/** One plane of a roof: the line of the wall from left to right as seen from outside, and how it rises. */
type Slope = { at: Vec2; u: Vec2; n: Vec2; eaves: number; pitch: number }
const unit = (a: Vec2, b: Vec2): Vec2 => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
}
function slope([a, b]: Line, eaves: number, ridge: number, half: number): Slope {
  const u = unit(a, b)
  return { at: a, u, n: [u[1], -u[0]], eaves, pitch: (ridge - eaves) / half }
}
/** A place on a slope, by the distance along its wall and in from it. */
const on = ({ at, u, n, eaves, pitch }: Slope, along: number, into: number): P3 => [
  at[0] + u[0] * along + n[0] * into,
  eaves + pitch * into,
  at[1] + u[1] * along + n[1] * into,
]
const offset = (s: Slope, [x, z]: Vec2): Vec2 => [
  (x - s.at[0]) * s.u[0] + (z - s.at[1]) * s.u[1],
  (x - s.at[0]) * s.n[0] + (z - s.at[1]) * s.n[1],
]
/** Where two slopes reach the same height. */
function meet(p: Slope, q: Slope, y: number, z = y): P3 {
  const [c, d] = [
    [p, y],
    [q, z],
  ].map(([s, h]) => {
    const { at, n, eaves, pitch } = s as Slope
    return n[0] * at[0] + n[1] * at[1] + ((h as number) - eaves) / pitch
  })
  const det = p.n[0] * q.n[1] - p.n[1] * q.n[0]
  return [(c * q.n[1] - d * p.n[1]) / det, y, (p.n[0] * d - q.n[0] * c) / det]
}

/** All slopes of the school. The outline starts at the corner of the two streets. */
export function schoolRoof(p: Vec2[]) {
  const { west, main, east } = heights
  const deep = Math.abs(offset(slope([p[8], p[9]], 0, 1, 1), p[2])[1])
  const north = slope([p[8], p[9]], main.eaves, main.ridge, deep / 2),
    south = slope([p[2], p[3]], main.eaves, main.ridge, deep / 2)
  // The ridge of the middle range runs back from the second gable.
  const half = 3.45
  const left = slope([p[3], p[4]], main.eaves, main.ridge, half)
  const wide = Math.abs(offset(left, p[7])[1])
  const rear = slope([p[7], p[8]], main.rear, main.ridge, wide - half)
  const steep: Slope = {
    at: [left.at[0] + 2 * half * left.n[0], left.at[1] + 2 * half * left.n[1]],
    u: [-left.u[0], -left.u[1]],
    n: [-left.n[0], -left.n[1]],
    eaves: main.eaves,
    pitch: left.pitch,
  }
  const street = slope([p[9], p[0]], west.eaves, west.ridge, 3.55),
    yard = slope([p[1], p[2]], west.eaves, west.ridge, 3.55)
  const front = slope([p[4], p[5]], east.eaves, east.ridge, 4.25),
    back = slope([p[6], p[7]], east.eaves, east.ridge, 4.25)
  return { north, south, left, rear, steep, street, yard, front, back, half }
}

function roofs(k: Kit, site: Feature, p: Vec2[]) {
  const r = schoolRoof(p),
    { west, main, east } = heights
  const pitches: Pitch[] = []
  const face = (...ring: P3[]) => {
    sheet(k, ring, slates)
    for (let i = 2; i < ring.length; i++) pitches.push([ring[0], ring[i - 1], ring[i]])
  }
  const place = (s: Slope, q: Vec2) => offset(s, q)[0]
  // The two ridges meet over the inner corner, where the hip starts.
  const top = meet(r.south, r.left, main.ridge)
  const at = (s: Slope, q: P3) => offset(s, [q[0], q[2]])[0]

  // North range, from its gable on New Park Street to the hip.
  const n = Math.hypot(p[9][0] - p[8][0], p[9][1] - p[8][1]) + verge,
    rise = (main.ridge - main.eaves) / r.north.pitch
  const low = main.rear - over * r.rear.pitch,
    hip = meet(r.north, r.rear, low)
  face(on(r.north, -over, -over), on(r.north, n, -over), on(r.north, n, rise), top, hip)
  const s0 = place(r.south, p[9]) - verge
  const valley = meet(r.south, r.left, main.eaves - 0.1)
  face(on(r.south, s0, -over), on(r.south, at(r.south, valley), -over), valley, top, on(r.south, s0, rise))

  // Middle range. Its front bay is steep on both sides, the rear one falls more gently to the east.
  const gable = place(r.left, p[4]),
    skew = r.left.u[0] * r.front.u[0] + r.left.u[1] * r.front.u[1],
    lean = skew / Math.sqrt(1 - skew * skew)
  const edge = (into: number) => gable + into * lean + verge
  face(
    valley,
    on(r.left, at(r.left, valley), -over),
    on(r.left, edge(-over), -over),
    on(r.left, edge(r.half), r.half),
    top
  )
  const end = (into: number) => place(r.steep, p[4]) - (2 * r.half - into) * lean - verge
  face(
    on(r.steep, end(-over), -over),
    on(r.steep, end(-over) + 6, -over),
    on(r.steep, end(-over) + 6, r.half),
    on(r.steep, end(r.half), r.half)
  )
  // Ridge of the east range, on which the gentle slope ends.
  const ridgeAt = 4.25,
    joint = (into: number) => {
      const q = on(r.rear, 0, into),
        a = offset(r.front, [q[0], q[2]]),
        b = offset(r.front, [q[0] + r.rear.u[0], q[2] + r.rear.u[1]])
      return (ridgeAt - a[1]) / (b[1] - a[1])
    }
  const wide = (main.ridge - main.rear) / r.rear.pitch
  face(on(r.rear, joint(-over), -over), hip, top, on(r.rear, joint(wide), wide))
  // Small cheek between the two pitches, above the ridge of the east range.
  const cheek = on(r.rear, joint(wide - 1.2), wide - 1.2)
  const [, inside] = offset(r.steep, [cheek[0], cheek[2]])
  k.tri(
    on(r.rear, joint(wide), wide),
    cheek,
    [cheek[0], heights.main.eaves + inside * r.steep.pitch, cheek[2]],
    lead
  )

  // West range. It runs in under the slates of the north one.
  const w = Math.hypot(p[0][0] - p[9][0], p[0][1] - p[9][1]),
    into = 3.55
  const under = (s: Slope, d: number, deeper: number) => {
    const q = on(r.south, 0, deeper),
      a = on(s, 0, d)
    // Distance along the wall at which the line reaches that depth of the south slope.
    const [, v] = offset(r.south, [a[0], a[2]]),
      [, g] = offset(r.south, [a[0] + s.u[0], a[2] + s.u[1]])
    return q && (deeper - v) / (g - v)
  }
  face(
    on(r.street, under(r.street, -over, 0.3), -over),
    on(r.street, w + verge, -over),
    on(r.street, w + verge, into),
    on(r.street, under(r.street, into, 3), into)
  )
  face(
    on(r.yard, -verge, -over),
    on(r.yard, under(r.yard, -over, 0.3), -over),
    on(r.yard, under(r.yard, into, 3), into),
    on(r.yard, -verge, into)
  )
  // East range, in under the slates of the middle one.
  const e = Math.hypot(p[5][0] - p[4][0], p[5][1] - p[4][1])
  const ridgeTo = (s: Slope, d: number, deep: number) => {
    const a = on(s, 0, d),
      [, v] = offset(r.left, [a[0], a[2]]),
      [, g] = offset(r.left, [a[0] + s.u[0], a[2] + s.u[1]])
    return (deep - v) / (g - v)
  }
  face(
    on(r.front, 7.1, -over),
    on(r.front, e + verge, -over),
    on(r.front, e + verge, ridgeAt),
    on(r.front, ridgeTo(r.front, ridgeAt, r.half + 0.3), ridgeAt)
  )
  const b = Math.hypot(p[7][0] - p[6][0], p[7][1] - p[6][1])
  face(
    on(r.back, -verge, -over),
    on(r.back, b + 0.6, -over),
    on(r.back, ridgeTo(r.back, ridgeAt, r.half + 0.3), ridgeAt),
    on(r.back, -verge, ridgeAt)
  )

  // Lead in the valleys and dark tiles along the ridges.
  const rod = (a: P3, q: P3, tint: string, size: number) =>
    k.rod(a[0], a[1] + 0.015, a[2], q[0], q[1] + 0.015, q[2], size, tint, 5)
  for (const [f, g, from, to] of [
    [r.street, r.south, main.eaves, west.ridge],
    [r.yard, r.south, main.eaves, west.ridge],
    [r.south, r.left, main.eaves, main.ridge],
    [r.front, r.steep, main.eaves, east.ridge],
    [r.back, r.rear, main.rear, east.ridge],
  ] as const)
    rod(meet(f, g, from), meet(f, g, to), lead, 0.05)
  rod(hip, top, '#6f7076', 0.07)
  const crest = '#75767b'
  for (const [a, q] of [
    [on(r.north, n, rise), top],
    [top, on(r.left, edge(r.half), r.half)],
    [on(r.street, w + verge, into), on(r.street, under(r.street, into, 2.8), into)],
    [on(r.front, e + verge, ridgeAt), on(r.front, ridgeTo(r.front, ridgeAt, r.half + 0.5), ridgeAt)],
  ])
    rod(a, q, crest, 0.085)

  // Rooflights, by the distance along the wall and in from it.
  const pane = (s: Slope, t: number, d: number, wide: number, high: number) => {
    const [x, y, z] = on(s, t, d)
    k.at(x, 0, z, yawOf(s.at, [s.at[0] + s.u[0], s.at[1] + s.u[1]]), () =>
      rooflight(k, 0, y + 0.03, 0, Math.atan(s.pitch), wide, high)
    )
  }
  pane(r.street, 9.8, 2.2, 1.1, 0.95)
  pane(r.street, 13.4, 2.2, 1.1, 0.95)
  pane(r.yard, 8, 1.6, 0.95, 1.1)
  pane(r.left, 6.3, 1.5, 1.7, 1.25)
  pane(r.left, 9.4, 2.3, 0.75, 0.6)
  pane(r.rear, 2.6, 2.2, 1.2, 1)
  pane(r.rear, 7, 2.4, 1.2, 1)
  pane(r.north, 24.6, 2, 1.25, 1)
  pane(r.north, 20.4, 2, 1.25, 1)
  pane(r.north, 12, 2, 1.25, 1)
  for (const [t, d] of [
    [7.9, 2.95],
    [10.6, 2.95],
  ]) {
    const [x, y, z] = on(r.left, t, d)
    k.cyl(x, y + 0.13, z, 0.06, 0.06, 0.34, lead, 8)
    k.cyl(x, y + 0.31, z, 0.1, 0.1, 0.07, lead, 8)
  }
  // One stack of buff and red brick on the middle ridge.
  const [cx, , cz] = on(r.left, 2.9, r.half)
  k.at(cx, 0, cz, yawOf(p[3], p[4]), () =>
    stack(k, 0, 0, main.ridge - 0.5, main.ridge + 0.95, 1, 0.5, pale, 4, '#c79a66', red)
  )
  if (k.scope === 'district') {
    const level = foundationLevel(site)
    // The ranges run into each other, so the highest plane counts.
    roofProfiles.set(site, (x, z) => {
      let high: number | undefined
      for (const [a, v, c] of pitches) {
        const [u0, u1, v0, v1] = [v[0] - a[0], v[2] - a[2], c[0] - a[0], c[2] - a[2]],
          det = u0 * v1 - u1 * v0
        const f = ((x - a[0]) * v1 - (z - a[2]) * v0) / det,
          g = ((z - a[2]) * u0 - (x - a[0]) * u1) / det
        if (f >= -1e-6 && g >= -1e-6 && f + g <= 1.000001)
          high = Math.max(high ?? -Infinity, level + a[1] + f * (v[1] - a[1]) + g * (c[1] - a[1]))
      }
      return high
    })
  }
}

/** Burnt headers and mended places in the brick, clear of the openings. */
function speckle(
  k: Kit,
  seed: number,
  w: number,
  low: number,
  top: (x: number) => number,
  holes: Hole[],
  n: number
) {
  const random = rng(seed * 97 + 5)
  for (let i = 0; i < n; i++) {
    const wide = i % 3 ? 0.108 : 0.222,
      x = 0.15 + random(w - 0.3),
      y = low + Math.floor(random((top(x) - low - 0.12) / 0.075)) * 0.075
    if (holes.some((o) => Math.abs(x - o.x) < (o.w + wide) / 2 + 0.72 && y > o.sill - 0.25 && y < o.head + 0.5))
      continue
    shaded(
      k,
      [x - wide / 2, y, 0.004],
      [x + wide / 2, y, 0.004],
      [x + wide / 2, y + 0.066, 0.004],
      [x - wide / 2, y + 0.066, 0.004],
      i % 4 ? sooty : 'stock:#fff0c4'
    )
  }
}

/** Bricks on end below the slates of a gable, a thin dark board over them, and the corbels at its feet. */
function gableEdge(k: Kit, [x, y]: Vec2, [u, v]: Vec2, foot = true) {
  const l = Math.hypot(u - x, v - y),
    a = Math.atan2(v - y, u - x),
    n = Math.round(l / 0.17)
  rake(k, [x, y], [u, v], 0.05, 0.05, 0.13, '#3f3d3b', -0.01, 0.06)
  rake(k, [x, y], [u, v], 0.03, 0.07, 0.07, pale, -0.075)
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n,
      s = u > x ? 1 : -1
    k.box(
      x + (u - x) * t + Math.sin(a) * 0.155 * s,
      y + (v - y) * t - Math.cos(a) * 0.155 * s,
      0.024,
      0.085,
      0.09,
      0.055,
      i % 2 ? '#a39a80' : '#b8ad8c',
      0,
      0,
      a
    )
  }
  if (!foot) return
  const low = y < v ? [x, y] : [u, v],
    side = y < v === u > x ? 1 : -1
  for (const [i, wide] of [0.34, 0.26, 0.17].entries())
    k.box(
      low[0] + (side * wide) / 2,
      low[1] - 0.12 - i * 0.075,
      0.035 - i * 0.01,
      wide,
      0.07,
      0.09 - i * 0.02,
      pale
    )
}

const deep = 0.11
/** White sash with small panes in a cut opening, over a stone sill. */
function sash(k: Kit, o: Hole, { cols = 2, rows = 2, lintel = 0, sill = true } = {}) {
  reveal(k, ring(o), 0, -deep - 0.02, brick, stone)
  smallSash(k, o, -deep, cols, rows, white)
  k.box(o.x, o.sill + 0.03, -0.04, o.w, 0.06, 0.1, white)
  if (sill) k.box(o.x, o.sill - 0.06, 0.03, o.w + 0.2, 0.12, 0.18, stone)
  if (lintel) k.box(o.x, o.head + lintel / 2, 0.004, o.w + 0.36, lintel, 0.05, stone)
  if (o.rise) {
    arch(k, o, 0.24, red)
    // The corners beside the curved head.
    k.box(o.x, o.head - o.rise / 2, -deep + 0.015, o.w, o.rise, 0.02, white)
  }
  return o
}

/** A tall round-headed light between two square ones, with red brick piers and a red arch. */
function venetian(k: Kit, x: number, sill: number, head: number): Hole[] {
  const light = 0.62,
    middle = 0.66,
    pier = 0.55,
    r = middle / 2,
    spring = head + 0.27
  const sides = both.map((s): Hole => ({ x: x + s * (r + pier + light / 2), w: light, sill, head }))
  const centre: Hole = { x, w: middle, sill, head: spring + r, rise: r }
  for (const o of sides) {
    reveal(k, ring(o), 0, -deep - 0.02, red, stone)
    smallSash(k, o, -deep, 2, 2, white, 0.03)
  }
  reveal(k, ring(centre), 0, -deep - 0.02, red, stone)
  smallSash(k, { ...centre, head: spring - 0.02, rise: 0 }, -deep, 2, 3, white, 0.03)
  // Half-round light over the sashes.
  const n = 10,
    at = (i: number, d: number, z: number): P3 => {
      const t = (i * Math.PI) / n
      return [x + d * Math.cos(t), spring + d * Math.sin(t), z]
    }
  for (let i = 0; i < n; i++) {
    k.tri([x, spring, -deep + 0.004], at(i, r, -deep + 0.004), at(i + 1, r, -deep + 0.004), 'glass:#354153')
    for (const [a, b] of [[r - 0.055, r + 0.01]]) {
      k.tri(at(i, a, -deep + 0.05), at(i, b, -deep + 0.05), at(i + 1, b, -deep + 0.05), white)
      k.tri(at(i, a, -deep + 0.05), at(i + 1, b, -deep + 0.05), at(i + 1, a, -deep + 0.05), white)
    }
  }
  k.box(x, spring - 0.01, -deep + 0.03, middle, 0.05, 0.07, white)
  k.box(x, spring + r / 2, -deep + 0.03, 0.03, r, 0.04, white)
  for (const s of both) {
    const l = pier - 0.05
    k.box(x + s * (r + 0.025 + l / 2), (sill + head) / 2, 0, l, head - sill, 0.03, red)
    // The lintel runs from the outer side of the square light to the arch.
    const from = r + 0.012,
      to = r + pier + light + 0.24
    k.box(x + (s * (from + to)) / 2, head + 0.145, 0.004, to - from, 0.29, 0.055, stone)
  }
  arch(k, centre, 0.34, red, 0.036)
  k.box(x, sill - 0.07, 0.035, middle + 2 * (pier + light) + 0.3, 0.14, 0.2, stone)
  return [...sides, centre]
}
const cutOut = (k: Kit, line: Vec2[], holes: Hole[], tint = brick) =>
  cut(
    k,
    line,
    holes.map((o) => ring(o)),
    tint
  )

const gutter = (k: Kit, l: number, r: number, y: number) => {
  k.box((l + r) / 2, y - 0.1, 0.05, r - l, 0.12, 0.1, '#35332f')
  k.box((l + r) / 2, y - 0.045, over + 0.03, r - l, 0.09, 0.11, black)
}
const plate = (k: Kit, x: number, y: number, w: number, h: number, text: string, worn = false) => {
  k.box(x, y, 0.012, w, h, 0.02, '#e9e6da')
  k.sign(x, y, 0.024, w - 0.02, h - 0.02, text, '#eceade', worn ? '#b9bab4' : '#22252a', 0, {
    border: !worn,
    height: 0.62,
    weight: 700,
    pixelsPerMetre: 420,
  })
}

/** Blue board of the school with its swan. The small line on it cannot be read in the photographs. */
function schoolBoard(k: Kit, x: number, y: number) {
  const navy = '#20466e',
    pale = '#e8ecee'
  k.box(x, y, 0.03, 0.86, 0.98, 0.04, navy)
  const s = (v: number, u: number, a: number, b: number) => k.ball(x + v, y + u, 0.052, a, b, 0.006, pale)
  s(0.03, 0.27, 0.15, 0.06)
  s(0.12, 0.31, 0.08, 0.055)
  k.box(x - 0.13, y + 0.33, 0.053, 0.032, 0.15, 0.006, pale, 0, 0, 0.15)
  s(-0.115, 0.41, 0.045, 0.028)
  const style = { border: false, weight: 700, height: 0.74, font: 'Georgia,serif', pixelsPerMetre: 700 }
  k.sign(x, y + 0.09, 0.054, 0.8, 0.14, 'PARK STREET', 'transparent', pale, 0, style)
  k.sign(x, y - 0.2, 0.054, 0.8, 0.13, 'PRIMARY SCHOOL', 'transparent', pale, 0, style)
  k.box(x, y - 0.33, 0.053, 0.62, 0.012, 0.004, pale)
}

function elevations(k: Kit, site: Feature, p: Vec2[]) {
  const level = foundationLevel(site),
    { west, main, east } = heights
  const wall = (i: number, paint: (w: number, base: number, grade: (x: number) => number) => void) =>
    onFace(k, site, level, p[i], p[(i + 1) % p.length], paint)
  const straight = (w: number, base: number, top: number): Vec2[] => [
    [0, base],
    [w, base],
    [w, top],
    [0, top],
  ]

  // The gable on the corner.
  wall(0, (w, base) => {
    const c = w / 2,
      top = west.ridge - 0.03
    const holes = venetian(k, c, 1.27, 3.08)
    cutOut(
      k,
      [
        [0, base],
        [w, base],
        [w, west.eaves],
        [c, top],
        [0, west.eaves],
      ],
      holes
    )
    speckle(k, 1, w, 0.3, (x) => west.eaves + (x < c ? x : w - x) * 0.6, holes, 90)
    gableEdge(k, [0, west.eaves + 0.05], [c, west.ridge + 0.05])
    gableEdge(k, [c, west.ridge + 0.05], [w, west.eaves + 0.05])
    // Iron ties, an alarm box and the worn name of the street.
    for (const s of both) k.box(c + s * 1.3, 3.72, 0.03, 0.05, 0.36, 0.04, black, 0, 0, s * 0.25)
    k.box(c + 2.2, 2.95, 0.06, 0.2, 0.3, 0.1, '#e8e6df')
    plate(k, 0.72, 2.2, 0.86, 0.2, 'LOWER PARK', true)
    plate(k, 0.72, 2, 0.86, 0.2, 'STREET', true)
  })
  // The long wall on New Park Street, with the gable of the north range at its far end.
  wall(9, (w, base, grade) => {
    const wide = Math.abs(offset(slope([p[8], p[9]], 0, 1, 1), p[2])[1]),
      c = wide / 2
    const holes = [-1.12, 0, 1.12].map((d) => sash(k, { x: c + 0.1 + d, w: 0.74, sill: 1.1, head: 2.95 }))
    k.box(c + 0.1, 3.12, 0.006, 3.5, 0.34, 0.055, stone)
    cutOut(
      k,
      [
        [0, base],
        [w, base],
        [w, west.eaves],
        [wide, west.eaves],
        [wide, main.eaves],
        [c, main.ridge - 0.03],
        [0, main.eaves],
      ],
      holes,
      dark
    )
    speckle(k, 2, w, 0.25, (x) => (x < wide ? main.eaves : west.eaves), holes, 200)
    rake(k, [-0.06, main.eaves], [c, main.ridge + 0.04], 0.05, 0.06, 0.12, '#3f3d3b')
    rake(k, [c, main.ridge + 0.04], [wide + 0.12, main.eaves - 0.05], 0.05, 0.06, 0.12, '#3f3d3b')
    gutter(k, wide + 0.02, w, west.eaves)
    downpipe(k, w - 0.55, west.eaves - 0.1, grade(w - 0.55) + 0.02)
    downpipe(k, 0.14, main.eaves - 0.15, grade(0.14) + 0.02)
    plate(k, w - 1.75, 2.52, 1.42, 0.19, 'NEW PARK STREET')
    // Green notice board with a paper in it. Its lettering is not legible enough to copy.
    k.box(w - 1.6, 1.42, 0.03, 0.66, 0.54, 0.06, '#2f5a4a')
    k.box(w - 1.6, 1.38, 0.062, 0.52, 0.36, 0.01, '#d9d3c2')
    k.box(w - 1.6, 1.4, 0.068, 0.3, 0.22, 0.006, '#c98f7c')
    k.box(w - 2.25, 1.55, 0.03, 0.2, 0.14, 0.06, black)
  })
  // Towards the yard: sky blue up to the window, then brick.
  wall(1, (w, base, grade) => {
    const end = 6.9,
      part = (l: number, r: number): Vec2[] => [
        [l, base],
        [r, base],
        [r, west.eaves],
        [l, west.eaves],
      ]
    cutOut(k, part(0, 0.3), [])
    const o = sash(k, { x: 5.7, w: 1.35, sill: 1.35, head: 2.72 }, { cols: 3 })
    const door = { x: 3, w: 0.95, sill: grade(3) + 0.05, head: 2.1 }
    cutOut(k, part(0.3, end), [o], blue)
    k.box(door.x, (door.sill + door.head) / 2, 0.02, door.w, door.head - door.sill, 0.05, '#2b4a63')
    k.box(door.x, door.head - 0.45, 0.05, 0.6, 0.6, 0.02, 'glass:#414c5a')
    const q = sash(k, { x: 9.2, w: 0.9, sill: 1.3, head: 2.6 }, { lintel: 0.2 })
    cutOut(k, part(end, w), [q])
    gutter(k, 0, w, west.eaves)
    downpipe(k, end + 0.15, west.eaves - 0.1, grade(end) + 0.02, '#c9c2ae')
  })
  wall(2, (w, base) => {
    const holes = [2.2, 5.2].map((x) => sash(k, { x, w: 1.1, sill: 1.2, head: 2.75 }, { lintel: 0.22 }))
    k.box(8.2, 1.08, 0.02, 1, 2.1, 0.05, '#2b4a63')
    cutOut(k, straight(w, base, main.eaves), holes)
    gutter(k, 0, w - 0.2, main.eaves)
  })
  wall(3, (w, base) => {
    cutOut(k, straight(w, base, main.eaves), [])
    leanTo(k, w)
    gutter(k, w - 1.35, w - 0.1, main.eaves)
  })
  // The second gable with the board of the school, and the long side of the east range.
  wall(4, (w, base, grade) => {
    const c = 3.65,
      end = 7.42,
      foot = main.ridge - ((end - c) * (main.ridge - main.eaves)) / c
    const holes = venetian(k, c, 1.62, 3.36)
    for (const x of [10.9, 13.05]) holes.push(sash(k, { x, w: 0.8, sill: 0.95, head: 2.42, rise: 0.1 }))
    holes.push(sash(k, { x: 8.45, w: 0.44, sill: 1.35, head: 1.95 }, { cols: 1, rows: 1, lintel: 0.18 }))
    cutOut(
      k,
      [
        [0, base],
        [w, base],
        [w, east.eaves],
        [end, east.eaves],
        [end, foot],
        [c, main.ridge - 0.03],
        [0, main.eaves],
      ],
      holes
    )
    speckle(k, 3, w, 0.3, (x) => (x < end ? main.eaves : east.eaves), holes, 150)
    gableEdge(k, [0, main.eaves + 0.05], [c, main.ridge + 0.05])
    gableEdge(k, [c, main.ridge + 0.05], [end, foot + 0.05])
    gutter(k, end + 0.05, w, east.eaves)
    downpipe(k, end + 0.12, east.eaves - 0.1, grade(end) + 0.02)
    downpipe(k, 0.16, main.eaves - 0.2, 1.9, '#d6d2c4')
    schoolBoard(k, 0.98, 2.62)
    k.box(c + 2.3, 3.15, 0.06, 0.2, 0.3, 0.1, '#e8e6df')
  })
  // The plain gable at the east end.
  wall(5, (w, base, grade) => {
    const c = w / 2
    cutOut(
      k,
      [
        [0, base],
        [w, base],
        [w, east.eaves],
        [c, east.ridge - 0.03],
        [0, east.eaves],
      ],
      []
    )
    speckle(k, 4, w, 0.3, (x) => east.eaves + (x < c ? x : w - x) * 0.55, [], 90)
    gableEdge(k, [0, east.eaves + 0.05], [c, east.ridge + 0.05])
    gableEdge(k, [c, east.ridge + 0.05], [w, east.eaves + 0.05])
    k.box(c, east.eaves + 0.03, 0.012, w - 0.5, 0.07, 0.05, pale)
    k.box(c + 0.35, 3.72, 0.02, 0.36, 0.5, 0.05, '#c4c0a6')
    for (let i = 0; i < 6; i++) k.box(c + 0.35, 3.54 + i * 0.075, 0.05, 0.3, 0.02, 0.02, '#8d8a76')
    k.cyl(c + 0.1, 5.35, 0.09, 0.022, 0.022, 2.6, galvanised, 6)
    for (const [y, l] of [
      [6.1, 0.6],
      [6.35, 0.75],
      [6.6, 0.5],
    ])
      k.box(c + 0.1, y, 0.09, l, 0.015, 0.015, galvanised)
    downpipe(k, 0.2, east.eaves - 0.25, grade(0.2) + 0.02)
    downpipe(k, w - 0.5, 3.4, grade(w - 0.5) + 0.02)
  })
  // Backs. Nobody has photographed them, so the windows are estimates.
  wall(6, (w, base) => {
    const holes = [2, 5.4].map((x) => sash(k, { x, w: 1.1, sill: 1.1, head: 2.5 }, { lintel: 0.2 }))
    cutOut(k, straight(w, base, east.eaves), holes)
    gutter(k, 0, w, east.eaves)
  })
  wall(7, (w, base, grade) => {
    const holes = [2.1, 5, 9.6].map((x) =>
      sash(k, { x, w: 1.3, sill: 1.1, head: 2.75 }, { cols: 3, lintel: 0.22 })
    )
    const o: Hole = { x: 7.3, w: 1, sill: grade(7.3), head: 2.2 }
    reveal(k, ring(o), 0, -0.14, brick)
    k.box(o.x, (o.sill + o.head) / 2, -0.12, 1, o.head - o.sill, 0.05, '#2b4a63')
    k.box(o.x, o.head - 0.5, -0.09, 0.62, 0.62, 0.02, 'glass:#414c5a')
    k.box(o.x, o.head + 0.11, 0.004, 1.36, 0.22, 0.05, stone)
    cutOut(
      k,
      [
        [0, base],
        [w, base],
        [w, main.eaves],
        [w - 0.5, main.rear],
        [0, main.rear],
      ],
      [...holes, o]
    )
    gutter(k, 0, w - 0.5, main.rear)
  })
  wall(8, (w, base, grade) => {
    // Wide windows under stone lintels close below the gutter, two of them seen in 2008.
    const holes = [2.4, 6, 9.6, 13.2, 16.8, 20.4, 23.4, 26.6].map((x) => {
      const o: Hole = { x, w: 1.8, sill: 1.5, head: 2.78 }
      reveal(k, ring(o), 0, -deep - 0.02, brick, stone)
      for (const s of both) smallSash(k, { ...o, x: x + s * 0.46, w: 0.86 }, -deep, 2, 2, white)
      k.box(x, 2.14, -0.06, 0.08, 1.28, 0.1, white)
      k.box(x, 1.44, 0.03, 2, 0.12, 0.18, stone)
      k.box(x, 2.9, 0.004, 2.2, 0.24, 0.05, stone)
      return o
    })
    cutOut(k, straight(w, base, main.eaves), holes)
    speckle(k, 5, w, 0.3, () => main.eaves, holes, 120)
    gutter(k, 0, w, main.eaves)
    downpipe(k, 11.4, main.eaves - 0.1, grade(11.4) + 0.02)
  })
}

/** Low slated range in the yard against the middle one, glazed at its south end. */
function leanTo(k: Kit, w: number) {
  const [l, r, out, low, high] = [0.02, w - 1.5, 2.55, 2.4, 3.62]
  const front: Vec2[] = [
    [l, -0.12],
    [r, -0.12],
    [r, low],
    [l, low],
  ]
  k.at(0, 0, out, 0, () => {
    cut(k, front, [], brick)
    for (const x of [3.1, 6.2, 8.8]) {
      k.box(x, 1.55, 0.012, 1.5, 1.1, 0.05, white)
      k.box(x, 1.55, 0.03, 1.36, 0.96, 0.03, 'glass:#354153')
      k.box(x, 1.55, 0.04, 0.05, 0.96, 0.04, white)
    }
    k.box((l + r) / 2, low - 0.05, 0.13, r - l + 0.1, 0.1, 0.11, black)
  })
  const drop = ((high - low) / (out + 0.5)) * 0.12
  sheet(
    k,
    [
      [l, low - drop, out + 0.12],
      [r + 0.1, low - drop, out + 0.12],
      [r + 0.1, high, -0.5],
      [l, high, -0.5],
    ],
    slates
  )
  const top = low + ((high - low) * out) / (out + 0.5)
  k.at(r, 0, out / 2, Math.PI / 2, () => {
    const h = out / 2
    cut(
      k,
      [
        [-h, -0.12],
        [h, -0.12],
        [h, low - 0.12],
        [-h, low - 0.12],
      ],
      [],
      brick
    )
    cut(
      k,
      [
        [-h, low - 0.12],
        [h, low - 0.12],
        [h, top],
        [-h, low],
      ],
      [],
      'glass:#3a444c'
    )
    k.box(0, low - 0.1, 0.02, out, 0.08, 0.07, black)
    rake(k, [-h - 0.1, low - 0.05], [h, top], 0.09, 0.17, 0.05, '#4b4d52')
    k.box(0.2, 1.05, 0.02, 0.95, 2.06, 0.05, '#27323b')
    k.box(-0.8, 1.75, 0.02, 0.5, 0.42, 0.03, '#20466e')
  })
}

/** Iron gate of upright bars between two ends of a wall. */
function barGate(k: Kit, line: [Vec2, Vec2], h: number, boarded = false) {
  along(k, line, Infinity, (size) => {
    const w = size - 0.04
    for (const s of both) k.box((s * (w - 0.05)) / 2, h / 2, 0, 0.05, h, 0.05, black)
    for (const y of [0.12, h * 0.55, h - 0.03]) k.box(0, y, 0, w, 0.045, 0.035, black)
    const n = 9
    for (let i = 1; i < n; i++) k.box((i / n - 0.5) * w, h / 2 + 0.03, 0, 0.02, h - 0.12, 0.02, black)
    if (boarded) k.box(0, h * 0.72, -0.03, 0.42, 0.42, 0.015, '#7fb9d6')
  })
}

/** Yard walls with their gates, the barrier at the kerb, tarmac and the green shed. */
function grounds(k: Kit, p: Vec2[]) {
  pave(k, [p[1], p[4], p[3], p[2]], 0.012, 'pavement:#8c8b88')
  pave(k, [p[5], eastWalls[1][1], eastWalls[1][2], p[6]], 0.012, 'pavement:#8c8b88')
  pave(k, playPaving, -0.03, 'pavement:#cbc5b9')
  const build = (line: Vec2[], h: number, d: number, start = 0) => {
    let run = start
    along(k, line, 2.4, (size) => {
      wallFaces(k, size, -0.2, h - 0.1, d, yardBrick, run)
      k.box(0, h - 0.13, 0, size, 0.05, d + 0.07, '#8d8370')
      k.box(0, h - 0.055, 0, size, 0.11, d - 0.02, sooty)
      const random = rng(Math.round(run * 13) + 7)
      for (const s of both)
        for (let i = 0; i < 12 * size; i++) {
          const x = random(size - 0.24) - size / 2 + 0.12,
            y = 0.1 + Math.floor(random((h - 0.35) / 0.075)) * 0.075
          k.box(x, y, (s * d) / 2, i % 3 ? 0.105 : 0.215, 0.062, 0.008, i % 5 ? '#6f675a' : '#e2d3a2')
        }
      run += size
    })
  }
  for (const line of yardWalls) build(line, yardWall.h, yardWall.d)
  for (const line of eastWalls) build(line, eastWall.h, eastWall.d)
  for (const line of playWalls) build(line, playWall.h, playWall.d)
  // The ends of the walls beside the gates and at the lane.
  const end = ([x, z]: Vec2, h: number, d: number, yaw: number) =>
    along(
      k,
      [
        [x - 0.01, z],
        [x + 0.01, z],
      ],
      Infinity,
      () => k.at(0, 0, 0, yaw, () => k.box(0, h / 2 - 0.12, 0, 0.02, h + 0.02, d, yardBrick))
    )
  for (const [gate, h, d] of [
    [yardGate, yardWall.h, yardWall.d],
    [eastGate, eastWall.h, eastWall.d],
    [playGate, playWall.h, playWall.d],
  ] as const)
    for (const q of gate) end(q, h, d, yawOf(...gate))
  barGate(k, yardGate, yardWall.h + 0.04)
  barGate(k, eastGate, eastWall.h, true)
  along(k, playGate, Infinity, (size) => {
    k.box(0, 0.98, 0, size - 0.06, 1.86, 0.05, '#24476f')
    for (let i = 1; i < 9; i++)
      for (const z of [0.027, -0.027]) k.box((i / 9 - 0.5) * size, 0.98, z, 0.012, 1.84, 0.006, '#17304d')
    k.box(size / 2 - 0.16, 1.02, 0.04, 0.05, 0.16, 0.05, galvanised)
  })
  along(k, [cabinetFrame(-cabinet.w / 2, 0.42), cabinetFrame(cabinet.w / 2, 0.42)], Infinity, (size) => {
    const { d, h } = cabinet
    k.box(0, h / 2, 0, size, h, d, '#7f8784')
    k.box(0, h + 0.02, 0, size + 0.05, 0.05, d + 0.05, '#6b7370')
    k.box(0, 0.6, d / 2 + 0.004, 0.012, 0.95, 0.008, '#4d5452')
    for (let i = 0; i < 5; i++) k.box(0, 0.88 + i * 0.045, d / 2 + 0.006, size - 0.2, 0.014, 0.01, '#4d5452')
  })
  along(k, barrierLine, Infinity, (size) => {
    const h = barrier.h
    for (const s of [-1, 0, 1]) k.cyl((s * (size - 0.05)) / 2, h / 2, 0, 0.025, 0.025, h, galvanised, 6)
    for (const y of [0.14, h - 0.02]) k.box(0, y, 0, size, 0.04, 0.03, galvanised)
    for (let i = 1; i < 18; i++)
      k.box((i / 18 - 0.5) * size, h / 2 + 0.06, 0, 0.012, h - 0.18, 0.012, galvanised)
  })
  const yaw = yawOf(p[4], p[5])
  rigid(k, k.ground(...shed.at), () =>
    k.at(shed.at[0], 0, shed.at[1], yaw, () => {
      const { w, d, eaves, ridge } = shed
      k.box(0, eaves / 2, 0, w - 0.3, eaves, d - 0.3, '#4f6a58')
      for (const s of both) {
        const run = Math.hypot(d / 2 + 0.1, ridge - eaves)
        k.box(
          0,
          (eaves + ridge) / 2,
          (s * d) / 4,
          w,
          0.04,
          run,
          '#3f8f6a',
          s * Math.atan2(ridge - eaves, d / 2)
        )
      }
    })
  )
}

export function paintSchool(k: Kit, site: Feature) {
  const p = site.points
  if (p.length !== 10) return false
  elevations(k, site, p)
  roofs(k, site, p)
  if (k.scope === 'district') grounds(k, p)
  return true
}
