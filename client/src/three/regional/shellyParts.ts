import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  bands,
  brownTiles,
  buff,
  casement,
  coped,
  coping,
  dark,
  edgeBrick,
  frame,
  lead,
  roofOf,
} from './castleRowParts'
import { archBricks, side, type Item } from './catharineParts'
import { door, lights, onEdge, verge, type Site } from './gwydirParts'
import { dim, panel, type Point } from './homeFinish'
import { clip } from './homePlan'
import { bay } from './shellyPlan'

// Parts of the brick houses of the early 1990s on Shelly Row, Albion Row and Albion Yard.
export const brick = bands(buff),
  plum = '#4b3638',
  red = '#a5553c'

/** Door behind a brick arch. */
export const porch = (at: number, w: number, top: number, paint: string): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  top,
  deep: 0.42,
  arch: 0.13,
  paint: (k, o, own) => {
    archBricks(k, o, 0.13, own, 0.2, dim(edgeBrick, 0.95))
    door(k, { ...o, low: o.low + 0.012 }, { paint, frame, kind: 'glazed', step: '#a7a196' })
  },
})
/** Boarded gate of a passage under the houses. */
export const passage = (at: number, w: number, top: number): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  top,
  deep: 0.3,
  arch: 0.16,
  paint: (k, o, own) => {
    archBricks(k, o, 0.16, own, 0.2, dim(edgeBrick, 0.95))
    door(k, o, { paint: '#4d3b31', frame: '#3b2e28', kind: 'boards', step: false })
  },
})
/** Glazed doors to a garden. */
export const french = (at: number, w: number, top: number, parts = 2): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  top,
  deep: 0.09,
  paint: (k, o) => {
    lights(k, o, { frame, parts, transom: o.low + 0.85 })
    k.box(o.x, o.low - 0.05, 0.03, w + 0.1, 0.12, 0.2, '#a7a196')
  },
})
export const upper = (at: number, w: number, low: number, top: number, parts = 2) => casement(at, w, low, top, parts, { level: true }) // prettier-ignore

/** Triangle seen from above or from the street. */
export function lit(k: Kit, tint: string, a: Point, b: Point, c: Point) {
  const [ux, uy, uz] = [b[0] - a[0], b[1] - a[1], b[2] - a[2]],
    [vx, vy, vz] = [c[0] - a[0], c[1] - a[1], c[2] - a[2]],
    y = uz * vx - ux * vz,
    z = ux * vy - uy * vx
  if (y + z * 0.4 < 0) k.tri(a, c, b, tint)
  else k.tri(a, b, c, tint)
}
/** Upright brick pier on a wall, W wide from X and OUT deep. */
export function pier(k: Kit, x: number, w: number, out: number, low: number, top: number) {
  k.at(x, 0, 0, 0, () => {
    panel(k, 0, w, low, top, out, buff)
    onEdge(k, [0, 0], [0, out], (n) => panel(k, 0, n, low, top, 0, buff))
    onEdge(k, [w, out], [w, 0], (n) => panel(k, 0, n, low, top, 0, buff))
  })
}
/**
 * Bay of one house under a lead hood. Its pier stands at X on the party line, and TURN
 * is the way from there to the other end.
 */
export function pierBay(
  k: Kit,
  x: number,
  turn: 1 | -1,
  foot: number,
  low: number,
  top: number,
  { out = bay.out, free = false } = {}
) {
  // prettier-ignore
  const p = free ? bay.freePier : bay.pier,
    at = (u: number) => x + turn * u,
    a: Vec2 = [at(p), out],
    b: Vec2 = [at(p + bay.wide - 0.8 * out), out],
    c: Vec2 = [at(p + bay.wide), 0]
  const faces: [Vec2, Vec2, number][] = turn > 0 ? [[a, b, 2], [b, c, 1]] : [[c, b, 1], [b, a, 2]] // prettier-ignore
  for (const [l, r, parts] of faces)
    onEdge(k, l, r, (n) => {
      lights(k, { x: n / 2, w: n, low, top, deep: 0.03 }, { frame, parts })
      panel(k, 0, n, foot, low - 0.1, 0, buff)
      const m = Math.max(2, Math.round(n / 0.115))
      for (let i = 0; i < m; i++) k.box(((i + 0.5) * n) / m, low - 0.06, 0.03, n / m - 0.012, 0.14, 0.2, i % 3 ? edgeBrick : dim(edgeBrick, 0.88)) // prettier-ignore
    })
  const rim = top + 0.03,
    peak = top + 0.68,
    o = out + 0.08
  const A: Point = [at(p), rim, o],
    B: Point = [b[0] + turn * 0.05, rim, o],
    C: Point = [at(p + bay.wide + 0.1), rim, 0],
    P: Point = [at(p), peak, 0],
    Q: Point = [at(p + bay.wide - 0.5), peak, 0]
  lit(k, lead, A, B, Q)
  lit(k, lead, A, Q, P)
  lit(k, dim(lead, 0.9), B, C, Q)
  k.box((A[0] + B[0]) / 2, rim - 0.02, o / 2, Math.abs(B[0] - A[0]), 0.05, o, dim(lead, 0.8))
  const seam = (from: Point, to: Point) => k.rod(from[0], from[1] + 0.012, from[2], to[0], to[1] + 0.012, to[2], 0.02, dim(lead, 0.72), 5) // prettier-ignore
  for (const t of [0.04, 0.5]) seam([A[0] + (B[0] - A[0]) * t, rim, o], [P[0] + (Q[0] - P[0]) * t, peak, 0])
  seam(B, Q)
  k.box((P[0] + Q[0]) / 2, peak + 0.02, 0.03, Math.abs(Q[0] - P[0]) + 0.1, 0.1, 0.05, dim(lead, 0.85))
  // The pier ends in a raking coping against the wall.
  const deep = out + 0.1,
    left = Math.min(at(0), at(p))
  pier(k, left, p, deep, foot, rim + 0.08)
  for (let i = 0; i < 6; i++) k.box(left + p / 2, rim + 0.14 + i * 0.12, (deep * (1 - i / 6.6)) / 2, p + (i < 2 ? 0.05 : 0.02), 0.13, deep * (1 - i / 6.6), i % 2 ? coping : dim(coping, 1.1)) // prettier-ignore
}

export type Saddle = {
  /** Corners of the walls: front left, front right, rear right, rear left. */
  ring: [Vec2, Vec2, Vec2, Vec2]
  top: number
  /** Fall from the ridge to the front eaves, and the run between them. */
  fall?: number
  run?: number
  /** Slope behind the ridge. */
  rear?: number
  cope?: ('left' | 'right')[]
  /** Overhang at front and rear. */
  out?: number
  /** Keep what lies to the right of this line, seen along it. */
  cut?: [Vec2, Vec2]
}
/** Clip a plan drawn in either direction. */
export function trim(plan: Vec2[], ...planes: [number, number, number][]) {
  const area = plan.reduce((sum, [x, z], i) => {
    const [u, v] = plan[(i + 1) % plan.length]
    return sum + x * v - u * z
  }, 0)
  return planes.reduce(
    (ring, plane) => (ring.length ? clip(ring, plane) : ring),
    area < 0 ? plan.slice().reverse() : plan
  )
}
const across = (p: Vec2, q: Vec2, z: number) => p[0] + ((q[0] - p[0]) * (z - p[1])) / (q[1] - p[1])
/** Heights of a pitched roof with its ridge along the front. */
export function saddle({ ring: [a, b, c, d], top, fall = 3.05, run = 3.85, rear = fall / run }: Saddle) {
  const height = (z: number) => (z > -run ? top - ((z + run) * fall) / run : top + (z + run) * rear)
  const line = (p: Vec2, q: Vec2): Vec2[] => {
    const n = Math.hypot(q[0] - p[0], q[1] - p[1]),
      t = (-run - p[1]) / (q[1] - p[1])
    return [[0, height(p[1])], [t * n, top], [n, height(q[1])]] // prettier-ignore
  }
  return { height, right: line(b, c), left: line(d, a), eaves: height(0), run }
}
export const past = (line: Vec2[], by = 0.1): Vec2[] => line.map(([x, y], i) => [x + (i === 0 ? -by : i === line.length - 1 ? by : 0), y]) // prettier-ignore
/** Tiles, ridge, gutters and rafter feet of a pitched roof. */
export function saddleRoof(k: Kit, s: Site, o: Saddle, coat = brownTiles, cap = '#6b5648') {
  const { height, eaves, run } = saddle(o),
    [a, b, c, d] = o.ring,
    out = o.out ?? 0.3,
    lay = roofOf(k, s, coat, eaves)
  const l = (z: number) => across(a, d, z) + (o.cope?.includes('left') ? 0.12 : 0),
    r = (z: number) => across(b, c, z) - (o.cope?.includes('right') ? 0.12 : 0)
  const piece = (...zs: [side: (z: number) => number, z: number][]) => {
    let plan = zs.map(([x, z]): Vec2 => [x(z), z])
    if (o.cut) {
      const [p, q] = o.cut,
        n = Math.hypot(q[0] - p[0], q[1] - p[1]),
        [u, v] = [-(q[1] - p[1]) / n, (q[0] - p[0]) / n]
      plan = trim(plan, [-u, -v, u * p[0] + v * p[1] + out])
    }
    if (plan.length > 2) lay(...plan.map(([x, z]): Point => [x, height(z) - 0.02, z]))
  }
  piece([l, out], [r, out], [r, -run], [l, -run])
  piece([r, c[1] - out], [l, d[1] - out], [l, -run], [r, -run])
  k.rod(l(-run), o.top + 0.02, -run, r(-run), o.top + 0.02, -run, 0.085, cap, 6)
}
/** Gutter and dark rafter feet along the top of a wall, which may climb a little. */
export function feet(k: Kit, line: Vec2[], out = 0.3, slope = 0.79) {
  const [[x0, y0], [x1, y1]] = [line[0], line[line.length - 1]],
    n = Math.max(1, Math.round((x1 - x0) / 0.42))
  for (let i = 0; i <= n; i++) {
    const t = Math.min(0.995, Math.max(0.005, i / n))
    k.box(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - 0.13 - (slope * out) / 2, out / 2, 0.05, 0.13, out, dark, Math.atan(slope)) // prettier-ignore
  }
  verge(k, line.map(([x, y]): Vec2 => [x, y - slope * out + 0.03]), out + 0.03, '#26282a', 0.1, 0.11) // prettier-ignore
}
/** Side wall with a gable, with a coping where the next roof is lower. */
export function gable(k: Kit, s: Site, p: Vec2, q: Vec2, line: Vec2[], cope: boolean, items: Item[] = []) {
  side(k, s, p, q, { tops: line, bands: brick, items }, () => cope && coped(k, past(line)))
}
