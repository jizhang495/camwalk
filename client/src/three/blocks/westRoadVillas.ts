import type { Kit } from '../kit'
import { chimneyPot, panel, stroke, trim, type Point } from './botolphMasonry'

export const pitch = 'slate:#81878d'
export const gutter = 'metal:#424444'

// Sliding sashes, casements and French windows in the three villas. The
// head of an opening can carry a transom in place of the top glazing bar.
export function light(
  k: Kit,
  x: number,
  sill: number,
  head: number,
  w: number,
  across: number,
  down: number,
  transom: number,
  paint = trim
) {
  const h = head - sill,
    y = (head + sill) / 2
  k.box(x, y, 0.014, w + 0.051, h + 0.048, 0.046, '#51493e')
  panel(k, x, y, 0.041, w, h, paint)
  panel(k, x, y, 0.048, w - 0.116, h - 0.124, 'glass:#3f4953', 0.98, 0.54)
  for (let i = 1; i < across; i++)
    panel(k, x + (i / across - 0.5) * (w - 0.116), y, 0.059, across === 2 ? 0.055 : 0.026, h - 0.104, paint)
  for (let i = 1; i < down; i++) {
    const v = sill + 0.062 + (i * (h - 0.124)) / down
    if (i === transom) k.box(x, v, 0.07, w - 0.089, 0.068, 0.068, paint)
    else panel(k, x, v, 0.069, w - 0.089, 0.025, paint)
  }
  k.box(x, sill - 0.047, 0.061, w + 0.15, 0.086, 0.183, 'stone:#d4cebc')
}

export function shutters(
  k: Kit,
  x: number,
  sill: number,
  head: number,
  distance: number,
  w: number,
  paint: string
) {
  const h = head - sill
  for (const side of [-1, 1]) {
    const u = x + side * (distance + w / 2)
    k.box(u, sill + h / 2, 0.057, w, h, 0.093, paint)
    panel(k, u, sill + h / 2, 0.109, w - 0.082, h - 0.09, paint, 0.62, 0.8)
    for (let i = 1; i < 12; i++)
      panel(k, u, sill + (h * i) / 12, 0.114, w - 0.08, i === 6 ? 0.06 : 0.018, paint, 1.39)
    for (const v of [sill + 0.16, head - 0.16]) panel(k, u - side * w * 0.243, v, 0.12, w * 0.63, 0.032, gutter)
  }
}

// A half-round fanlight over the door or either half of a double sash.
export function fan(k: Kit, x: number, spring: number, radius: number, paint: string, bars = true) {
  const point = (i: number, r: number, z: number): Point => [
    x + r * Math.cos((i * Math.PI) / 12),
    spring + r * Math.sin((i * Math.PI) / 12),
    z,
  ]
  for (let i = 0; i < 12; i++) {
    k.tri(
      [x, spring, 0.04],
      point(i, radius, 0.04),
      point(i + 1, radius, 0.04),
      bars ? 'glass:#3f4953' : '#463928'
    )
    for (const r of bars ? [radius, radius * 0.58] : [radius]) {
      const [u, y] = point(i, r, 0),
        [v, h] = point(i + 1, r, 0)
      stroke(k, u, y, v, h, 0.055, r === radius ? (bars ? 0.09 : 0.22) : 0.033, paint)
    }
    if (bars && i > 0 && i % 2 === 0) {
      const [u, y] = point(i, radius, 0)
      stroke(k, x, spring, u, y, 0.064, 0.036, paint)
    }
  }
}

export function door(k: Kit, x: number, sill: number, w: number, paint: string, threshold = true) {
  const y = 1.119 + sill
  k.box(x, y, 0.016, w + 0.22, 2.33, 0.074, trim)
  k.box(x, y, 0.068, w, 2.23, 0.066, paint)
  for (const dx of [-w / 4, w / 4]) {
    for (const v of [y - 0.51, y + 0.31]) panel(k, x + dx, v, 0.108, w * 0.382, 0.648, paint, 0.68, 0.45)
    panel(k, x + dx, y + 0.853, 0.11, w * 0.386, 0.297, 'glass:#414849')
  }
  k.box(x + w * 0.33, y - 0.141, 0.127, 0.127, 0.058, 0.086, 'metal:#af9655')
  if (threshold) k.box(x, sill - 0.172, 0.091, w + 0.37, 0.372, 0.277, 'stone:#c5bbaa')
}

export function range(k: Kit, x: number, z: number, u: number, v: number, h: number, brick: string) {
  k.box((x + u) / 2, (h - 0.76) / 2, (z + v) / 2, u - x, h + 0.76, v - z, brick)
}

// Equal pitches on each return. Surveyed heights and ridge directions
// differ between the main house, servants' range and short rear wings.
export function hip(
  k: Kit,
  x: number,
  z: number,
  u: number,
  v: number,
  eaves: number,
  ridge: number,
  fascia = gutter,
  tile = pitch
) {
  const w = u - x,
    d = v - z
  if (d > w) {
    k.at(u, 0, v, Math.PI / 2, () => hip(k, 0, -w, d, 0, eaves, ridge, fascia, tile))
    return
  }
  const a: Point = [x, eaves, v],
    b: Point = [u, eaves, v],
    c: Point = [u, eaves, z],
    f: Point = [x, eaves, z]
  const g: Point = [x + d / 2, ridge, (z + v) / 2],
    j: Point = [u - d / 2, ridge, (z + v) / 2]
  k.tri(a, b, g, tile)
  k.tri(c, f, j, tile)
  k.tri(b, c, j, tile)
  k.tri(f, a, g, tile)
  if (w > d) {
    k.tri(g, b, j, tile)
    k.tri(j, f, g, tile)
    k.box((x + u) / 2, ridge, (z + v) / 2, w - d, 0.07, 0.126, 'metal:#82888a')
  }
  k.box((x + u) / 2, eaves - 0.061, (z + v) / 2, w, 0.124, d, fascia)
}

export function stack(k: Kit, x: number, z: number, base: number, top: number, pots: number, stock: string) {
  const w = 0.26 + pots * 0.407
  k.box(x, (top + base) / 2, z, w, top - base, 0.63, stock)
  k.box(x, top - 0.14, z, w + 0.111, 0.097, 0.73, stock)
  k.box(x, top, z, w + 0.18, 0.111, 0.81, 'stone:#afa18c')
  for (let i = 0; i < pots; i++) chimneyPot(k, x + 0.407 * (i - (pots - 1) / 2), top + 0.054, z)
}
