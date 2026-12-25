import type { Feature, Vec2 } from '../../geo'
import { elevation, panel, sheet, stroke, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { archRing } from './jesusLaneHouses'

// Stone courses, leaded windows and plan work shared by the Unitarian Church
// and its hall. The brick is a muted red brown with pale joints. The stock
// scan carries that better than the red one. Tints were matched to renders.
export const churchBrick = 'stock:#aa9592',
  gauged = 'stock:#b1928d',
  ashlar = 'portland:#c2baa6',
  weathered = 'portland:#ada591',
  plinthStone = 'portland:#b4ab95',
  joint = 'portland:#6e6350',
  white = '#eceae2',
  whiteShade = '#d5d2c8',
  churchSlate = 'slate:#8b8c90',
  lead = 'metal:#a3a9ab',
  iron = 'metal:#2c2b29',
  cames = '#23282b',
  pane = 'glass:#3a434a'
export const both = [-1, 1]

/** Move every wall of a ring outwards, or inwards for a negative distance. */
export function offsetRing(points: Vec2[], out: number): Vec2[] {
  const n = points.length
  const unit = (a: Vec2, b: Vec2): Vec2 => {
    const w = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
  }
  return points.map((p, i): Vec2 => {
    const u = unit(points[(i + n - 1) % n], p),
      v = unit(p, points[(i + 1) % n])
    const share = out / (1 + u[0] * v[0] + u[1] * v[1])
    return [p[0] - share * (u[1] + v[1]), p[1] + share * (u[0] + v[0])]
  })
}

/** How far a course that stands out by 1 m has to run past each end of its wall. */
export function returns(ring: Vec2[], i: number): [number, number] {
  const n = ring.length
  const turn = (j: number) => {
    const [a, b, c] = [ring[(j + n - 1) % n], ring[j % n], ring[(j + 1) % n]]
    const u = Math.atan2(b[1] - a[1], b[0] - a[0]),
      v = Math.atan2(c[1] - b[1], c[0] - b[0])
    // The rings run anticlockwise from above, so a convex corner turns to negative angles.
    const d = Math.atan2(Math.sin(u - v), Math.cos(u - v))
    return Math.tan(d / 2)
  }
  return [turn(i), turn(i + 1)]
}

export type Course = [low: number, high: number, out: number, tint: string]
/** Level courses along a whole wall, mitred by running past its corners. */
export function courses(k: Kit, w: number, [l, r]: [number, number], list: Course[], back = 0.12) {
  for (const [low, high, out, tint] of list)
    k.box(
      ((r - l) * out) / 2,
      (low + high) / 2,
      (out - back) / 2,
      w + (l + r) * out,
      high - low,
      out + back,
      tint
    )
}

/** Small white blocks under a cornice. */
export function dentils(k: Kit, from: number, to: number, y: number, z: number, step = 0.2) {
  const n = Math.max(1, Math.round((to - from) / step))
  for (let i = 0; i < n; i++) k.box(from + ((i + 0.5) * (to - from)) / n, y, z, step * 0.52, 0.12, 0.12, white)
}

/** Every wall of a ring in wall space, with its foot on the sloping ground. */
export function ringWalls(
  k: Kit,
  site: Feature,
  ring: Vec2[],
  paint: (i: number, w: number, base: number, grade: (x: number) => number) => void
) {
  ring.forEach((a, i) =>
    elevation(k, site, a, ring[(i + 1) % ring.length], (w, base, grade) => paint(i, w, base, grade))
  )
}

/** Lead lines across a square light. */
export function leading(k: Kit, x: number, low: number, high: number, w: number, z: number) {
  const across = Math.max(1, Math.round(w / 0.2)),
    up = Math.max(1, Math.round((high - low) / 0.27))
  for (let i = 1; i < across; i++)
    panel(k, x + (i / across - 0.5) * w, (low + high) / 2, z, 0.013, high - low, cames)
  for (let j = 1; j < up; j++) panel(k, x, low + (j / up) * (high - low), z, w, 0.013, cames)
}

/** Close the corners between a square hole and the ellipse inside it, and line the curve. */
export function ovalFill(
  k: Kit,
  x: number,
  y: number,
  a: number,
  b: number,
  depth: number,
  tint: string,
  lining: string,
  upperOnly = false,
  z = 0
) {
  const n = 9
  for (const s of both)
    for (const t of upperOnly ? [1] : both)
      for (let i = 1; i <= n; i++) {
        const [p, q] = [i - 1, i].map((j): Vec2 => {
          const e = (j * Math.PI) / 2 / n
          return [x + s * a * Math.cos(e), y + t * b * Math.sin(e)]
        })
        const edge = y + t * b
        const f: Point[] = [
          [p[0], p[1], z],
          [p[0], edge, z],
          [q[0], edge, z],
          [q[0], q[1], z],
        ]
        let g: Point[] = [f[3], f[0], [p[0], p[1], z - depth], [q[0], q[1], z - depth]]
        if (s * t < 0) {
          f.reverse()
          g = [g[1], g[0], g[3], g[2]]
        }
        k.tri(f[0], f[1], f[2], tint)
        k.tri(f[0], f[2], f[3], tint)
        sheet(k, g[0], g[1], g[2], g[3], lining, 0.85, 0.55)
      }
}

/** Glass in half an ellipse, or in a whole one. */
export function curvedPane(k: Kit, x: number, y: number, a: number, b: number, z: number, whole = false) {
  const n = 14
  const at = (i: number): Point => [x + a * Math.cos((i * Math.PI) / n), y + b * Math.sin((i * Math.PI) / n), z]
  for (let i = 0; i < (whole ? 2 * n : n); i++) k.tri([x, y, z], at(i), at(i + 1), pane)
}

/**
 * Tall round-headed window with one concentric arch inside the other, white
 * bars and leaded lights. `rails` are the heights of the cross bars.
 */
export function archedWindow(
  k: Kit,
  { x, w, sill, head, depth }: Opening,
  rails: number[],
  { brick = churchBrick, ring = 0.3, inner = 0.5 }: { brick?: string; ring?: number; inner?: number } = {}
) {
  const a = w / 2,
    spring = head - a,
    z = -depth,
    front = z + 0.075,
    m = inner * a
  ovalFill(k, x, spring, a, a, depth, brick, brick, true)
  if (ring) archRing(k, x, spring, a, a, ring, 0.005, gauged)
  panel(k, x, (sill + spring) / 2, z, w, spring - sill, pane, 1, 0.85)
  curvedPane(k, x, spring, a, a, z)
  leading(k, x, sill, spring, w - 0.16, z + 0.006)
  // Lead rays between the two arches, and upright leads in the inner head.
  for (let i = 1; i < 10; i++) {
    const t = (i * Math.PI) / 10
    const [c, s] = [Math.cos(t), Math.sin(t)]
    stroke(k, x + m * c, spring + m * s, x + (a - 0.08) * c, spring + (a - 0.08) * s, z + 0.006, 0.013, cames)
  }
  for (const u of [-0.5, 0, 0.5]) {
    const h = m * Math.sqrt(1 - u * u)
    panel(k, x + u * m, spring + h / 2, z + 0.006, 0.013, h, cames)
  }
  for (const s of both) {
    k.box(x + s * (a - 0.045), (sill + spring) / 2, z + 0.045, 0.09, spring - sill, 0.09, white)
    k.box(x + s * m, (sill + spring) / 2, z + 0.04, 0.07, spring - sill, 0.08, white)
  }
  archRing(k, x, spring, a - 0.09, a - 0.09, 0.09, front + 0.012, white)
  archRing(k, x, spring, m - 0.035, m - 0.035, 0.07, front + 0.004, white)
  k.box(x, spring + (m + a) / 2, z + 0.04, 0.055, a - m, 0.08, white)
  for (const y of [spring, ...rails]) k.box(x, y, z + 0.036, w - 0.1, 0.062, 0.072, white)
  k.box(x, sill + 0.05, z + 0.045, w, 0.1, 0.09, white)
  k.box(x, sill - 0.045, 0.05 - depth / 2, w + 0.16, 0.09, 0.14 + depth, white)
}

/** Tall square window with leaded lights and white cross bars. */
export function leadedSash(k: Kit, { x, w, sill, head, depth }: Opening, rails: number[]) {
  const z = -depth,
    y = (sill + head) / 2,
    h = head - sill
  panel(k, x, y, z, w, h, pane, 1, 0.8)
  leading(k, x, sill, head, w - 0.14, z + 0.006)
  for (const s of both) {
    k.box(x + s * (w / 2 - 0.045), y, z + 0.045, 0.09, h, 0.09, white)
    k.box(x, y + s * (h / 2 - 0.045), z + 0.045, w, 0.09, 0.09, white)
  }
  for (const r of rails) k.box(x, r, z + 0.04, w - 0.1, 0.062, 0.08, white)
  k.box(x, sill - 0.045, 0.05 - depth / 2, w + 0.16, 0.09, 0.14 + depth, white)
}

/** Rusticated pier: stone courses with open joints between them. */
export function rusticated(
  k: Kit,
  x: number,
  w: number,
  low: number,
  high: number,
  out: number,
  tint = ashlar,
  step = 0.37
) {
  const n = Math.round((high - low) / step),
    h = (high - low) / n
  k.box(x, (low + high) / 2, out / 2 - 0.045, w - 0.02, high - low, out + 0.03, joint)
  for (let i = 0; i < n; i++) k.box(x, low + (i + 0.5) * h, out / 2 - 0.03, w, h - 0.026, out + 0.06, tint)
}

/** Keystone that widens from the crown of an opening to the course above it. */
export function keystone(
  k: Kit,
  x: number,
  low: number,
  high: number,
  narrow: number,
  wide: number,
  out: number,
  tint = ashlar
) {
  const at = (u: number, y: number, z: number): Point => [x + u, y, z]
  const [a, b, c, d] = [
    at(-narrow / 2, low, out),
    at(narrow / 2, low, out),
    at(wide / 2, high, out),
    at(-wide / 2, high, out),
  ]
  sheet(k, a, b, c, d, tint)
  const back = ([u, y]: Point): Point => [u, y, -0.02]
  sheet(k, back(a), a, d, back(d), tint, 0.86)
  sheet(k, b, back(b), back(c), c, tint, 0.86)
  sheet(k, back(a), back(b), b, a, tint, 0.6)
}

/** Iron pipe with a square head, brackets and a shoe. */
export function downpipe(k: Kit, x: number, low: number, high: number, z = 0.12, r = 0.048) {
  k.cyl(x, (low + high) / 2, z, r, r, high - low, iron, 8)
  k.box(x, high + 0.1, z, 0.26, 0.24, 0.2, iron)
  k.box(x, high + 0.23, z, 0.32, 0.04, 0.25, iron)
  for (let y = low + 0.3; y < high; y += 1.8) k.box(x, y, z - 0.02, 0.17, 0.07, 0.13, iron)
}
