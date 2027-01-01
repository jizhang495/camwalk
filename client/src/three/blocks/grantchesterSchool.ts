import type { Kit } from '../kit'
import { masonry, panel, type Opening } from './botolphMasonry'
import { collegeGlazing } from './collegeGlazing'

// The two former school buildings share red brick dressings, small
// casements and courses of projecting bricks under the gutter.
export const stock = 'stock:#cfc6ad'
export const red = 'brick:#b97454'
export const iron = 'enamel:#343233'
export const white = '#f5eee2'

/** View from the street, in metres from the left corner. */
export function face(k: Kit, w: number, h: number, holes: Opening[] = [], tint = stock) {
  k.at(w / 2, 0, 0, 0, () =>
    masonry(
      k,
      w,
      -0.53,
      h,
      tint,
      holes.map((o) => ({ ...o, x: o.x - w / 2 })),
      '#b1a189'
    )
  )
}

export function pipe(k: Kit, x: number, h: number) {
  k.cyl(x, h / 2, 0.078, 0.052, 0.052, h + 0.16, iron, 7)
  for (const y of [0.42, h * 0.56, h - 0.41]) k.box(x, y, 0.07, 0.146, 0.055, 0.152, iron)
  k.rod(x, h - 0.23, 0.077, x, h - 0.086, 0.255, 0.05, iron, 7)
}

export function cornice(k: Kit, w: number, h: number) {
  k.box(w / 2, h - 0.224, 0.032, w, 0.072, 0.09, red)
  k.box(w / 2, h - 0.148, 0.02, w, 0.085, 0.052, '#6e4737')
  k.box(w / 2, h - 0.069, 0.049, w + 0.042, 0.091, 0.115, red)
  const n = Math.round(w / 0.229)
  for (let i = 0; i < n; i++)
    k.box((w * (i + 0.5)) / n, h - 0.153, 0.067, 0.117, 0.086, 0.079, i % 4 ? red : 'brick:#bc765a')
}

/** Gauged head over the straight wooden lintel at No. 17. */
export function surround(k: Kit, o: Opening, arched: boolean) {
  const { x, w, head, sill } = o
  for (const side of [-1, 1])
    k.box(x + side * (w / 2 + 0.095), (head + sill) / 2, 0.008, 0.19, head - sill, 0.047, red)
  const span = w / 2 + 0.19
  if (!arched) {
    k.box(x, head + 0.099, 0.02, span * 2, 0.201, 0.058, red)
    return
  }
  const rise = 0.124 * span
  const n = Math.round(span / 0.088) * 2 + 1
  panel(k, x, head + 0.085, 0.009, 2 * span, 0.17, red)
  for (let i = 0; i < n; i++) {
    const u = (2 * i + 1) / n - 1
    const y = head + 0.118 + rise * (1 - u * u)
    const tilt = -Math.atan(0.248 * u)
    k.box(
      x + u * span,
      y,
      0.032,
      (2 * span) / n - 0.006,
      0.216,
      0.058,
      i % 3 ? '#a95c42' : '#b86a4e',
      0,
      0,
      tilt
    )
  }
  k.box(x, head - 0.004, 0.016, w + 0.031, 0.059, 0.067, '#723f30')
}

type Pattern = 'school' | 'masters' | 'terrace'
export function lights(k: Kit, o: Opening, n: number, pattern: Pattern, seed: number) {
  const { x, w, sill, head, depth } = o
  const h = head - sill,
    y = (head + sill) / 2,
    z = -depth
  const school = pattern === 'school',
    terrace = pattern === 'terrace'
  const frame = school ? 'enamel:#643831' : white
  if (!terrace) surround(k, o, !school)
  collegeGlazing(k, x, y, z, w, h, {
    style: 'sash',
    seed,
    rail: school ? 0.5 : 0.72,
    curtain: school ? 'none' : terrace && seed === 27 && sill > 3 ? 'drawn' : seed % 3 ? 'open' : 'parted',
  })
  for (const d of [-1, 1]) k.box(x, y + d * (h / 2 - 0.026), z + 0.036, w, 0.055, 0.073, frame)
  const columns = school ? 3 : 2,
    rows = school ? Math.round(h / 0.152) : 0
  for (let j = 0; j <= n; j++) {
    const a = x + (w - 0.06) * (j / n - 0.5)
    k.box(a, y, z + 0.04, 0.066, h, 0.081, frame)
    if (j === n) break
    const leaf = (w - 0.06) / n
    for (let c = 1; c < columns; c++)
      panel(k, a + (c * leaf) / columns, y, z + 0.025, school ? 0.018 : 0.025, h - 0.068, white)
    if (school) {
      for (let row = 1; row < rows; row++)
        panel(k, a + leaf / 2, sill + (h * row) / rows, z + 0.032, leaf, 0.018, white)
      for (const b of [a + 0.039, a + leaf - 0.039]) panel(k, b, y, z + 0.038, 0.026, h - 0.055, white)
    }
  }
  if (!school) k.box(x, sill + h * 0.72, z + 0.045, w, 0.055, 0.064, white)
  if (!school && (h > 1.27 || n >= 3)) panel(k, x, sill + h * 0.34, z + 0.033, w, 0.028, white)
  if (school && h > 2) k.box(x, y, z + 0.063, w, 0.082, 0.094, frame)
  k.box(x, sill - 0.046, 0.051 - depth / 2, w + 0.177, 0.089, depth + 0.134, terrace ? '#e5e0ce' : '#6b5242')
  if (!terrace) k.box(x, sill - 0.12, 0.027, w + 0.31, 0.072, 0.079, red)
}

// Low curb bedded in the clay tiles. The side bars follow the pitch.
export function rooflight(
  k: Kit,
  x: number,
  y: number,
  z: number,
  pitch: number,
  w: number,
  h: number,
  n: number
) {
  k.box(x, y, z, w + 0.14, 0.112, h + 0.131, 'metal:#645f5b', pitch)
  k.box(x, y + 0.061, z + 0.056, w, 0.062, h, 'metal:#4b5564', pitch)
  for (let i = 0; i <= n; i++)
    k.box(x + w * (i / n - 0.5), y + 0.086, z + 0.073, 0.059, 0.065, h + 0.048, '#9b9993', pitch)
}
