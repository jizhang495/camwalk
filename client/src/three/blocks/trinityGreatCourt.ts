import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'

export const ketton = 'stone:#efdab5'
export const arris = 'stone:#fff4d8'
export const cill = 'stone:#c4b192'
export const lead = 'metal:#575453'

/** Preserve the short cants and returns that the general facade ring combines. */
export function face(k: Kit, a: Vec2, b: Vec2, paint: (w: number) => void) {
  const dx = b[0] - a[0],
    dz = b[1] - a[1]
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(-dz, dx), () => paint(Math.hypot(dx, dz)))
}

// Dressed jambs stand forward of the leaded panes. A pair of triangular
// spandrels to each light keeps the little shaped heads legible on foot.
export function lights(
  k: Kit,
  x: number,
  bottom: number,
  w: number,
  h: number,
  count: number,
  trim = ketton,
  transom = false
) {
  const y = bottom + h / 2,
    top = bottom + h
  const step = w / count
  panel(k, x, y, 0.052, w, h, 'leaded:#494b51')
  k.box(x, bottom - 0.045, 0.088, w + 0.24, 0.106, 0.254, trim, 0.135)
  k.box(x, top + 0.054, 0.096, w + 0.183, 0.117, 0.183, trim)
  if (transom) k.box(x, y + h * 0.134, 0.104, w, 0.077, 0.125, trim)
  else if (h > 1.16) panel(k, x, y + 0.047, 0.071, w, 0.032, '#9b9c95')
  for (let i = 0; i <= count; i++) {
    const u = x + step * (i - count / 2)
    const outside = i === 0 || i === count
    k.box(u, y, 0.089, outside ? 0.128 : 0.081, h, outside ? 0.172 : 0.133, trim)
    if (i === count) break
    const r = Math.min(0.155, step * 0.3)
    k.tri([u, top, 0.14], [u, top - r, 0.14], [u + r, top, 0.14], trim)
    k.tri([u + step, top, 0.14], [u + step - r, top, 0.14], [u + step, top - r, 0.14], trim)
  }
}

// The gate mouths are solid in the ground plan. Set the boards behind
// a moulded four-centred arch and keep all fittings within the threshold.
export function oakArch(k: Kit, x: number, radius: number, spring: number, rise: number, trim = ketton) {
  const timber = '#39261d'
  const post = Math.min(0.204, radius * 0.207)
  panel(k, x, (spring - 0.18) / 2, 0.057, radius * 2, spring + 0.18, timber)
  for (const sign of [-1, 1]) {
    k.box(x + sign * (radius + post / 2), (spring - 0.18) / 2, 0.079, post, spring + 0.18, 0.197, trim)
    k.box(x + sign * (radius + 0.031), spring / 2, 0.174, 0.049, spring, 0.052, cill)
    for (const y of [spring * 0.26, spring * 0.83])
      k.box(x + sign * radius * 0.634, y, 0.093, radius * 0.726, 0.073, 0.045, '#272623')
  }
  const boards = 2 * Math.ceil(radius / 0.205)
  for (let i = 1; i < boards; i++) {
    const u = (2 * i) / boards - 1
    const h = spring + rise * Math.sqrt(Math.max(0, (4 - (1 + Math.abs(u)) ** 2) / 3))
    panel(k, x + radius * u, h / 2, 0.072, u === 0 ? 0.043 : 0.014, h, '#211a16')
  }
  type Point = [number, number, number]
  const curve = (t: number, r: number, z: number): Point => [
    x + Math.sign(t) * (radius + r) * (Math.sqrt(4 - 3 * (1 - Math.abs(t)) ** 2) - 1),
    spring + (rise + r) * (1 - Math.abs(t)),
    z,
  ]
  const length = (p: Point, q: Point) => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2])
  let arc = 0
  for (let i = -6; i < 6; i++) {
    const a = i / 6,
      b = (i + 1) / 6
    k.tri([x, spring, 0.057], curve(b, 0, 0.057), curve(a, 0, 0.057), timber)
    const ring = (lo: number, hi: number, z: number, depth: number, colour: string) => {
      const p = curve(a, lo, z),
        q = curve(b, lo, z),
        r = curve(b, hi, depth),
        s = curve(a, hi, depth)
      if (lo === 0) {
        // Unroll the deep reveal along the arch, sharing UVs at each joint.
        const next = arc + (length(p, q) + length(s, r)) / 2
        const back: Vec2 = [0, arc],
          front: Vec2 = [length(q, r), next]
        k.tri(p, q, r, colour, [back, [0, next], front])
        k.tri(p, r, s, colour, [back, front, [length(p, s), arc]])
        arc = next
        return
      }
      k.tri(p, q, r, colour)
      k.tri(p, r, s, colour)
    }
    ring(0, 0.037, 0.057, 0.196, cill)
    ring(0.037, post, 0.196, 0.158, trim)
  }
  k.cyl(x + radius * 0.133, 1.125, 0.117, 0.063, 0.063, 0.077, 'metal:#b39057', 8, Math.PI / 2)
}

export function battlement(k: Kit, w: number, bottom: number, n: number, tint = ketton) {
  k.box(0, bottom + 0.177, -0.065, w, 0.417, 0.36, tint)
  k.box(0, bottom + 0.411, -0.065, w, 0.076, 0.418, cill)
  const pitch = w / n
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * pitch - w / 2
    k.box(x, bottom + 0.688, -0.063, pitch * 0.516, 0.489, 0.37, tint)
    k.box(x, bottom + 0.96, -0.063, pitch * 0.516 + 0.075, 0.08, 0.457, cill)
  }
}

// Flat faces preserve the breaks in light on a dressed octagonal shaft.
export function shaft(k: Kit, r: number, bottom: number, top: number, tint: string) {
  const half = r * Math.sin(Math.PI / 8),
    depth = r * Math.cos(Math.PI / 8)
  for (let i = 0; i < 8; i++)
    k.at(0, 0, 0, (i * Math.PI) / 4, () => {
      panel(k, 0, (top + bottom) / 2, depth, half * 2, top - bottom, tint)
      k.tri([0, top, 0], [-half, top, depth], [half, top, depth], tint)
      k.tri([0, bottom, 0], [half, bottom, depth], [-half, bottom, depth], tint)
    })
}

export function parapetRing(k: Kit, r: number, y: number, tint: string) {
  const apothem = r * Math.cos(Math.PI / 8)
  k.cyl(0, y, 0, r + 0.041, r + 0.11, 0.145, cill, 8, 0, Math.PI / 8)
  k.cyl(0, y + 0.225, 0, r + 0.047, r + 0.047, 0.311, tint, 8, 0, Math.PI / 8)
  for (let i = 0; i < 8; i++) {
    k.at(0, 0, 0, (i * Math.PI) / 4, () => {
      k.box(0, y + 0.594, apothem - 0.123, r * 0.425, 0.437, 0.354, tint)
    })
  }
}

// Restore a continuous pitch across the low eaves where the roof grid
// drops between successive dormers. The survey still shapes the rear.
export function slope(k: Kit, w: number, eaves: number, rise: number, run: number, colour: string) {
  const angle = Math.atan2(rise, run)
  k.box(0, eaves + rise / 2, -run / 2, w, 0.123, Math.hypot(rise, run), colour, angle)
  k.cyl(0, eaves + rise, -run, 0.114, 0.114, w, colour, 8, 0, 0, Math.PI / 2)
}

// Low flat caps on the Lodge and the steep garden slope behind the clock.
export function dormer(k: Kit, x: number, y: number, z: number, w: number, h: number, frame: string) {
  k.at(x, y, z, 0, () => {
    k.box(0, 0, -0.807, w + 0.21, h + 0.154, 1.614, frame)
    panel(k, 0, 0, 0.017, w, h, 'leaded:#5b6772')
    k.box(0, 0, 0.052, 0.071, h, 0.09, frame)
    k.box(0, h / 2 + 0.098, -0.81, w + 0.311, 0.099, 1.824, lead)
  })
}

export function chimney(k: Kit, x: number, z: number, base: number, height: number, flues: number) {
  const w = flues * 0.469 + 0.147
  const brick = 'stock:#b29674'
  k.box(x, base + height / 2, z, w, height, 0.842, brick)
  k.box(x, base + height - 0.096, z, w + 0.192, 0.212, 1.011, 'stock:#8f7b65')
  for (let i = 0; i < flues; i++) {
    const u = x + 0.469 * (i + 0.5 - flues / 2)
    k.cyl(u, base + height + 0.203, z, 0.112, 0.137, 0.411, brick, 7)
  }
}
