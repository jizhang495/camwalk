import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { panel } from '../wallPanel'
import { bar, facade, type Opening } from './kingstonTerraces'
import { roof, run } from './romseyShopParts'
import type { P3 } from './placeParts'

// Walls of several materials and plain roofs for Sedley Court and the single buildings near it.
// Places are [u, d] in the frames of ./philipsSedleyPlan.ts, heights from the floor.
export const foot = (k: Kit, deep = 0.7) => (k.scope === 'building' ? -0.12 : -deep)

/** Rectangle of one finish on a wall. Without a second height it runs up to the roof. */
export type Part = { x?: Vec2; y: [low: number, high?: number]; finish: string; boards?: string[] }

/** An opening with a thin sill of its own finish, in place of the stone one of `facade`. */
export type Cut = Opening & { ledge?: string }

/** Doors that start below the part they belong to take a strip of it down to its foot. */
function withDoors(parts: Part[], openings: Opening[]): Part[] {
  let all = parts
  for (const o of openings) {
    const holds = (s: Part) => {
      const [l, r] = s.x ?? [-Infinity, Infinity],
        y = o.y + o.h / 2
      return o.x > l && o.x < r && y > s.y[0] && y < (s.y[1] ?? Infinity)
    }
    const owner = all.find(holds)
    if (!owner || owner.y[0] <= o.y + 0.001) continue
    // Wide enough for the windows above it in the same part.
    const near = openings.filter((q) => {
        const y = q.y + q.h / 2
        return Math.abs(q.x - o.x) < (q.w + o.w) / 2 && y > owner.y[0] && y < (owner.y[1] ?? Infinity)
      }),
      from = Math.min(...near.map((q) => q.x - q.w / 2)) - 0.14,
      to = Math.max(...near.map((q) => q.x + q.w / 2)) + 0.14
    const below = all.filter(
      (s) => s !== owner && s.y[0] < owner.y[0] && (s.x?.[0] ?? -Infinity) < to && (s.x?.[1] ?? Infinity) > from
    )
    const foot = Math.min(...below.map((s) => s.y[0]))
    const split = (s: Part): Part[] => {
      const [l, r] = s.x ?? [NaN, NaN]
      return [
        { ...s, x: [l, from] },
        { ...s, x: [to, r] },
      ]
    }
    all = all.flatMap((s) =>
      s === owner
        ? [...split(s), { ...s, x: [from, to] as Vec2, y: [foot, s.y[1]] as Part['y'] }]
        : below.includes(s)
          ? split(s)
          : [s]
    )
  }
  return all
}

/** One wall under a level or sloping top, made of parts that do not overlap. */
export function skin(
  k: Kit,
  a: Vec2,
  b: Vec2,
  [left, right]: Vec2,
  parts: Part[],
  openings: Cut[] = [],
  more?: (w: number) => void
) {
  run(k, a, b, (w) => {
    const top = (x: number) => left + ((right - left) * x) / w
    const whole = parts.map((s): Part => ({ ...s, x: s.x ?? [0, w] }))
    for (const {
      x: [l, r] = [0, w],
      y: [low, high = Infinity],
      finish,
      boards,
    } of withDoors(whole, openings)) {
      if (r - l < 0.01) continue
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
    for (const o of openings) if (o.ledge) k.box(o.x, o.y - 0.012, 0.02, o.w + 0.05, 0.035, 0.1, o.ledge)
    more?.(w)
  })
}

/** Projecting course with gaps at the doors. */
export function courseRound(k: Kit, [l, r]: Vec2, y: number, finish: string, openings: Opening[] = []) {
  let from = l
  const gaps = openings
    .filter((o) => o.y < y && o.y + o.h > y && o.x > l && o.x < r)
    .map((o): Vec2 => [o.x - o.w / 2 - 0.14, o.x + o.w / 2 + 0.14])
    .sort((p, q) => p[0] - q[0])
  for (const [s, e] of [...gaps, [r, r] as Vec2]) {
    if (s - from > 0.05) course(k, [from, s], y, finish)
    from = e
  }
}

/** Fence of upright boards, each a little different. Every bay stands on its own ground. */
export function plankFence(k: Kit, line: Vec2[], height: number, tints: string[]) {
  line.slice(1).forEach((end, j) => {
    const start = line[j],
      long = Math.hypot(end[0] - start[0], end[1] - start[1]),
      bays = Math.max(1, Math.round(long / 1.83)),
      wide = long / bays,
      yaw = Math.atan2(start[1] - end[1], end[0] - start[0])
    for (let i = 0; i < bays; i++) {
      const t = (i + 0.5) / bays,
        [x, z] = [start[0] + (end[0] - start[0]) * t, start[1] + (end[1] - start[1]) * t]
      rigid(k, k.ground(x, z), () =>
        k.at(x, 0, z, yaw, () => {
          panel(k, 0, height / 2 - 0.02, 0, wide, height, '#4f3b28')
          const n = Math.round(wide / 0.15)
          for (let b = 0; b < n; b++)
            for (const s of [-1, 1])
              panel(
                k,
                ((b + 0.5) / n - 0.5) * wide,
                height / 2,
                s * 0.014,
                wide / n - 0.012,
                height,
                tints[(b * 5 + i * 3 + j) % tints.length]
              )
          for (const s of i === bays - 1 ? [-1, 1] : [-1])
            k.box((s * wide) / 2, height / 2, 0, 0.1, height + 0.06, 0.1, tints[1])
          k.box(0, height + 0.01, 0, wide, 0.04, 0.07, tints[0])
        })
      )
    }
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

/** Paving over the ground from corners [u, d], in pieces small enough to follow a slope. */
export function surface(k: Kit, ring: Vec2[], finish: string, y = 0.022) {
  const flat = ring.map(([u, d]) => new Vector2(u, -d))
  const piece = (a: Vector2, b: Vector2, c: Vector2, depth: number) => {
    const sides = [a.distanceTo(b), b.distanceTo(c), c.distanceTo(a)],
      long = Math.max(...sides)
    if (long > 3.5 && depth < 9) {
      const [p, q, r] = long === sides[0] ? [a, b, c] : long === sides[1] ? [b, c, a] : [c, a, b],
        m = p.clone().add(q).multiplyScalar(0.5)
      piece(p, m, r, depth + 1)
      piece(m, q, r, depth + 1)
      return
    }
    const down = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x) > 0
    const [p, q, r] = down ? [a, c, b] : [a, b, c]
    k.tri([p.x, y, p.y], [q.x, y, q.y], [r.x, y, r.y], finish)
  }
  terrain(k, () => {
    for (const [a, b, c] of ShapeUtils.triangulateShape(flat, [])) piece(flat[a], flat[b], flat[c], 0)
  })
}
