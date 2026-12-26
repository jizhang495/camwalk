import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import { terrain, type Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { dim, face, shaded, type Coat, type Point } from './homeFinish'
import { room, type Hole } from './homeFronts'
import { toWorld, type Frame } from './homePlan'
import { opening, wall, type Plot } from './millRoadWork'

// Windows under brick arches, curved parapets and painted joinery for the single
// buildings at the east end of Mill Road: 294 and 297 and Brookfields Hospital.

/** As onPlot, for the parts of one building that share a level of their own. */
export function plotAt(k: Kit, site: Feature, a: Vec2, b: Vec2, level: number, paint: (plot: Plot) => void) {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1])
  const frame: Frame = { x: a[0], z: a[1], dx: (b[0] - a[0]) / d, dz: (b[1] - a[1]) / d }
  const alone = k.scope === 'building'
  const plot: Plot = {
    k,
    frame,
    level,
    foot: (p, q) => (alone ? -0.12 : wallProfile(toWorld(frame, p), toWorld(frame, q), level, -0.12).base),
    floor: (u, v = -0.3) => (alone ? 0 : walkHeight(...toWorld(frame, [u, v])) - level),
  }
  k.at(a[0], alone ? 0 : level - foundationLevel(site), a[1], yawOf(a, b), () => paint(plot))
}

export type Light = {
  x: number
  w: number
  low: number
  top: number
  /** Rise of the brick arch. Without it the head is straight. */
  rise?: number
  /** Shares of the width. */
  lights?: number[]
  /** Heights of the transoms above the sill. */
  bars?: number[]
  /** Small panes in every light, over the last transom or in the whole window. */
  panes?: [across: number, up: number]
  deep?: number
  seed?: number
}
export const holeOf = ({ x, w, low, top, deep = 0.13 }: Light): Hole => opening(x, w, low, top, deep)

const curve = ({ x, w, top }: Light, rise: number) => {
  const r = (w * w) / (8 * rise) + rise / 2,
    half = Math.asin(Math.min(1, w / 2 / r))
  const at = (t: number, more = 0): Vec2 => [x + (r + more) * Math.sin(t), top - r + (r + more) * Math.cos(t)]
  return { at, half, r }
}

/** Brick arch over a square hole: the wall comes down to the curve, with a ring in another colour. */
export function archHead(k: Kit, light: Light, paint: Coat, ring: Coat, deep = 0.24, steps = 8) {
  const { x, w, top, rise = 0, deep: z = 0.13 } = light
  if (!rise) {
    // Flat head of bricks on end.
    const l = x - w / 2 - 0.08,
      r = x + w / 2 + 0.08
    const corners: Vec2[] = [
      [x - w / 2, top],
      [x + w / 2, top],
      [r, top + deep],
      [l, top + deep],
    ]
    face(
      k,
      corners.map(([a, b]): Point => [a, b, 0.012]),
      ring,
      corners.map(([a, b]): Vec2 => [b, a])
    )
    return
  }
  const { at, half, r } = curve(light, rise)
  for (let i = 0; i < steps; i++) {
    const a = (i / steps - 0.5) * 2 * half,
      b = ((i + 1) / steps - 0.5) * 2 * half
    const [p, q] = [at(a), at(b)]
    const corners: Vec2[] = [p, q]
    if (top - q[1] > 1e-4) corners.push([q[0], top])
    if (top - p[1] > 1e-4) corners.push([p[0], top])
    if (corners.length > 2)
      face(
        k,
        corners.map(([a, b]): Point => [a, b, 0]),
        paint,
        corners
      )
    face(
      k,
      [
        [q[0], q[1], 0],
        [p[0], p[1], 0],
        [p[0], p[1], -z],
        [q[0], q[1], -z],
      ],
      shaded(ring, 0.55),
      [
        [b * r, 0],
        [a * r, 0],
        [a * r, z],
        [b * r, z],
      ]
    )
    const [s, t] = [at(a, deep), at(b, deep)]
    face(
      k,
      [
        [p[0], p[1], 0.012],
        [q[0], q[1], 0.012],
        [t[0], t[1], 0.012],
        [s[0], s[1], 0.012],
      ],
      ring,
      [
        [0, a * r],
        [0, b * r],
        [deep, b * r],
        [deep, a * r],
      ]
    )
  }
}

/** Painted timber window with small panes in its upper part. */
export function joinery(k: Kit, light: Light, paint: string, f = 0.065) {
  const { x, w, low, top, rise = 0, lights = [1], bars = [], panes, deep = 0.13, seed = 0 } = light
  const h = top - low,
    y = low + h / 2,
    z = -deep
  k.box(x, y, z + 0.008, w, h, 0.016, room(seed + Math.floor(x * 3 + low)))
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - f / 2), y - rise / 2, z + 0.045, f, h - rise, 0.075, paint)
  k.box(x, low + f / 2, z + 0.05, w - 2 * f, f, 0.085, paint)
  if (rise) {
    const { at, half } = curve(light, rise)
    const n = rise > 0.3 ? 8 : 4
    for (let i = 0; i < n; i++) {
      const [p, q] = [at((i / n - 0.5) * 2 * half, -f / 2), at(((i + 1) / n - 0.5) * 2 * half, -f / 2)]
      const d = Math.hypot(q[0] - p[0], q[1] - p[1])
      k.box(
        (p[0] + q[0]) / 2,
        (p[1] + q[1]) / 2,
        z + 0.045,
        d + 0.02,
        f,
        0.075,
        paint,
        0,
        0,
        Math.atan2(q[1] - p[1], q[0] - p[0])
      )
    }
  } else k.box(x, top - f / 2, z + 0.045, w - 2 * f, f, 0.075, paint)
  for (const b of bars) k.box(x, low + b, z + 0.042, w - 2 * f, f, 0.07, paint)
  const from = low + (bars.at(-1) ?? 0),
    high = top - from
  const total = lights.reduce((s, n) => s + n, 0)
  let l = x - w / 2
  lights.forEach((n, i) => {
    const wide = (w * n) / total,
      // The curve is lower at the sides.
      drop = rise && lights.length > 1 ? rise * ((2 * (l + wide / 2 - x)) / w) ** 2 : 0
    if (i) k.box(l, y - drop / 3, z + 0.043, f, h - (2 * drop) / 3 - 0.02, 0.073, paint)
    if (panes) {
      const [across, up] = panes
      for (let j = 1; j < across; j++)
        k.box(l + (wide * j) / across, from + (high - drop) / 2, z + 0.026, 0.022, high - drop, 0.03, paint)
      for (let j = 1; j < up; j++)
        k.box(l + wide / 2, from + ((high - rise * 0.6) * j) / up, z + 0.0265, wide, 0.022, 0.03, paint)
    }
    l += wide
  })
}

/** Thin band standing out of a wall, in the space of the wall. */
export const band = (k: Kit, x0: number, x1: number, y: number, high: number, tint: string, out = 0.035) =>
  k.box((x0 + x1) / 2, y, out / 2 - 0.02, x1 - x0, high, out + 0.04, tint)

/** Coping along a stepped or curved top. */
export function coping(k: Kit, line: Vec2[], tint: string, wide = 0.34, high = 0.11, z = -0.12) {
  for (let i = 1; i < line.length; i++) {
    const [p, q] = [line[i - 1], line[i]]
    const d = Math.hypot(q[0] - p[0], q[1] - p[1])
    k.box(
      (p[0] + q[0]) / 2,
      (p[1] + q[1]) / 2 + high * 0.35,
      z,
      d + 0.05,
      high,
      wide,
      tint,
      0,
      0,
      Math.atan2(q[1] - p[1], q[0] - p[0])
    )
  }
}

/** Small gable in a parapet with hollow curved feet, from left to right. */
export function gablet(x: number, half: number, low: number, peak: number): Vec2[] {
  const h = peak - low
  const side = (s: number): Vec2[] => [
    [x + s * half, low],
    [x + s * half * 0.8, low + h * 0.05],
    [x + s * half * 0.64, low + h * 0.2],
    [x + s * half * 0.52, low + h * 0.4],
  ]
  return [...side(-1), [x, peak], ...side(1).reverse()]
}

/** Wall whose top follows a line with gablets. All its openings stay under the lowest point of the line. */
export function crestWall(
  plot: Plot,
  p: Vec2,
  q: Vec2,
  crest: Vec2[],
  paint: Coat,
  holes: Hole[],
  tint: string,
  dress: (w: number) => void
) {
  const { k } = plot
  const low = Math.min(...crest.map((c) => c[1]))
  wall(plot, {
    p,
    q,
    tops: low,
    holes,
    paint,
    dress: (w) => {
      strips(k, crest, low, 0, paint)
      coping(k, crest, tint)
      dress(w)
    },
  })
}
/** Fill between a level line and a curved one above it. */
export function strips(k: Kit, line: Vec2[], low: number, z: number, paint: Coat) {
  for (let i = 1; i < line.length; i++) {
    const [p, q] = [line[i - 1], line[i]]
    if (q[0] - p[0] < 1e-4 || Math.max(p[1], q[1]) - low < 1e-3) continue
    const corners: Vec2[] = [
      [p[0], low],
      [q[0], low],
      ...(q[1] - low > 1e-3 ? [q] : []),
      ...(p[1] - low > 1e-3 ? [p] : []),
    ]
    face(
      k,
      corners.map(([x, y]): Point => [x, y, z]),
      paint,
      corners
    )
  }
}

/** Board fence between two points of the plan, following the ground. */
export function boards(plot: Plot, a: Vec2, b: Vec2, high: number, tint: string, wide = 0.15) {
  const { k, floor } = plot
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    n = Math.max(1, Math.round(d / wide)),
    yaw = Math.atan2(b[1] - a[1], b[0] - a[0])
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n,
      u = a[0] + (b[0] - a[0]) * t,
      v = a[1] + (b[1] - a[1]) * t
    const y = floor(u, v)
    k.box(u, y + high / 2 - 0.03, -v, d / n - 0.012, high + 0.06, 0.022 + (i % 2) * 0.016, i % 3 ? tint : dim(tint, 0.88 + 0.05 * (i % 2)), 0, yaw)
  }
}

/** Toothed corner of brick in a second colour, on the side S of the line X. */
export function quoins(k: Kit, x: number, s: 1 | -1, low: number, top: number, paint: Coat, wide = 0.34) {
  const n = Math.max(1, Math.round((top - low) / 0.225)),
    h = (top - low) / n
  for (let i = 0; i < n; i++) {
    const w = i % 2 ? wide : wide * 0.68
    const [a, b] = s > 0 ? [x, x + w] : [x - w, x]
    face(
      k,
      [
        [a, low + i * h, 0.008],
        [b, low + i * h, 0.008],
        [b, low + (i + 1) * h, 0.008],
        [a, low + (i + 1) * h, 0.008],
      ],
      paint,
      [
        [a, low + i * h],
        [b, low + i * h],
        [b, low + (i + 1) * h],
        [a, low + (i + 1) * h],
      ]
    )
  }
}

/** Row of small brackets below an eaves board. */
export function dentils(k: Kit, x0: number, x1: number, y: number, high: number, tints: string[], step = 0.22) {
  const n = Math.max(1, Math.round((x1 - x0) / step)),
    d = (x1 - x0) / n
  for (let i = 0; i < n; i++)
    k.box(x0 + (i + 0.5) * d, y, 0.035, d * 0.52, high, 0.11, tints[i % tints.length])
}

/** Flat piece of lead or felt through points [u, v, y], drawn from above. */
export function cover(k: Kit, points: [number, number, number][], tint: string) {
  const at = ([u, v, y]: [number, number, number]): Point => [u, y, -v]
  for (let i = 2; i < points.length; i++) k.tri(at(points[0]), at(points[i - 1]), at(points[i]), tint)
}

/** Paving from a front out to the mapped footway, which covers its far edge. In the frame of the plot. */
export function forecourt(k: Kit, [u0, u1]: Vec2, [v0, v1]: Vec2, tint = 'flags:#c9c5bb') {
  if (k.scope === 'building') return
  const n = Math.max(1, Math.ceil((u1 - u0) / 1.5)),
    x = (i: number) => u0 + ((u1 - u0) * i) / n
  terrain(k, () => {
    for (let i = 0; i < n; i++)
      k.convexGround(
        [
          [x(i), -v1],
          [x(i), -v0],
          [x(i + 1), -v0],
          [x(i + 1), -v1],
        ],
        -0.034,
        tint
      )
  })
}
