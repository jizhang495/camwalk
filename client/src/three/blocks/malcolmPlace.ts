import type { Kit } from '../kit'
import { panel } from '../wallPanel'

// Ivor Smith's stepped terraces and the paved podium have the same stock
// brick, flush concrete lintels, green metalwork and narrow white fascias.
export const buff = 'stock:#cdb997'
export const cap = 'portland:#c7c1b2'
export const rail = 'metal:#167158'
export const white = '#e7e6dd'
export const deck = 3.1

export function guard(k: Kit, x: number, w: number, height: number, z: number) {
  k.box(x, height, z, w, 0.055, 0.055, rail)
  const posts = Math.ceil(w / 2.2)
  for (let i = 0; i <= posts; i++) {
    const u = x + (i / posts - 0.5) * w
    if (height > 5) panel(k, u, height - 0.17, z, 0.042, 0.34, rail)
    else k.box(u, height - 0.17, z, 0.042, 0.34, 0.042, rail)
  }
}

// The recess behind the grille stops well inside the mapped wall. Some
// western bays were enclosed for storage (17/1107/FUL, sections 1 and 8).
export function undercroft(
  k: Kit,
  x: number,
  w: number,
  foot: number,
  closed = false,
  top = 2.34,
  through = false
) {
  const h = top - foot,
    y = (foot + top) / 2
  const iron = 'metal:#244238'
  k.box(x, top + 0.105, -0.265, w + 0.26, 0.21, 0.6, cap)
  k.box(x, foot, -0.32, w, 0.16, 0.7, '#595853')
  for (const s of [-1, 1]) k.box(x + s * (w / 2 + 0.055), y, -0.23, 0.11, h, 0.54, buff)
  if (!through) panel(k, x, y, -0.49, w, h, closed ? '#19513e' : '#171c1d')
  else if (top > 2.34) panel(k, x, (top + 2.34) / 2, -0.46, w, top - 2.34, '#202423')
  const gate = Math.min(top, 2.34)
  const centre = (gate + foot) / 2
  const count = Math.round(w / (closed ? 0.24 : 0.16))
  for (let i = 1; i < count; i++) {
    const u = x + (i / count - 0.5) * w
    if (closed) panel(k, u, y, -0.475, 0.015, h, '#113f30')
    else if (through) k.box(u, centre, -0.068, 0.028, gate - foot, 0.032, iron)
    else panel(k, u, centre, -0.061, 0.028, gate - foot, iron)
  }
  for (const u of [x - w / 2, x, x + w / 2]) k.box(u, centre, -0.05, 0.064, gate - foot, 0.085, rail)
  for (const v of [0.18, 1.07, gate - 0.16]) k.box(x, v, -0.063, w, 0.058, 0.048, rail)
  k.box(x - 0.08, 1.02, 0.009, 0.22, 0.19, 0.06, iron)
  k.box(x - 0.12, 1.05, 0.052, 0.09, 0.028, 0.03, white)
}

export function tub(k: Kit, x: number, y: number, z: number, w: number) {
  k.box(x, y + 0.16, z, w, 0.32, 0.44, '#a36e52')
  k.box(x, y + 0.3, z, w + 0.055, 0.075, 0.49, '#bd8763')
  k.ball(x, y + 0.45, z, w * 0.55, 0.29, 0.26, 'foliage:#6e843c')
  k.ball(x - w * 0.22, y + 0.62, z, w * 0.24, 0.36, 0.21, 'foliage:#486d34')
}
