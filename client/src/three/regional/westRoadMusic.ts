import type { Vec2 } from '../../geo'
import type { Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'

// Zinc, brick and joinery of the West Road Concert Hall. The brick and the
// zinc repeat the Pendlebury Library next door, which is the same building
// campaign. Photographs of 2000, 2003 and later agree on both.
export const brick = 'stock:#fff0c4',
  zinc = 'metal:#a3abae',
  cladding = 'matte:#8f979a',
  seam = 'matte:#7c8487',
  flat = 'matte:#6d6f6b',
  // The auditorium has a much paler roof than the ranges in the 2017 view.
  pale = 'matte:#c3c6c2',
  coping = 'matte:#b9bcb8',
  joinery = 'matte:#8d979f',
  blade = 'metal:#a9aeaf',
  glass = 'glass:#394a52',
  dark = 'matte:#33383a'

type Level = number | [left: number, right: number]
const ends = (l: Level): [number, number] => (typeof l === 'number' ? [l, l] : l)
type Plane = (u: number, v: number) => number

/** A roof over any convex outline. The plane gives its height at each point. */
export function lay(k: Kit, ring: Vec2[], plane: Plane, tint = zinc) {
  const at = ([u, v]: Vec2): Point => [u, plane(u, v), v]
  for (let i = 2; i < ring.length; i++) {
    const [a, b, c] = [ring[0], ring[i - 1], ring[i]]
    const up = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) > 0
    if (up) k.tri(at(a), at(b), at(c), tint)
    else k.tri(at(a), at(c), at(b), tint)
  }
}

/** Standing seams across a convex sheet, all parallel to one axis. */
export function seams(k: Kit, ring: Vec2[], plane: Plane, along: 'u' | 'v', step = 0.6) {
  const p = along === 'u' ? 0 : 1,
    q = 1 - p
  const side = ring.map((c) => c[q])
  const from = Math.min(...side),
    w = Math.max(...side) - from
  const n = Math.max(1, Math.round(w / step))
  for (let i = 0; i <= n; i++) {
    const t = from + w * Math.min(0.9995, Math.max(0.0005, i / n))
    const cut: number[] = []
    ring.forEach((a, j) => {
      const b = ring[(j + 1) % ring.length]
      if (a[q] <= t !== b[q] <= t) cut.push(a[p] + ((b[p] - a[p]) * (t - a[q])) / (b[q] - a[q]))
    })
    const lo = Math.min(...cut),
      hi = Math.max(...cut)
    if (cut.length < 2 || hi - lo < 0.15) continue
    const [a, b]: Vec2[] = p
      ? [
          [t, lo],
          [t, hi],
        ]
      : [
          [lo, t],
          [hi, t],
        ]
    k.rod(a[0], plane(...a) + 0.012, a[1], b[0], plane(...b) + 0.012, b[1], 0.018, seam, 4)
  }
}

export function sheeted(k: Kit, ring: Vec2[], plane: Plane, along: 'u' | 'v', step?: number) {
  lay(k, ring, plane)
  seams(k, ring, plane, along, step)
}

/** An upright face from a to b, left to right seen from outside. */
export function upright(k: Kit, a: Vec2, b: Vec2, low: Level, high: Level, tint = cladding, step = 0.6) {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [l0, l1] = ends(low),
    [h0, h1] = ends(high)
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
    k.tri([-w / 2, l0, 0], [w / 2, l1, 0], [w / 2, h1, 0], tint)
    k.tri([-w / 2, l0, 0], [w / 2, h1, 0], [-w / 2, h0, 0], tint)
    if (!step || tint === brick) return
    const n = Math.max(1, Math.round(w / step))
    for (let i = 0; i <= n; i++) {
      const t = i / n,
        y0 = l0 + (l1 - l0) * t,
        y1 = h0 + (h1 - h0) * t
      if (y1 - y0 > 0.1) k.box((t - 0.5) * w, (y0 + y1) / 2, 0.012, 0.024, y1 - y0, 0.026, seam)
    }
  })
}

/** Paint in the space of an upright face, X from its middle and +Z outdoors. */
export function facing(k: Kit, a: Vec2, b: Vec2, paint: (w: number) => void) {
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => paint(Math.hypot(b[0] - a[0], b[1] - a[1])))
}

export type Gap = { x: number; w: number }

/** Zinc cladding round a row of openings of one height. */
export function cladWall(
  k: Kit,
  w: number,
  [low, high]: [number, number],
  [sill, head]: [number, number],
  gaps: Gap[]
) {
  const strip = (l: number, r: number, a: number, b: number) => {
    k.box((l + r) / 2, (a + b) / 2, -0.03, r - l, b - a, 0.1, cladding)
    const n = Math.max(1, Math.round((r - l) / 0.61))
    for (let i = 0; i <= n; i++)
      k.box(l + ((r - l) * i) / n, (a + b) / 2, 0.026, 0.02, b - a - 0.01, 0.02, seam)
  }
  if (!gaps.length) return strip(-w / 2, w / 2, low, high)
  strip(-w / 2, w / 2, low, sill)
  strip(-w / 2, w / 2, head, high)
  let l = -w / 2
  for (const g of [...gaps].sort((a, b) => a.x - b.x)) {
    strip(l, g.x - g.w / 2, sill, head)
    l = g.x + g.w / 2
  }
  strip(l, w / 2, sill, head)
}

/** Broad upright blades, set at an angle in front of a deep window. */
export function bladedWindow(k: Kit, { x, w }: Gap, sill: number, head: number) {
  const h = head - sill,
    y = (sill + head) / 2
  k.box(x, y, -0.42, w, h, 0.05, glass)
  // Pale blinds fill the upper part in the undated view on the hall's own page.
  k.box(x, head - h * 0.31, -0.385, w - 0.1, h * 0.62, 0.02, '#c9cac3')
  for (const s of [-1, 1]) {
    k.box(x + (s * (w - 0.05)) / 2, y, -0.2, 0.05, h, 0.42, joinery)
    k.box(x, y + (s * (h - 0.05)) / 2, -0.2, w, 0.05, 0.42, joinery)
  }
  for (const t of [1 / 3, 2 / 3]) k.box(x + (t - 0.5) * w, y, -0.36, 0.06, h, 0.06, joinery)
  const n = Math.round(w / 0.2)
  for (let i = 0; i < n; i++)
    k.box(x + ((i + 0.5) / n - 0.5) * (w - 0.06), y, -0.09, 0.028, h - 0.04, 0.15, blade, 0, 0.55)
  k.box(x, y + 0.1, -0.09, w - 0.08, 0.03, 0.03, joinery)
  k.box(x, sill - 0.02, 0.03, w + 0.06, 0.05, 0.14, coping)
}

/** Grey horizontal blades over a plant opening in the zinc. */
export function plantLouvre(k: Kit, x: number, w: number, low: number, high: number) {
  k.box(x, (low + high) / 2, 0.02, w, high - low, 0.03, dark)
  for (const s of [-1, 1]) {
    k.box(x + (s * w) / 2, (low + high) / 2, 0.06, 0.08, high - low + 0.08, 0.14, joinery)
    k.box(x, (low + high) / 2 + (s * (high - low)) / 2, 0.06, w, 0.08, 0.14, joinery)
  }
  const n = Math.round((high - low) / 0.17)
  for (let i = 0; i < n; i++)
    k.box(x, low + ((i + 0.5) * (high - low)) / n, 0.07, w - 0.08, 0.02, 0.13, blade, 0.6)
}

/** A pair of flush grey doors, or one, under a thin zinc lintel. */
export function plainDoor(k: Kit, x: number, floor: number, w: number, h: number, leaves = 2) {
  k.box(x, floor + h / 2, 0.03, w, h, 0.08, joinery)
  k.box(x, floor + h * 0.76, 0.072, w - 0.06, 0.018, 0.006, dark)
  if (leaves > 1) k.box(x, floor + h * 0.38, 0.072, 0.018, h * 0.76, 0.006, dark)
  for (const s of [-1, 1]) k.box(x + (s * (w + 0.07)) / 2, floor + h / 2, 0.04, 0.07, h, 0.12, cladding)
  k.box(x, floor + h + 0.05, 0.05, w + 0.2, 0.1, 0.16, cladding)
  k.box(x, floor + 0.012, 0.12, w + 0.2, 0.05, 0.3, 'stone:#a8a297')
  for (const s of leaves > 1 ? [-1, 1] : [1])
    k.box(x + s * (leaves > 1 ? 0.13 : w / 2 - 0.13), floor + 1.05, 0.085, 0.04, 0.22, 0.05, 'metal:#c1c5c5')
}

/** A tall narrow light with a grey panel above the glass. */
export function narrowLight(k: Kit, x: number, sill: number, head: number, w = 0.75) {
  const split = sill + (head - sill) * 0.66
  k.box(x, (sill + head) / 2, -0.15, w, head - sill, 0.05, joinery)
  k.box(x, (sill + split) / 2 + 0.02, -0.115, w - 0.14, split - sill - 0.1, 0.04, glass)
  k.box(x, sill + 0.03, -0.05, w + 0.04, 0.06, 0.22, blade)
  for (const s of [-1, 1])
    k.box(x + s * (w / 2 - 0.035), (sill + head) / 2, -0.1, 0.07, head - sill, 0.1, blade)
}

/** A low row of small panes in one dark frame, set in the clerestory. */
export function clerestoryLights(k: Kit, x: number, sill: number, head: number, n: number, pitch: number) {
  const w = n * pitch,
    y = (sill + head) / 2,
    h = head - sill
  k.box(x, y, 0.015, w + 0.12, h + 0.12, 0.05, dark)
  for (let i = 0; i < n; i++) {
    const u = x + (i + 0.5) * pitch - w / 2
    k.box(u, y, 0.04, pitch - 0.1, h - 0.06, 0.03, glass)
  }
  k.box(x, sill - 0.07, 0.05, w + 0.2, 0.04, 0.12, blade)
}

/** One deep zinc fin on the slope. Its outer edge is a box post. */
export function fin(k: Kit, v: number, [u0, y0]: Vec2, [u1, y1]: Vec2, top: number) {
  const thick = 0.1
  // The level top meets the slope just under the upright band.
  const reach = u0 + ((u1 - u0) * (top - y0)) / (y1 - y0)
  for (const s of [-1, 1]) {
    const z = v + s * thick
    const [a, b, c]: Point[] = [
      [u0, y0 - 0.05, z],
      [reach, top, z],
      [u0, top, z],
    ]
    if (s * (u1 - u0) > 0) k.tri(a, b, c, cladding)
    else k.tri(a, c, b, cladding)
    // Its sheets run parallel to the slope.
    for (const t of [0.25, 0.5, 0.75])
      k.rod(u0, y0 + t * (top - y0), z, u0 + (reach - u0) * (1 - t), top, z, 0.014, seam, 4)
  }
  k.box((u0 + reach) / 2, top + 0.01, v, Math.abs(reach - u0), 0.05, 2 * thick + 0.06, zinc)
  k.box(u0, (y0 + top) / 2 - 0.02, v, 0.16, top - y0 + 0.08, 0.38, zinc)
  k.box(u0 + 0.09 * Math.sign(u0 - u1), (y0 + top) / 2, v, 0.02, top - y0 + 0.02, 0.025, seam)
}
