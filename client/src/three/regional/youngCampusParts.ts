import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { lights, onEdge, room, wall, type Opening, type Site } from './gwydirParts'
import { coat, dim, face, sheet, type Coat, type Point } from './homeFinish'
import { inset } from './youngCampusPlan'

// Parts of the university buildings of 2014 and 2015 between New Street and Young Street:
// mottled brick with cream bricks strewn in it, grey metal, dark windows, thick curved roof
// edges and brown louvres. Points are map positions, heights are above the ground floor.

/** Pale brown brick. The cream and the burnt bricks lie on it, see `mottle`. */
export const campusBrick = coat('gault:#bb9f80')
export const zinc = '#7d8287',
  slab = '#666a70',
  frame = '#2b2e32',
  felt = '#73767a',
  timber = '#7d5236'
const cream = '#e6dccb',
  burnt = '#96785a'

/** The frame of the map, with heights above the ground floor of a building. */
export function mapSite(k: Kit, site: Feature): Site {
  const level = foundationLevel(site),
    street = k.scope === 'district'
  return {
    site,
    ring: site.points,
    width: 0,
    map: (x, z) => [x, z],
    local: (p) => p,
    grade: (x, z) => (street ? walkHeight(x, z) - level : 0),
    foot: (p, q) => (street ? wallFooting(p, q, level, -0.16) : -0.02),
  }
}

const noise = (n: number) => {
  const v = Math.sin(n * 12.9898) * 43758.5453
  return v - Math.floor(v)
}
/** Single cream and burnt bricks, `per` in a square metre, on the courses of a wall. */
export function mottle(k: Kit, w: number, low: number, high: number, holes: Opening[], seed: number, per = 7) {
  const count = Math.round(w * (high - low) * per),
    out = 0.005
  for (let i = 0; i < count; i++) {
    const n = seed * 7.13 + i * 3.7,
      row = Math.floor(low / 0.075 + 1 + noise(n) * ((high - low) / 0.075 - 2)),
      wide = noise(n + 0.9) < 0.3 ? 0.43 : 0.21,
      x = Math.floor(noise(n + 0.4) * (w / 0.225)) * 0.225 + (row % 2 ? 0.1125 : 0) + 0.01,
      y = row * 0.075
    if (x + wide > w - 0.02 || y < low) continue
    if (
      holes.some(
        (o) =>
          x < o.x + o.w / 2 + 0.02 &&
          x + wide > o.x - o.w / 2 - 0.02 &&
          y < o.top + 0.02 &&
          y + 0.065 > o.low - 0.02
      )
    )
      continue
    sheet(k, x, x + wide, y, y + 0.063, out, noise(n + 1.7) < 0.82 ? cream : burnt)
  }
}
let seeds = 0
/** Mottled brick from A to B, left to right as seen from outside, with its openings. */
export function brickWall(
  k: Kit,
  s: Site,
  a: Vec2,
  b: Vec2,
  {
    top,
    base,
    ops = [],
    phase = 0,
    per = 7,
    seed = (seeds = (seeds + 1) % 50),
  }: { top: number; base?: number; ops?: Opening[]; phase?: number; per?: number; seed?: number },
  paint?: (w: number) => void
) {
  const foot = base ?? s.foot(a, b)
  wall(k, s, a, b, { tops: top, bands: [[99, campusBrick]], ops, phase, base }, (w) => {
    mottle(k, w, Math.max(foot, -0.4), top, ops, seed, per)
    paint?.(w)
  })
}
/** The same round a curve of short chords, with the bricks in line. */
export function brickCurve(k: Kit, s: Site, line: Vec2[], top: number, base?: number, per = 7) {
  let run = 0
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]]
    brickWall(k, s, a, b, { top, base, phase: run, per, seed: i + line.length * 3 })
    run += Math.hypot(b[0] - a[0], b[1] - a[1])
  }
}
/** Paint every chord of a line in turn. */
export function chords(k: Kit, line: Vec2[], paint: (w: number, i: number) => void) {
  for (let i = 1; i < line.length; i++) onEdge(k, line[i - 1], line[i], (w) => paint(w, i))
}
export const quad = (k: Kit, tint: string, a: Point, b: Point, c: Point, d: Point) => {
  k.tri(a, b, c, tint)
  k.tri(a, c, d, tint)
}
export const lift = ([x, z]: Vec2, y: number): Point => [x, y, z]

/** Thick edge of a flat roof along a line of walls: its face, its underside and its top. */
export function roofEdge(k: Kit, line: Vec2[], low: number, top: number, out: number, tint = slab) {
  const edge = inset(line, -out),
    under = dim(tint, 0.55)
  for (let i = 1; i < line.length; i++) {
    const [a, b, p, q] = [edge[i - 1], edge[i], line[i - 1], line[i]]
    quad(k, tint, lift(a, low), lift(b, low), lift(b, top), lift(a, top))
    quad(k, under, lift(p, low), lift(q, low), lift(b, low), lift(a, low))
    quad(k, dim(tint, 1.15), lift(a, top), lift(b, top), lift(q, top), lift(p, top))
  }
  for (const [p, a] of [
    [line[0], edge[0]],
    [line[line.length - 1], edge[line.length - 1]],
  ])
    quad(k, tint, lift(p, low), lift(a, low), lift(a, top), lift(p, top))
}

/** Dark metal window with its lights side by side, in an opening. */
export const darkWindow = (
  k: Kit,
  o: Opening,
  { parts = 1, transom, blind }: { parts?: number; transom?: number; blind?: number } = {}
) => {
  const { x, w, low, top } = o
  lights(
    k,
    { ...o, x, w: w - 0.008, low: low + 0.004, top: top - 0.004 },
    { frame, parts, transom, glass: room(x * 1.7 + low) }
  )
  if (blind)
    sheet(
      k,
      o.x - o.w / 2 + 0.06,
      o.x + o.w / 2 - 0.06,
      o.top - blind,
      o.top - 0.06,
      -o.deep + 0.012,
      '#c4cac4'
    )
  k.box(o.x, o.low - 0.02, 0.01 - o.deep / 2, o.w, 0.04, o.deep + 0.05, frame)
}
/** Wall of glass from x to x with posts and rails. Bands of [low, top, tint] replace the glass. */
export function glassWall(
  k: Kit,
  from: number,
  to: number,
  low: number,
  top: number,
  {
    bay = 1.35,
    rails = [],
    bands = [],
    z = -0.12,
    glass = 'glass:#33404d',
  }: { bay?: number; rails?: number[]; bands?: [number, number, string][]; z?: number; glass?: string } = {}
) {
  const mid = (from + to) / 2,
    w = to - from,
    n = Math.max(1, Math.round(w / bay))
  sheet(k, from, to, low, top, z, glass)
  for (const [a, b, tint] of bands) k.box(mid, (a + b) / 2, z + 0.02, w, b - a, 0.05, tint)
  for (let i = 0; i <= n; i++) {
    const x = from + ((w - 0.06) * i) / n + 0.03
    k.box(x, (low + top) / 2, z + 0.05, 0.06, top - low, 0.12, frame)
  }
  for (const y of [low + 0.03, ...rails, top - 0.03]) k.box(mid, y, z + 0.045, w, 0.06, 0.1, frame)
}
/** Brown horizontal louvres on steel posts in front of a wall. */
export function louvres(k: Kit, from: number, to: number, low: number, top: number, out = 0.42, step = 0.3) {
  const n = Math.floor((top - low) / step)
  for (let i = 0; i <= n; i++)
    k.box((from + to) / 2, low + i * step, out, to - from, 0.035, 0.17, i % 3 ? timber : '#8c6043', 0.35)
}
export function louvrePosts(k: Kit, from: number, to: number, low: number, top: number, out = 0.42, bay = 2.7) {
  const n = Math.max(1, Math.round((to - from) / bay))
  for (let i = 0; i <= n; i++) {
    const x = from + ((to - from) * i) / n
    k.box(x, (low + top) / 2, out - 0.13, 0.06, top - low, 0.1, '#383b40')
    for (const y of [low + 0.2, top - 0.2]) k.box(x, y, (out - 0.13) / 2, 0.05, 0.05, out - 0.13, '#383b40')
  }
}

/** Navy board of the university with its two lines of white print, too small to read from the street. */
export function board(k: Kit, x: number, y: number, w: number, h: number, name?: string) {
  k.box(x, y, 0.025, w, h, 0.05, '#1d2a5c')
  sheet(k, x - 0.06, x + 0.06, y + h * 0.26, y + h * 0.26 + 0.12, 0.053, '#e9ebf2')
  if (name) k.sign(x, y - 0.02, 0.056, w * 0.8, 0.13, name, '#1d2a5c', '#f2f3f7', 0, { border: false })
  for (const [d, l] of [
    [0.2, 0.62],
    [0.27, 0.5],
  ])
    sheet(k, x - w * 0.4, x - w * 0.4 + w * l, y - h * d - 0.03, y - h * d, 0.053, '#aab1cc')
}
/** Bulkhead lamp. */
export const lamp = (k: Kit, x: number, y: number) => {
  k.box(x, y, 0.07, 0.24, 0.12, 0.14, '#6d7074')
  k.box(x, y - 0.065, 0.08, 0.18, 0.02, 0.1, '#e8e2cd')
}

/** Even grey or coloured sheet on a wall, darker under its top edge. */
export function plate(
  k: Kit,
  x0: number,
  x1: number,
  low: number,
  top: number,
  z: number,
  tint: string,
  seam = 0
) {
  sheet(k, x0, x1, low, top, z, tint)
  if (!seam) return
  const n = Math.round((x1 - x0) / seam),
    dark = dim(tint, 0.72)
  for (let i = 1; i < n; i++) {
    const x = x0 + ((x1 - x0) * i) / n
    sheet(k, x - 0.012, x + 0.012, low, top, z + 0.006, dark)
  }
}
/** Closed upright face over a line of points in its own frame. */
export const gable = (k: Kit, line: Vec2[], z: number, paint: Coat) =>
  face(
    k,
    line.map(([x, y]): Point => [x, y, z]),
    paint,
    line
  )
