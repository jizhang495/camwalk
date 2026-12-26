import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { course, dressing } from './chapelCourtStone'
import {
  both,
  fill,
  light,
  pierced,
  pitch,
  prism,
  rake,
  toothing,
  type Light,
  type Line,
  type Point,
} from './selwynStone'

// Brickwork, stone windows, gables and chimneys of the Master's Lodge which
// George Gilbert Scott built for St John's College in 1863, and of its stables.
// Tints come from daylight photographs and are not measured colours.
export const lodgeRed = 'brick:#d6bcac'
export const lodgeBlue = 'matte:#6a5659'
export const lodgeTile = 'slate:#cbb39f'
export const crest = '#b5573a'
export const shaftRed = 'brick:#d8b1a0'
const iron = 'enamel:#2c3338'
const glass = 'leaded:#777378'

/** A stone window of up to four lights with pointed heads under a label. */
export type Window = {
  x: number
  lights: number
  sill: number
  head: number
  /** Width of a light. */
  wide?: number
  /** Height of a stone bar across the lights. */
  transom?: number
}
const mullion = 0.12
const outer = ({ lights, wide = 0.46 }: Window) => lights * wide + (lights - 1) * mullion + 0.42

/** The hole which the stonework fills. */
export const hole = (o: Window): Light => light(o.x, outer(o) - 0.06, o.sill - 0.12, o.head + 0.15, 0, 0)

export function stoneLights(k: Kit, o: Window) {
  const { x, lights: n, wide = 0.46, sill, head, transom } = o,
    w = outer(o),
    parts: Light[] = []
  for (let i = 0; i < n; i++) {
    const c = x + (i - (n - 1) / 2) * (wide + mullion),
      rise = wide * 0.62
    if (transom) parts.push(light(c, wide, sill, transom - 0.06, 0, 0.2, dressing))
    parts.push(light(c, wide, transom ? transom + 0.06 : sill, head - rise, rise, 0.2, dressing))
  }
  pierced(k, x - w / 2, x + w / 2, sill - 0.15, head + 0.18, dressing, parts, 0.025)
  for (const p of parts) fill(k, p, -0.17, glass)
  k.box(x, sill - 0.11, 0.06, w - 0.06, 0.1, 0.12, dressing, 0.2)
  k.box(x, head + 0.24, 0.06, w + 0.26, 0.1, 0.13, dressing)
  for (const s of both) {
    toothing(k, x + (s * w) / 2, s, sill - 0.1, head + 0.16, 0.012, dressing)
    k.box(x + s * (w / 2 + 0.09), head + 0.02, 0.055, 0.09, 0.36, 0.11, dressing)
  }
}

/**
 * Lozenges of blue headers between the limits left, right, bottom and top.
 * They stop short of the windows and at the slope of a gable.
 */
export function lozenges(
  k: Kit,
  [l, r, b, t]: number[],
  windows: Window[] = [],
  inside: (x: number, y: number) => boolean = () => true,
  [w, h]: Vec2 = [1.02, 1.5]
) {
  const gaps = windows.map((o) => [
    o.x - outer(o) / 2 - 0.24,
    o.x + outer(o) / 2 + 0.24,
    o.sill - 0.3,
    o.head + 0.42,
  ])
  const clear = (x: number, y: number) =>
    x > l + 0.06 &&
    x < r - 0.06 &&
    inside(x, y) &&
    !gaps.some(([a, c, d, e]) => x > a && x < c && y > d && y < e)
  const step = h / 8,
    reach = ((t - b) / h) * w,
    half = 0.038,
    z = 0.011
  for (const s of both)
    for (let c = l - (s > 0 ? Math.ceil(reach / w) * w : 0); c < r + (s > 0 ? 0 : reach + w); c += w) {
      const x = (y: number) => c + (s * (y - b) * w) / h
      let from: number | undefined
      for (let y = b; y <= t + step; y += step) {
        if (y <= t && clear(x(y), y)) from ??= y
        else if (from !== undefined) {
          const to = y - step
          if (to > from + 0.1) {
            k.tri([x(from) - half, from, z], [x(from) + half, from, z], [x(to) + half, to, z], lodgeBlue)
            k.tri([x(from) - half, from, z], [x(to) + half, to, z], [x(to) - half, to, z], lodgeBlue)
          }
          from = undefined
        }
      }
    }
}

export type Gable = { x: number; half: number; foot: number; apex: number }
/** Top of a wall with gables standing on it, from left to right. */
export function gabled(l: number, r: number, eave: number, gables: Gable[]): Vec2[] {
  const line: Vec2[] = [[l, eave]]
  for (const { x, half, apex } of gables)
    line.push([Math.max(l, x - half), eave], [x, apex], [Math.min(r, x + half), eave])
  line.push([r, eave])
  return line
}

/** Stone coping, kneelers and finial of a gable in the plane of its wall. */
export function copedGable(k: Kit, { x, half, foot, apex }: Gable, finial = 0.55, back = true) {
  for (const s of both) {
    rake(k, x + s * (half + 0.02), foot + 0.04, x, apex + 0.04, 0.17, -0.12, 0.4, dressing)
    k.box(x + s * (half - 0.02), foot - 0.08, -0.08, 0.34, 0.3, 0.42, dressing)
    // The face towards the roof.
    if (back) {
      const a: Point = [x + s * half, foot, -0.3],
        b: Point = [x, foot, -0.3],
        c: Point = [x, apex, -0.3]
      if (s > 0) k.tri(a, b, c, lodgeRed)
      else k.tri(b, a, c, lodgeRed)
    }
  }
  if (!finial) return
  k.box(x, apex + 0.16, -0.12, 0.26, 0.3, 0.3, dressing)
  prism(k, 4, x, -0.12, apex + 0.3, apex + 0.3 + finial, 0.12, 0.05, dressing, true)
}

/** Brick merlons with stone caps over a string course, on a wall whose own top is at Y. */
export function battlements(k: Kit, l: number, r: number, y: number, low = 8.2) {
  const n = Math.max(1, Math.round((r - l) / 1.12)),
    each = (r - l) / n
  course(k, l, r, low, dressing, 0.12, 0.16)
  k.box((l + r) / 2, y - 0.15, -0.17, r - l, 0.3, 0.32, lodgeRed)
  k.box((l + r) / 2, y + 0.03, -0.15, r - l, 0.07, 0.42, dressing)
  for (let i = 0; i < n; i++) {
    const x = l + (i + 0.5) * each
    k.box(x, y + 0.26, -0.15, 0.62, 0.42, 0.3, lodgeRed)
    k.box(x, y + 0.5, -0.15, 0.72, 0.09, 0.42, dressing)
  }
}

/** A group of eight-sided shafts on one stone base. The shafts share moulded bases and caps. */
export function chimneys(k: Kit, x: number, z: number, low: number, top: number, places: Vec2[], base = 1.5) {
  const r = 0.27,
    xs = places.map(([u]) => u),
    zs = places.map(([, v]) => v),
    w = Math.max(...xs) - Math.min(...xs) + 2 * r + 0.24,
    d = Math.max(...zs) - Math.min(...zs) + 2 * r + 0.24,
    cx = x + (Math.max(...xs) + Math.min(...xs)) / 2,
    cz = z + (Math.max(...zs) + Math.min(...zs)) / 2,
    shoulder = Math.max(low + 0.6, top - 3.4)
  k.box(cx, (low + shoulder) / 2, cz, w, shoulder - low, d, lodgeRed)
  for (const y of [shoulder - base * 0.45, shoulder - 0.04])
    k.box(cx, y, cz, w + 0.14, 0.14, d + 0.14, dressing)
  for (const [u, v] of places) {
    const [a, b] = [x + u, z + v]
    k.box(a, shoulder + 0.2, b, 2 * r + 0.1, 0.4, 2 * r + 0.1, dressing)
    prism(k, 8, a, b, shoulder + 0.4, shoulder + 0.55, r + 0.05, r, dressing)
    prism(k, 8, a, b, shoulder + 0.55, top - 0.62, r - 0.02, r - 0.02, shaftRed)
    for (const y of [top - 0.92, top - 0.62]) prism(k, 8, a, b, y, y + 0.1, r + 0.03, r + 0.03, dressing, true)
    prism(k, 8, a, b, top - 0.52, top - 0.3, r, r + 0.1, dressing)
    prism(k, 8, a, b, top - 0.3, top, r + 0.1, r + 0.08, dressing, true)
    prism(k, 8, a, b, top - 0.01, top + 0.012, r - 0.1, r - 0.1, '#221f1e', true)
  }
}
export const pair: Vec2[] = [
  [-0.36, 0],
  [0.36, 0],
]
export const row3: Vec2[] = [
  [-0.68, 0],
  [0, 0],
  [0.68, 0],
]
export const square: Vec2[] = [
  [-0.36, -0.36],
  [0.36, -0.36],
  [-0.36, 0.36],
  [0.36, 0.36],
]

/** Tiled planes, each given from its eave to its ridge. */
export function tiles(k: Kit, planes: Point[][], tint = lodgeTile) {
  for (const [a, b, c, d] of planes) pitch(k, a, b, c, d ?? c, tint)
}
/** Red ridge tiles. */
export function ridge(k: Kit, a: Point, b: Point) {
  const run = Math.hypot(b[0] - a[0], b[2] - a[2])
  k.at((a[0] + b[0]) / 2, a[1] + 0.03, (a[2] + b[2]) / 2, Math.atan2(a[2] - b[2], b[0] - a[0]), () =>
    k.box(0, 0, 0, run, 0.13, 0.2, crest)
  )
}

/** A pipe with a hopper on the face of a wall. */
export function pipe(k: Kit, x: number, low: number, high: number) {
  k.cyl(x, (low + high) / 2, 0.12, 0.055, 0.055, high - low, iron, 7)
  k.box(x, high, 0.13, 0.28, 0.32, 0.22, iron)
  for (let y = low + 1; y < high - 0.4; y += 1.9) k.box(x, y, 0.09, 0.18, 0.07, 0.17, iron)
}

/** Plinth with a stone splay. */
export function plinth(k: Kit, l: number, r: number, base: number) {
  k.box((l + r) / 2, (base + 0.42) / 2, 0.035, r - l, 0.42 - base, 0.07, lodgeRed)
  course(k, l, r, 0.47, dressing, 0.1, 0.12)
}

/** A brick wall with stone windows and blue lozenges. */
export function brickFace(
  k: Kit,
  l: number,
  r: number,
  low: number,
  top: Line,
  windows: Window[] = [],
  { others = [] as Light[], lines = true, from = 0.75, to = 8 } = {}
) {
  pierced(k, l, r, low, top, lodgeRed, [...windows.map(hole), ...others])
  for (const o of windows) stoneLights(k, o)
  if (!lines) return
  const height = (x: number) => {
    if (typeof top === 'number') return top
    for (let i = 1; i < top.length; i++) {
      const [a, p] = top[i - 1],
        [b, q] = top[i]
      if (x <= b && b > a) return p + ((q - p) * (x - a)) / (b - a)
    }
    return top[top.length - 1][1]
  }
  const taken = others.map(
    ({ x, w, sill, spring, rise }): Window => ({ x, lights: 1, wide: w - 0.3, sill, head: spring + rise })
  )
  lozenges(k, [l, r, Math.max(low, from), to], [...windows, ...taken], (x, y) => y < height(x) - 0.25)
}

/** A round window with four lobes in a stone ring. */
export function roundel(k: Kit, x: number, y: number, r: number) {
  const n = 20
  for (let i = 0; i < n; i++) {
    const [a, b] = [i, i + 1].map((j) => (2 * Math.PI * j) / n)
    k.tri(
      [x, y, 0.02],
      [x + (r - 0.08) * Math.cos(a), y + (r - 0.08) * Math.sin(a), 0.02],
      [x + (r - 0.08) * Math.cos(b), y + (r - 0.08) * Math.sin(b), 0.02],
      dressing
    )
    const m = (a + b) / 2
    k.box(
      x + r * Math.cos(m),
      y + r * Math.sin(m),
      0.03,
      (2 * Math.PI * r) / n + 0.03,
      0.18,
      0.1,
      dressing,
      0,
      0,
      m + Math.PI / 2
    )
  }
  for (let i = 0; i < 4; i++) {
    const a = (Math.PI / 2) * i + Math.PI / 4
    k.cyl(
      x + r * 0.38 * Math.cos(a),
      y + r * 0.38 * Math.sin(a),
      0.03,
      r * 0.3,
      r * 0.3,
      0.02,
      'glass:#2d343c',
      12,
      Math.PI / 2
    )
  }
  k.cyl(x, y, 0.031, r * 0.26, r * 0.26, 0.02, 'glass:#2d343c', 12, Math.PI / 2)
}
