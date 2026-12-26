import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import type { Point } from '../blocks/botolphMasonry'
import { coat, face } from './homeFinish'
import { leaf } from './quaysideParts'

// Cromwell Court of Sidney Sussex College, flats of the 1980s over a row of shops.
// Two models share it: the shops with their arcade on King Street, and the ranges round
// two inner courts. Both take their levels from the shops.
export const brick = 'stock:#f1dcb8',
  white = '#eceae4',
  shade = '#d5d3cd',
  dark = 'enamel:#2b2d2f',
  lead = 'metal:#7b8287',
  slate = 'slate:#565655',
  glass = '#4d5a66'
const sides = [-1, 1]

type Eave = {
  /** Height of the edge of the roof. */
  y: number
  slope: number
}
/** Line across a roof. Only the part on the right is drawn, walking from the first point to the second. */
export type Cut = [Vec2, Vec2]
type Plane = { a: Vec2; dir: Vec2; inward: Vec2; y: number; slope: number }

const clip = (ring: Vec2[], f: (p: Vec2) => number) =>
  ring.flatMap((p, i): Vec2[] => {
    const q = ring[(i + 1) % ring.length],
      [s, t] = [f(p), f(q)],
      kept: Vec2[] = s >= -1e-9 ? [p] : []
    if (s * t < -1e-12) {
      const r = s / (s - t)
      kept.push([p[0] + r * (q[0] - p[0]), p[1] + r * (q[1] - p[1])])
    }
    return kept
  })
/** Offset of a convex outline that runs left to right as seen from outside. */
export const spread = (ring: Vec2[], by: number): Vec2[] =>
  ring.map((p, i) => {
    const o = ring[(i + ring.length - 1) % ring.length],
      q = ring[(i + 1) % ring.length]
    const n = (a: Vec2, b: Vec2): Vec2 => {
      const w = Math.hypot(b[0] - a[0], b[1] - a[1])
      return [-(b[1] - a[1]) / w, (b[0] - a[0]) / w]
    }
    const [s, t] = [n(o, p), n(p, q)],
      f = by / (1 + s[0] * t[0] + s[1] * t[1])
    return [p[0] + f * (s[0] + t[0]), p[1] + f * (s[1] + t[1])]
  })

/**
 * Hipped roof over a convex plan. Each side rises from its own edge, and the lowest of all
 * slopes is drawn. Ranges that run into each other form their valleys by crossing.
 */
export function hipped(
  k: Kit,
  ring: Vec2[],
  { y, slope }: Eave,
  { cut, lift = [] as number[], paint = slate }: { cut?: Cut; lift?: number[]; paint?: string } = {}
) {
  const planes = ring.map((a, i): Plane => {
    const b = ring[(i + 1) % ring.length],
      w = Math.hypot(b[0] - a[0], b[1] - a[1]),
      dir: Vec2 = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
    return { a, dir, inward: [dir[1], -dir[0]], y: y + (lift[i] ?? 0), slope }
  })
  const run = ({ a, inward }: Plane, [x, z]: Vec2) => (x - a[0]) * inward[0] + (z - a[1]) * inward[1],
    height = (p: Plane, at: Vec2) => p.y + p.slope * run(p, at)
  let area = ring
  if (cut) {
    const [[x, z], [u, v]] = cut
    area = clip(area, ([s, t]) => (u - x) * (t - z) - (v - z) * (s - x))
  }
  const tiles = coat(paint)
  for (const plane of planes) {
    let part = area
    for (const other of planes)
      if (other !== plane && part.length > 2) part = clip(part, (p) => height(other, p) - height(plane, p))
    if (part.length < 3) continue
    const { a, dir } = plane,
      up = Math.hypot(1, plane.slope)
    const points = part.map((p): Point => [p[0], height(plane, p), p[1]]),
      coords = part.map((p): Vec2 => [(p[0] - a[0]) * dir[0] + (p[1] - a[1]) * dir[1], run(plane, p) * up])
    // Anticlockwise from above.
    const turn = part.reduce((s, p, i) => {
      const q = part[(i + 1) % part.length]
      return s + p[1] * q[0] - p[0] * q[1]
    }, 0)
    if (turn > 0) face(k, points, tiles, coords)
    else face(k, points.reverse(), tiles, coords.reverse())
  }
}

/** White board, gutter and soffit along one edge of a roof. Out is the overhang. */
export function eave(k: Kit, a: Vec2, b: Vec2, y: number, out: number) {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
    k.box(0, y - 0.12, -0.03, w, 0.2, 0.06, white)
    k.box(0, y - 0.03, 0.045, w + 0.1, 0.09, 0.1, dark)
    if (out > 0.05) k.box(0, y - 0.2, -out / 2 - 0.02, w - 0.02, 0.03, out, shade)
  })
}

/** White window of two or more lights in an opening, its middle at x. */
export function casement(
  k: Kit,
  x: number,
  sill: number,
  head: number,
  w: number,
  lights = 2,
  { z = -0.1, ledge = true } = {}
) {
  const each = (w - 0.02) / lights,
    y = (sill + head) / 2
  for (let i = 0; i < lights; i++)
    leaf(k, x + (i - (lights - 1) / 2) * each, y, z, each, head - sill, 1, 1, white, 0.075)
  if (ledge) k.box(x, sill - 0.035, z + 0.13, w + 0.12, 0.06, 0.24, white)
}
/** Black pipe with a shoe. */
export function drain(k: Kit, x: number, low: number, high: number, z = 0.09) {
  k.box(x, (low + high) / 2, z, 0.085, high - low, 0.085, dark)
  for (const y of [low + 0.4, (low + high) / 2, high - 0.4]) k.box(x, y, z - 0.03, 0.14, 0.05, 0.1, dark)
}

/** Levels and overhang of the roofs over three storeys. */
export const main = { y: 8.42, slope: 0.35, over: 0.5 }
/** Walls of the ranges: over the shops, to the west, between the courts and at the back. */
const ranges: Vec2[][] = [
  [
    [516.7, -376.67],
    [555.95, -377.93],
    [556.2, -384.1],
    [516.95, -382.9],
  ],
  [
    [516.7, -376.67],
    [524, -376.9],
    [525.6, -401],
    [517.9, -402.2],
  ],
  [
    [532.95, -379.2],
    [539.2, -379.4],
    [540.55, -394],
    [533.85, -394.9],
  ],
  [
    [517.35, -394.8],
    [557.5, -388],
    [557.7, -396.1],
    [517.9, -402.2],
  ],
]
/** Roofs on one side of the wall between the two models. Ranges in one plane lie a few millimetres apart. */
export function roofs(k: Kit, cut: Cut) {
  ranges.forEach((ring, i) =>
    hipped(k, spread(ring, main.over), { y: main.y + (i === 1 ? 0.006 : 0), slope: main.slope }, { cut })
  )
}
export const frontEaves = spread(ranges[0], main.over)
export const backEaves = spread(ranges[3], main.over)
export { sides }
