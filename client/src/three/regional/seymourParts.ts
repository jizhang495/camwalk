import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { face as flat, shaded, type Coat } from './homeFinish'
import type { P3 } from './placeParts'
import { panes, wall, type Gap } from './romseyLandmarkParts'
import { run } from './romseyShopParts'

// Low roofs that meet at hips and valleys, and their eaves and walls, for the care home, the health
// centre and the former hospice between Seymour Street and Mill Road. Plans are given as [u, d], see
// seymourPlan.ts.

export type Side = 's' | 'e' | 'n' | 'w'
/** Height at the edge of the roof, rise per metre from there, and another finish. */
export type Slope = [from: number, pitch: number, coat?: Coat]
export type Body = {
  u: Vec2
  d: Vec2
  /** Slopes by the edge where they begin. A side without one ends in a gable. */
  slopes: Partial<Record<Side, Slope>>
  /** Level top. */
  flat?: [y: number, coat: Coat]
}
type Plane = { a: number; b: number; c: number; coat: Coat; pitch: number; side?: Side; from: number }
type Half = [a: number, b: number, c: number]

function planes({ u, d, slopes, flat }: Body, coat: Coat): Plane[] {
  const out: Plane[] = []
  for (const [side, [from, pitch, own = coat]] of Object.entries(slopes) as [Side, Slope][]) {
    const [a, b] = { s: [0, 1], n: [0, -1], w: [1, 0], e: [-1, 0] }[side].map((n) => n * pitch),
      edge = { s: d[0], n: d[1], w: u[0], e: u[1] }[side]
    out.push({ a, b, c: from - (a + b) * edge, coat: own, pitch, side, from })
  }
  if (flat) out.push({ a: 0, b: 0, c: flat[0], coat: flat[1], pitch: 0, from: flat[0] })
  return out
}
/** The part of a convex outline where a·u + b·d + c is not negative. */
function clip(ring: Vec2[], [a, b, c]: Half): Vec2[] {
  const out: Vec2[] = []
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length],
      [s, t] = [a * p[0] + b * p[1] + c, a * q[0] + b * q[1] + c]
    if (s >= -1e-9) out.push(p)
    if ((s > 1e-9 && t < -1e-9) || (s < -1e-9 && t > 1e-9)) {
      const f = s / (s - t)
      out.push([p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f])
    }
  })
  return out
}
const area = (ring: Vec2[]) =>
  Math.abs(
    ring.reduce((sum, p, i) => {
      const q = ring[(i + 1) % ring.length]
      return sum + p[0] * q[1] - p[1] * q[0]
    }, 0)
  ) / 2
const box = ({ u, d }: Body): Half[] => [
  [1, 0, -u[0]],
  [-1, 0, u[1]],
  [0, 1, -d[0]],
  [0, -1, d[1]],
]
const over = (p: Plane, q: Plane, by: number): Half => [p.a - q.a, p.b - q.b, p.c - q.c - by]

/** Everything of several roofs that can be seen from above. Each is cut where another stands higher. */
export function roofs(k: Kit, bodies: Body[], coat: Coat) {
  const all = bodies.map((b) => planes(b, coat))
  bodies.forEach((body, i) => {
    const [[l, r], [n, f]] = [body.u, body.d]
    for (const plane of all[i]) {
      let ring: Vec2[] = [
        [l, n],
        [r, n],
        [r, f],
        [l, f],
      ]
      for (const other of all[i]) if (other !== plane) ring = clip(ring, over(other, plane, 0))
      let parts = area(ring) > 1e-3 ? [ring] : []
      bodies.forEach((other, j) => {
        if (j === i) return
        // Where two faces share a plane, the first one is drawn.
        const higher = [...box(other), ...all[j].map((q) => over(q, plane, j < i ? -1e-6 : 1e-6))]
        parts = parts.flatMap((part) => {
          const left: Vec2[][] = []
          let rest = part
          for (const half of higher) {
            const out = clip(rest, [-half[0], -half[1], -half[2]])
            if (area(out) > 1e-3) left.push(out)
            rest = clip(rest, half)
            if (area(rest) <= 1e-3)
              return left.length === 1 && area(part) - area(left[0]) < 1e-3 ? [part] : left
          }
          return left
        })
      })
      for (const part of parts) paint(k, part, plane)
    }
  })
}
function paint(k: Kit, ring: Vec2[], { a, b, c, coat, pitch, side, from }: Plane) {
  const long = Math.sqrt(1 + pitch * pitch)
  const points = ring.map(([u, d]): P3 => [u, a * u + b * d + c, -d])
  const coords = ring.map(([u, d], i): Vec2 => {
    if (!side) return [u, d]
    return [
      side === 's' ? u : side === 'n' ? -u : side === 'e' ? d : -d,
      ((points[i][1] - from) / pitch) * long,
    ]
  })
  const turn = points.reduce((s, p, i) => {
    const q = points[(i + 1) % points.length]
    return s + p[2] * q[0] - p[0] * q[2]
  }, 0)
  if (turn > 0) flat(k, points, coat, coords)
  else flat(k, points.reverse(), coat, coords.reverse())
}

/** Ends of a wall on one side of a plan, from its left end as seen from outside. */
const ends = (side: Side, at: number, [from, to]: Vec2): [Vec2, Vec2] =>
  ({
    s: [
      [from, at],
      [to, at],
    ],
    n: [
      [to, at],
      [from, at],
    ],
    e: [
      [at, from],
      [at, to],
    ],
    w: [
      [at, to],
      [at, from],
    ],
  })[side] as [Vec2, Vec2]
const along =
  (side: Side, [from, to]: Vec2) =>
  (p: number) =>
    side === 's' || side === 'e' ? p - from : to - p

export type Opening = Omit<Gap, 'x'> & { at: number }
export type Elevation = {
  foot: number
  /** Level top, or the line of a gable as [place, height] from its low end to its high one. */
  top: number | Vec2[]
  coat: Coat
  gaps?: Opening[]
}
/** A wall by its side, its place and its length. Openings stand at places along U or D. */
export function side(
  k: Kit,
  face: Side,
  at: number,
  span: Vec2,
  { foot, top, coat, gaps = [] }: Elevation,
  more?: (x: (place: number) => number, w: number) => void
) {
  const [a, b] = ends(face, at, span),
    x = along(face, span)
  wall(
    k,
    a,
    b,
    {
      foot,
      coat,
      gaps: gaps.map(({ at, ...g }) => ({ ...g, x: x(at) })),
      top:
        typeof top === 'number'
          ? top
          : () => {
              // Read from its right end, so that two heights at one place keep their order.
              const line = top.map(([p, y]): Vec2 => [x(p), y])
              return face === 's' || face === 'e' ? line.reverse() : line
            },
    },
    (w) => more?.(x, w)
  )
}

/** Walls of one building whose doors stand on the ground outside. */
export const sidesOf =
  (site: Feature): typeof side =>
  (k, face, at, span, elevation, more) => {
    const out = (p: number): Vec2 =>
      ({ s: [p, at - 0.35], n: [p, at + 0.35], e: [at + 0.35, p], w: [at - 0.35, p] })[face] as Vec2
    const gaps = elevation.gaps?.map((o) => {
      if (o.y > 0) return o
      const y = groundAt(k, site, out(o.at)) + 0.02
      return { ...o, y, h: o.h + o.y - y }
    })
    side(k, face, at, span, { ...elevation, gaps }, more)
  }

export type Eaves = { board: string; gutter: string; soffit?: string; over?: number; high?: number }
/** Board, gutter and soffit along the edge of a roof. */
export function eaves(
  k: Kit,
  face: Side,
  at: number,
  span: Vec2,
  y: number,
  { board, gutter, soffit = board, over = 0.3, high = 0.19 }: Eaves
) {
  const [a, b] = ends(face, at, span)
  run(k, a, b, (w) => {
    k.box(w / 2, y - high / 2 - 0.01, -0.014, w, high, 0.028, board)
    k.box(w / 2, y - high + 0.02, -over / 2 - 0.02, w, 0.02, over, soffit)
    if (gutter) k.box(w / 2, y - 0.05, 0.05, w, 0.09, 0.1, gutter)
  })
}
/** Sloping boards along both edges of a gable, from [place, height] to the ridge and down again. */
export function verge(k: Kit, face: Side, at: number, line: Vec2[], tint: string, high = 0.2, deep = 0.05) {
  const lo = Math.min(...line.map((p) => p[0])),
    hi = Math.max(...line.map((p) => p[0]))
  const [a, b] = ends(face, at, [lo, hi]),
    x = along(face, [lo, hi])
  run(k, a, b, () => {
    for (let i = 1; i < line.length; i++) {
      const [p, q] = [line[i - 1], line[i]].map(([s, y]): Vec2 => [x(s), y]).sort((m, n) => m[0] - n[0])
      const long = Math.hypot(q[0] - p[0], q[1] - p[1])
      k.box(
        (p[0] + q[0]) / 2,
        (p[1] + q[1]) / 2 - high / 2,
        deep / 2,
        long + 0.02,
        high,
        deep,
        tint,
        0,
        0,
        Math.atan2(q[1] - p[1], q[0] - p[0])
      )
    }
  })
}

/** Height of the ground at a place, above the floor. */
export const groundAt = (k: Kit, site: Feature, [u, d]: Vec2) =>
  k.scope === 'building' ? 0 : k.ground(u, -d) - foundationLevel(site)

export const white = '#e9e8e2',
  dark = 'glass:#323c44',
  blind = 'glass:#a9afad',
  curtain = 'glass:#8b8778'
/** Frame with tall lights side by side, and a rail across. */
export const lights = (cols: number, rail?: number, glass = dark, frame = white) =>
  panes({ cols: -cols, rails: rail ? [rail] : [], glass, frame, wide: 0.065 })

type Leaf = { paint?: string; glass?: string; frame?: string; leaves?: number; high?: number; solid?: boolean }
/** Door in a frame: glass between broad rails, or a flush leaf. */
export const door =
  ({ paint = white, glass = dark, frame = white, leaves = 1, high = 2.05, solid = false }: Leaf = {}) =>
  (k: Kit, o: Gap) => {
    panes({ frame, glass, wide: 0.055 })(k, o)
    const z = -(o.deep ?? 0.1),
      w = o.w - 0.1,
      one = w / leaves
    if (o.h > high + 0.12) k.box(o.x, o.y + high + 0.03, z + 0.04, w, 0.06, 0.06, frame)
    for (let i = 0; i < leaves; i++) {
      const x = o.x + ((i + 0.5) / leaves - 0.5) * w
      if (solid) k.box(x, o.y + high / 2, z + 0.035, one - 0.02, high, 0.04, paint)
      else {
        for (const s of [-1, 1])
          k.box(x + s * (one / 2 - 0.045), o.y + high / 2, z + 0.04, 0.08, high, 0.05, paint)
        for (const [y, h] of [
          [0.09, 0.18],
          [high * 0.48, 0.1],
          [high - 0.05, 0.1],
        ])
          k.box(x, o.y + y, z + 0.041, one - 0.1, h, 0.048, paint)
      }
      const pull = leaves > 1 && i % 2 === 0 ? 1 : -1
      k.box(x + pull * (one / 2 - 0.06), o.y + 1.02, z + 0.08, 0.03, 0.3, 0.05, 'metal:#a9acab')
    }
  }
/** Louvred door or vent. */
export const louvres =
  (paint = '#4a3f38') =>
  (k: Kit, o: Gap) => {
    const z = -(o.deep ?? 0.1)
    k.box(o.x, o.y + o.h / 2, z + 0.01, o.w, o.h, 0.02, '#2b2622')
    for (const s of [-1, 1])
      k.box(o.x + (s * (o.w - 0.06)) / 2, o.y + o.h / 2, z + 0.04, 0.06, o.h, 0.06, paint)
    const n = Math.round(o.h / 0.11)
    for (let i = 0; i < n; i++)
      k.box(o.x, o.y + ((i + 0.5) * o.h) / n, z + 0.045, o.w - 0.1, 0.085, 0.015, paint, -0.6)
  }
/** Downpipe from the gutter to the ground. */
export const downpipe = (k: Kit, x: number, foot: number, top: number, tint: string, out = 0.3) => {
  k.rod(x, foot, 0.07, x, top - 0.45, 0.07, 0.04, tint, 6)
  k.rod(x, top - 0.45, 0.07, x, top - 0.14, out, 0.04, tint, 6)
}
/** Brick a little darker, for soldier courses and plinths. */
export const deeper = (c: Coat) => shaded(c, 0.82)
