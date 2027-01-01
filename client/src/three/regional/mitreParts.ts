import type { Vec2 } from '../../geo'
import { spray } from '../blocks/planting'
import type { Kit } from '../kit'
import { black, sides } from './bridgeLaneParts'
import { plate } from './magdaleneRiver'

// Pub fronts and street fittings of 17 to 20 Bridge Street. Painters work in
// the frame of a wall: X from its left end as seen from outside, Y above the
// foundation and +Z facing outdoors.
// https://www.geograph.org.uk/photo/7513190 (3 April 2023)
export const gilt = '#d8b15c',
  dark = 'enamel:#191b1b',
  green = 'enamel:#17352b'

/** Six-sided wall lantern on a scrolled bracket. */
export function lantern(k: Kit, x: number, y: number, out = 0.5, s = 1) {
  k.rod(x, y - 0.1, 0.02, x, y + 0.45 * s, out * 0.55, 0.018, black, 5)
  k.rod(x, y + 0.45 * s, out * 0.55, x, y + 0.42 * s, out, 0.018, black, 5)
  k.cyl(x, y + 0.1 * s, out, 0.17 * s, 0.1 * s, 0.4 * s, '!#e9dfc4', 6)
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3
    k.rod(
      x + 0.1 * s * Math.sin(a),
      y - 0.1 * s,
      out + 0.1 * s * Math.cos(a),
      x + 0.175 * s * Math.sin(a),
      y + 0.3 * s,
      out + 0.175 * s * Math.cos(a),
      0.011,
      black,
      4
    )
  }
  k.cyl(x, y + 0.38 * s, out, 0.04 * s, 0.21 * s, 0.16 * s, black, 6)
  k.cyl(x, y - 0.13 * s, out, 0.11 * s, 0.04 * s, 0.07 * s, black, 6)
}

/** Planted iron box on a window sill. */
export function windowBox(k: Kit, x: number, sill: number, w: number, tint = '#4d3a2c', seed = 0) {
  k.box(x, sill + 0.12, 0.17, w, 0.2, 0.2, tint)
  const n = Math.max(3, Math.round(w / 0.24))
  for (let i = 0; i < n; i++)
    spray(
      k,
      x + ((i + 0.5) / n - 0.5) * (w - 0.08),
      sill + 0.22 + ((i + seed) % 2) * 0.03,
      0.17,
      0.2 + ((i + seed) % 3) * 0.03
    )
}

/** Round basket of flowers on a bracket. */
export function basket(k: Kit, x: number, y: number, out = 0.42) {
  k.rod(x, y + 0.42, 0.02, x, y + 0.42, out + 0.04, 0.012, black, 4)
  k.rod(x, y + 0.42, out, x, y + 0.05, out, 0.008, black, 4)
  k.cyl(x, y - 0.06, out, 0.2, 0.08, 0.2, '#5b4431', 8)
  for (const [u, v] of [
    [0, 0],
    [0.12, 0.05],
    [-0.12, 0.05],
    [0.02, -0.1],
  ])
    spray(k, x + u, y + 0.05, out + v, 0.24)
}

/** Board hung from an iron arm, seen from both sides along the street. */
export function hangingSign(k: Kit, x: number, y: number, w: number, h: number, face: string, frame: string) {
  k.rod(x, y + h / 2 + 0.12, 0, x, y + h / 2 + 0.12, w + 0.32, 0.02, black, 5)
  k.rod(x, y + h / 2 - 0.25, 0.02, x, y + h / 2 + 0.12, w * 0.6, 0.012, black, 4)
  k.box(x, y, 0.26 + w / 2, 0.05, h, w, face)
  for (const s of sides) {
    k.box(x, y + (s * h) / 2, 0.26 + w / 2, 0.08, 0.06, w + 0.06, frame)
    k.box(x, y, 0.26 + w / 2 + (s * w) / 2, 0.08, h, 0.06, frame)
  }
}

/** White joinery with small panes: a wide light between two narrow ones. */
export function barWindow(k: Kit, x: number, sill: number, w: number, h: number, z = -0.12, clear = false) {
  const y = sill + h / 2,
    t = 0.08,
    white = '#efede6'
  if (clear) plate(k, rect(x - w / 2, sill, x + w / 2, sill + h), [], 'plateGlass:#859498', z + 0.005)
  else {
    k.box(x, y, z - 0.02, w, h, 0.02, 'shopWindow:#7a7468')
    k.box(x, y, z + 0.005, w, h, 0.012, 'plateGlass:#a1b7be')
  }
  for (const s of sides) {
    k.box(x + s * (w / 2 - t / 2), y, z + 0.03, t, h, 0.1, white)
    k.box(x + s * w * 0.17, y, z + 0.03, t, h, 0.09, white)
    k.box(x, y + s * (h / 2 - t / 2), z + 0.03, w, t, 0.1, white)
    if (!clear) k.box(x + s * w * 0.325, y, z + 0.02, 0.025, h, 0.03, white)
  }
  k.box(x, sill + h * 0.62, z + 0.028, w, 0.07, 0.08, white)
  if (!clear) {
    k.box(x, sill + h * 0.31, z + 0.02, w, 0.025, 0.03, white)
    k.box(x, sill + h * 0.81, z + 0.02, w, 0.025, 0.03, white)
    k.box(x, y, z + 0.02, 0.025, h, 0.03, white)
  }
  k.box(x, sill - 0.04, 0.02, w + 0.14, 0.08, 0.2, white)
}

/** Panelled pilaster with a bracket at its head. */
export function pilaster(k: Kit, x: number, low: number, high: number, w: number, tint: string, foot = 0.5) {
  k.box(x, (low + high) / 2, 0.05, w, high - low, 0.12, tint)
  k.box(x, low + foot / 2, 0.07, w + 0.08, foot, 0.16, tint)
  k.box(x, (low + foot + high) / 2 - 0.1, 0.115, w * 0.55, high - low - foot - 0.5, 0.02, tint)
  k.box(x, high - 0.1, 0.09, w + 0.1, 0.12, 0.2, tint)
  k.box(x, high + 0.12, 0.13, w * 0.8, 0.34, 0.26, tint)
}

export const rect = (l: number, b: number, r: number, t: number): Vec2[] => [
  [l, b],
  [r, b],
  [r, t],
  [l, t],
]
