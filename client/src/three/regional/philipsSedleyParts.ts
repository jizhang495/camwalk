import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { bar, facade, type Opening } from './kingstonTerraces'
import { roof, run } from './romseyShopParts'
import type { P3 } from './placeParts'

// Walls of several materials and plain roofs for Sedley Court and the single buildings near it.
// Places are [u, d] in the frames of ./philipsSedleyPlan.ts, heights from the floor.
export const foot = (k: Kit, deep = 0.7) => (k.scope === 'building' ? -0.12 : -deep)

/** Rectangle of one finish on a wall. Without a second height it runs up to the roof. */
export type Part = { x?: Vec2; y: [low: number, high?: number]; finish: string; boards?: string[] }

/** One wall under a level or sloping top, made of parts that do not overlap. */
export function skin(
  k: Kit,
  a: Vec2,
  b: Vec2,
  [left, right]: Vec2,
  parts: Part[],
  openings: Opening[] = [],
  more?: (w: number) => void
) {
  run(k, a, b, (w) => {
    const top = (x: number) => left + ((right - left) * x) / w
    for (const {
      x: [l, r] = [0, w],
      y: [low, high = Infinity],
      finish,
      boards,
    } of parts) {
      const own = openings.filter(
        (o) => o.x > l && o.x < r && o.y + o.h / 2 > low && o.y + o.h / 2 < Math.min(high, top(o.x))
      )
      const [p, q] = [Math.min(high, top(l)), Math.min(high, top(r))]
      if (Math.max(p, q) <= low + 0.01) continue
      const shape: Vec2[] = [
        [l, low],
        [r, low],
        [r, Math.max(low, q)],
      ]
      // The slope can cross the level top of a part between its ends.
      if (top(l) > high !== top(r) > high && left !== right)
        shape.push([((high - left) / (right - left)) * w, high])
      shape.push([l, Math.max(low, p)])
      facade(k, shape, finish, own)
      if (boards) planks(k, [l, r], [low, Math.min(p, q)], boards, own)
    }
    more?.(w)
  })
}

/** Horizontal boards with open joints, cut round the windows. */
export function planks(k: Kit, [l, r]: Vec2, [low, high]: Vec2, tints: string[], openings: Opening[] = []) {
  const n = Math.max(1, Math.round((high - low) / 0.15)),
    step = (high - low) / n
  for (let i = 0; i < n; i++) {
    const [b, t] = [low + i * step + 0.007, low + (i + 1) * step - 0.007]
    const cuts = openings
      .filter((o) => o.y < t && o.y + o.h > b)
      .map((o): Vec2 => [o.x - o.w / 2, o.x + o.w / 2])
      .sort((p, q) => p[0] - q[0])
    let from = l
    for (const [s, e] of [...cuts, [r, r] as Vec2]) {
      if (s - from > 0.03)
        panel(
          k,
          (from + s) / 2,
          (b + t) / 2,
          0.008,
          s - from,
          t - b,
          tints[(i * 5 + Math.round(from)) % tints.length]
        )
      from = e
    }
  }
}

/** Projecting course along part of the current wall. */
export const course = (k: Kit, [l, r]: Vec2, y: number, finish: string, high = 0.12, out = 0.06) =>
  bar(k, [l, r], [y - high / 2, y + high / 2], [0, out], finish, 'lrtb')

export type Slab = {
  u: Vec2
  d: Vec2
  /** Underside at the front and at the back. */
  y: Vec2
  /** Overhang at the front, right, back and left. */
  out: [number, number, number, number]
  thick?: number
  edge: string
  top: string
  under?: string
  /** Edges that show. */
  sides?: string
}
/** Flat or single-slope roof with a metal edge. */
export function slab(k: Kit, s: Slab) {
  const { thick = 0.22, sides = 'frbl' } = s,
    [front, right, back, left] = s.out
  const [a, b, c, e] = [s.u[0] - left, s.u[1] + right, s.d[0] - front, s.d[1] + back]
  const y = (d: number) => s.y[0] + ((s.y[1] - s.y[0]) * (d - s.d[0])) / (s.d[1] - s.d[0])
  const p = (u: number, d: number, up = 0): P3 => [u, d, y(d) + up]
  roof(k, s.top, p(a, c, thick), p(b, c, thick), p(b, e, thick), p(a, e, thick))
  roof(k, s.under ?? s.edge, p(a, e), p(b, e), p(b, c), p(a, c))
  if (sides.includes('f')) roof(k, s.edge, p(a, c), p(b, c), p(b, c, thick), p(a, c, thick))
  if (sides.includes('r')) roof(k, s.edge, p(b, c), p(b, e), p(b, e, thick), p(b, c, thick))
  if (sides.includes('b')) roof(k, s.edge, p(b, e), p(a, e), p(a, e, thick), p(b, e, thick))
  if (sides.includes('l')) roof(k, s.edge, p(a, e), p(a, c), p(a, c, thick), p(a, e, thick))
}

export type Pitch = {
  /** The ridge runs along U or along D. */
  along: 'u' | 'd'
  /** Both ends of the ridge direction, and both eaves across it. */
  from: Vec2
  span: Vec2
  mid: number
  /** Wall tops at both eaves and the height of the ridge. */
  eaves: Vec2
  ridge: number
  over?: number
  verge?: Vec2
  finish: string
  /** Boards along the gables. */
  barge?: string
  cap?: string
  /** Length of a hip at the first and at the last end. */
  hip?: Vec2
}
/** Pitched roof with gables or hips. */
export function pitch(k: Kit, r: Pitch) {
  const { over = 0.22, verge = [0.1, 0.1], hip = [0, 0] } = r
  const p = (s: number, t: number, y: number): P3 => (r.along === 'u' ? [s, t, y] : [t, s, y])
  const slope = (i: 0 | 1) => (r.ridge - r.eaves[i]) / Math.abs(r.mid - r.span[i])
  const low = (i: 0 | 1) => r.eaves[i] - over * slope(i)
  const edge = [r.span[0] - over, r.span[1] + over]
  const [a, b] = [r.from[0] - (hip[0] ? over : verge[0]), r.from[1] + (hip[1] ? over : verge[1])]
  const [c, e] = [hip[0] ? r.from[0] + hip[0] : a, hip[1] ? r.from[1] - hip[1] : b]
  for (const i of [0, 1] as const) {
    const ring = [p(a, edge[i], low(i)), p(b, edge[i], low(i)), p(e, r.mid, r.ridge), p(c, r.mid, r.ridge)]
    roof(k, r.finish, ...ring)
    if (r.barge)
      for (const [end, s] of [
        [0, a],
        [1, b],
      ] as const)
        if (!hip[end])
          roof(
            k,
            r.barge,
            p(s, edge[i], low(i) - 0.16),
            p(s, edge[i], low(i) + 0.01),
            p(s, r.mid, r.ridge + 0.01),
            p(s, r.mid, r.ridge - 0.17)
          )
  }
  const level = Math.max(low(0), low(1))
  if (hip[0]) roof(k, r.finish, p(a, edge[1], level), p(a, edge[0], level), p(c, r.mid, r.ridge))
  if (hip[1]) roof(k, r.finish, p(b, edge[0], level), p(b, edge[1], level), p(e, r.mid, r.ridge))
  if (r.cap) {
    const [x, d] = r.along === 'u' ? [(c + e) / 2, r.mid] : [r.mid, (c + e) / 2]
    k.box(x, r.ridge + 0.02, -d, r.along === 'u' ? e - c : 0.2, 0.09, r.along === 'u' ? 0.2 : e - c, r.cap)
  }
}

/** Outline of a gabled wall for `facade`: its foot, both eaves and the peak. */
export const gableShape = (w: number, low: number, [left, right]: Vec2, [mid, peak]: Vec2): Vec2[] => [
  [0, low],
  [w, low],
  [w, right],
  [mid, peak],
  [0, left],
]
