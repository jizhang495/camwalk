import type { Vec2 } from '../../geo'
import { rigid, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { coat, dim, mullioned, on, panel, sheet, type Coat, type Point } from './defrevilleParts'
import { pave } from './hamiltonParts'
import { onMap, place, plots, type Site } from './kimberleyCorners'
import { thicket } from './ruralParts'
import { cut, rake } from './tenisonMasonry'

// Parts which the corner houses of Kimberley Road and Aylestone Road share with
// Midwinter Place: boarding, glazed gables, boxed windows, garden walls, close
// fences and gates of upright laths. Plan points lie at (u, y, -v), as in
// defrevilleParts.ts.

/** Paint in the frame of a plot: X along the front, -Z into it. */
export function onSite(k: Kit, site: Site, paint: () => void) {
  const { x, z, yaw } = place(site)
  k.at(x, 0, z, yaw, paint)
}

type Boarding = { up?: boolean; pitch?: number; joint?: number; dark?: number }
/** Boarding on a wall which faces +Z, with a dark joint between the boards. */
export function planks(
  k: Kit,
  [x0, x1]: Vec2,
  [y0, y1]: Vec2,
  z: number,
  tint: string,
  { up = true, pitch = 0.14, joint = 0.014, dark = 0.45 }: Boarding = {}
) {
  sheet(k, x0, x1, y0, y1, z, tint)
  const [from, to] = up ? [x0, x1] : [y0, y1]
  const n = Math.max(1, Math.round((to - from) / pitch)),
    shade = dim(tint, dark)
  for (let i = 1; i < n; i++) {
    const m = from + ((to - from) * i) / n
    if (up) sheet(k, m - joint / 2, m + joint / 2, y0, y1, z + 0.004, shade)
    else sheet(k, x0, x1, m - joint / 2, m + joint / 2, z + 0.004, shade)
  }
}

/** Where an upright or level line crosses a convex outline. */
export function reach(outline: Vec2[], at: number, axis: 0 | 1): Vec2 {
  const hits = outline.flatMap((a, i) => {
    const b = outline[(i + 1) % outline.length]
    const [s, t] = [a[axis] - at, b[axis] - at]
    if (s * t > 0 || Math.abs(s - t) < 1e-9) return []
    return [a[1 - axis] + ((b[1 - axis] - a[1 - axis]) * s) / (s - t)]
  })
  return [Math.min(...hits), Math.max(...hits)]
}
type Glazing = { frame?: string; glass?: string; bar?: number; posts?: number[]; rails?: number[] }
/** A window of any convex shape in a frame, with posts and rails at the places given. */
export function glazing(
  k: Kit,
  outline: Vec2[],
  z: number,
  { frame = '#3a2e27', glass = 'glass:#33404a', bar = 0.07, posts = [], rails = [] }: Glazing = {}
) {
  cut(k, outline, [], glass, z - 0.03)
  outline.forEach((a, i) => {
    const b = outline[(i + 1) % outline.length]
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 0.05) rake(k, a, b, z, bar, 0.09, frame, bar / 2)
  })
  for (const x of posts) {
    const [low, top] = reach(outline, x, 0)
    if (top - low > 0.05) k.box(x, (low + top) / 2, z, bar * 0.8, top - low, 0.08, frame)
  }
  for (const y of rails) {
    const [l, r] = reach(outline, y, 1)
    if (r - l > 0.05) k.box((l + r) / 2, y, z, r - l, bar * 0.8, 0.075, frame)
  }
}

export type Boxed = {
  /** Corners in plan from the wall round to the wall again, left to right from outside. */
  line: Vec2[]
  low: number
  top: number
  /** Lights on each side. */
  lights: number[]
  transom?: number
  frame: string
  glass?: string
  /** Boarded tray below the sill and the brackets that carry it. */
  tray?: number
  brackets?: number
  under?: string
}
/** Boxed window which stands off a wall, or wraps round its corner. */
export function boxed(k: Kit, b: Boxed) {
  const { line, low, top, lights, transom = 0.5, frame, tray = 0.24, brackets = 0, under = '#cfc8b8' } = b
  line.slice(1).forEach((end, i) =>
    on(k, line[i], end, (l) => {
      if (lights[i]) mullioned(k, l, low, top, lights[i], { transom, frame, post: 0.07, glass: b.glass })
      else sheet(k, 0, l, low, top, 0, frame)
      k.box(l / 2, low - tray / 2, -0.03, l + 0.06, tray, 0.1, frame)
      k.box(l / 2, low - 0.01, 0.01, l + 0.1, 0.05, 0.14, dim(frame, 0.8))
      if (!brackets || l < 1) return
      // Dark struts under the tray, back to the wall.
      const n = Math.max(2, Math.round(l / 0.62))
      for (let j = 0; j < n; j++) {
        const x = 0.16 + ((l - 0.32) * j) / (n - 1)
        k.box(x, low - tray - 0.05, -brackets / 2, 0.055, 0.07, brackets, '#26282d')
        k.rod(x, low - tray - 0.06, -0.08, x, low - tray - 0.34, 0.03 - brackets, 0.03, '#26282d', 4)
        k.box(x, low - tray - 0.2, 0.035 - brackets, 0.055, 0.36, 0.05, '#26282d')
      }
    })
  )
  // Underside, seen from the pavement.
  const y = low - tray + 0.01
  const points = line.map(([u, v]): Point => [u, y, -v])
  for (let i = 2; i < points.length; i++) k.tri(points[0], points[i], points[i - 1], under)
}

/** Ends of rafters under an eave from a to b, in plan. They point to the right of that line. */
export function rafterEnds(k: Kit, a: Vec2, b: Vec2, y: number, tint: string, every = 0.62, long = 0.34) {
  on(k, a, b, (l) => {
    const n = Math.max(1, Math.round(l / every))
    for (let i = 0; i < n; i++) k.box(((i + 0.5) * l) / n, y, -long / 2, 0.055, 0.11, long, tint)
  })
}

export type Grounds = {
  brick?: Coat
  coping?: string
  boards?: string
  slats?: string
  leaves?: string[]
  core?: string[]
  /** Paving and beds in plan points. */
  paving?: { ring: Vec2[]; finish: string; y?: number }[]
  shrubs?: { at: Vec2; wide: number; high: number; tint?: string; seed?: number }[]
}
/** Garden walls, fences, gates, hedges, paving and shrubs of a plot. */
export function grounds(k: Kit, site: Site, look: Grounds = {}) {
  if (k.scope === 'building') return
  const at = onMap(site)
  const {
    brick = coat('gault:#b09d78'),
    coping = '#6f6558',
    boards = '#a08a69',
    slats = '#8a5a34',
    leaves = ['#8fa85e', '#7a974e', '#a2b56e', '#6b8745'],
    core = ['#55703a', '#4c6432', '#5e793c'],
  } = look
  for (const { kind, line, high, deep } of plots[site].boundaries)
    if (kind === 'hedge')
      thicket(
        k,
        line.map(([u, v]) => at(u, v)),
        deep + 0.12,
        high,
        { rough: 0.07, sprays: 13, size: 0.36, tints: leaves, core }
      )
  onSite(k, site, () => {
    for (const { kind, line, high, deep } of plots[site].boundaries) {
      if (kind === 'hedge') continue
      line.slice(1).forEach((b, i) => {
        const a = line[i],
          long = Math.hypot(b[0] - a[0], b[1] - a[1]),
          n = Math.max(1, Math.round(long / 2.2)),
          l = long / n
        for (let j = 0; j < n; j++) {
          const t = (j + 0.5) / n
          const [u, v] = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
          rigid(k, k.ground(u, -v), () =>
            k.at(u, 0, -v, Math.atan2(b[1] - a[1], b[0] - a[0]), () => {
              if (kind === 'wall') brickWall(k, l, high, deep, brick, coping, j * l)
              else if (kind === 'boards') fence(k, l, high, boards)
              else laths(k, l, high, slats)
            })
          )
        }
      })
    }
    for (const { ring, finish, y } of look.paving ?? []) pave(k, ring, finish, y)
    for (const {
      at: [u, v],
      wide,
      high,
      tint = '#5d7440',
      seed = u * 3 + v,
    } of look.shrubs ?? [])
      rigid(k, k.ground(u, -v), () => leafyShrub(k, [u, 0, -v], wide, high, foliage(tint), { seed }))
  })
}
/** A length of garden wall about the origin, with its coping. */
function brickWall(k: Kit, l: number, high: number, deep: number, brick: Coat, cap: string, phase: number) {
  const d = deep / 2
  for (const turn of [0, Math.PI])
    k.at(0, 0, 0, turn, () => panel(k, -l / 2, l / 2, -0.16, high - 0.09, d, brick, turn ? -phase : phase))
  for (const s of [-1, 1])
    k.at((s * l) / 2, 0, 0, (s * Math.PI) / 2, () => panel(k, -d, d, -0.16, high - 0.09, 0, brick))
  k.box(0, high - 0.05, 0, l + 0.03, 0.1, deep + 0.07, cap)
  k.box(0, high + 0.015, 0, l + 0.03, 0.04, deep - 0.03, dim(cap, 1.12))
}
/** Close boarding on both sides of its rails, with a post at each end. */
function fence(k: Kit, l: number, high: number, tint: string) {
  for (const turn of [0, Math.PI])
    k.at(0, 0, 0, turn, () => planks(k, [-l / 2, l / 2], [0.04, high], 0.022, tint, { pitch: 0.12 }))
  k.box(0, high, 0, l, 0.02, 0.05, dim(tint, 1.1))
  k.box(0, 0.08, 0, l, 0.18, 0.055, dim(tint, 0.8))
  for (const s of [-1, 1]) k.box((s * l) / 2, high / 2, 0, 0.1, high + 0.14, 0.1, dim(tint, 0.86))
}
/** Upright laths with gaps between them, on two rails. */
export function laths(k: Kit, l: number, high: number, tint: string, from = 0.08) {
  const n = Math.max(1, Math.round(l / 0.13))
  for (let i = 0; i < n; i++)
    k.box(
      ((i + 0.5) / n - 0.5) * l,
      (from + high) / 2,
      0,
      0.068,
      high - from,
      0.03,
      dim(tint, i % 3 ? 1 : 0.92)
    )
  for (const y of [from + 0.2, high - 0.16]) k.box(0, y, -0.035, l, 0.09, 0.045, dim(tint, 0.85))
  k.box(0, high, -0.01, l, 0.045, 0.09, dim(tint, 0.95))
}
/** A square timber or steel bar between two points. Its depth stands upright. */
export function beam(k: Kit, a: Point, b: Point, deep: number, wide: number, tint: string) {
  const [x, y, z] = [0, 1, 2].map((i) => b[i] - a[i])
  const level = Math.hypot(x, z)
  k.at((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, Math.atan2(-z, x), () =>
    k.box(0, 0, 0, Math.hypot(level, y), deep, wide, tint, 0, 0, Math.atan2(y, level))
  )
}

/** A level slab in plan with its edges, seen from below too. */
export function slab(k: Kit, [u0, u1]: Vec2, [v0, v1]: Vec2, [low, top]: Vec2, tint: string) {
  k.box((u0 + u1) / 2, (low + top) / 2, -(v0 + v1) / 2, u1 - u0, top - low, v1 - v0, tint)
}

/** Underside of a sloping roof. It faces down whatever the order of its corners. */
export function lining(k: Kit, points: Point[], tint: string) {
  const [a, b, c] = points
  const turn = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])
  const ring = turn > 0 ? points.slice().reverse() : points
  for (let i = 2; i < ring.length; i++) k.tri(ring[0], ring[i - 1], ring[i], tint)
}
