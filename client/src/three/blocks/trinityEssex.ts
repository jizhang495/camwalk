import { buildingLevel } from '../foundations'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'

// James Essex's seven-bay Great Court elevation runs across three ways.
// The centrepiece steps forward, with a third elevation facing the Wren.
// https://www.trin.cam.ac.uk/download/trinity-college-annual-record-2009/?wpdmdl=29302#page=55
// https://www.cambridge2000.com/cambridge2000/html/0006/P6151299.html
export const ashlar = 'portland:#e4cfad'
export const trim = 'portland:#f7e8ca'
export const age = 'portland:#c5a783'
export const iron = 'metal:#464341'
export const cornice = 11.1
type Point = [number, number, number]

export function sash(k: Kit, x: number, sill: number, w: number, h: number, rows: number, panes = 3) {
  const y = sill + h / 2
  const paint = '#f6f1e8'
  k.box(x, y, 0.024, w + 0.225, h + 0.212, 0.084, 'stone:#836c51')
  panel(k, x, y, 0.075, w + 0.127, h + 0.124, paint)
  panel(k, x, y, 0.083, w, h, x > 0 ? 'glass:#42505c' : 'glass:#4d5964')
  for (let i = 1; i < panes; ++i) panel(k, x + w * (i / panes - 0.5), y, 0.092, 0.036, h, paint)
  for (let i = 1; i < rows; ++i) {
    const v = sill + h * (i / rows)
    if (i * 2 === rows && rows > 2) k.box(x, v, 0.104, w + 0.05, 0.064, 0.052, paint)
    else panel(k, x, v, 0.098, w, 0.031, paint)
  }
  k.box(x, sill - 0.128, 0.093, w + 0.39, 0.155, 0.259, trim, 0.083)
  k.box(x, sill + h + 0.142, 0.052, w + 0.331, 0.145, 0.146, ashlar)
}

export function pediment(k: Kit, x: number, y: number, w: number) {
  const rise = 0.213 * w
  k.box(x, y - 0.053, 0.145, w, 0.188, 0.353, trim)
  k.tri([x - w / 2, y, 0.187], [x + w / 2, y, 0.187], [x, y + rise, 0.187], age)
  for (const s of [-1, 1])
    k.box(
      x + (s * w) / 4,
      y + rise / 2,
      0.162,
      Math.hypot(w / 2, rise) + 0.094,
      0.14,
      0.406,
      trim,
      0,
      0,
      -s * Math.atan(0.426)
    )
}

// Short turned balusters in silhouette between the square piers of the
// parapet and on the three balconies below the Allhusen Room.
export function balusters(k: Kit, x: number, lo: number, hi: number, z: number, w: number, n: number) {
  const pitch = w / n
  for (let i = 0; i < n; ++i) {
    const u = x + (i + 0.5 - n / 2) * pitch
    const top: Point = [u, hi, z + 0.058],
      foot: Point = [u, lo, z + 0.058]
    for (const s of [-1, 1]) {
      const edge = u + s * pitch * 0.312
      const a: Point = [edge, lo, z],
        b: Point = [u + s * pitch * 0.143, lo + (hi - lo) * 0.61, z]
      const c: Point = [edge, hi, z]
      if (s < 0) {
        k.tri(foot, b, a, trim)
        k.tri(foot, top, b, trim)
        k.tri(top, c, b, trim)
      } else {
        k.tri(foot, a, b, trim)
        k.tri(foot, b, top, trim)
        k.tri(top, b, c, trim)
      }
    }
  }
}

export function coping(k: Kit, w: number, sections: number) {
  k.box(0, 11.036, 0.057, w + 0.043, 0.212, 0.281, age)
  k.box(0, 11.177, 0.121, w + 0.077, 0.145, 0.379, trim)
  k.box(0, 11.34, -0.015, w + 0.046, 0.21, 0.324, ashlar)
  k.box(0, 12.107, 0, w + 0.083, 0.152, 0.398, trim)
  k.box(0, 12.208, -0.007, w + 0.109, 0.063, 0.414, iron)
  const pitch = w / sections
  for (let i = 0; i <= sections; ++i) {
    const x = i * pitch - w / 2
    k.box(x, 11.743, -0.011, 0.376, 0.616, 0.317, ashlar)
    if (i < sections)
      balusters(k, x + pitch / 2, 11.442, 12.046, 0.024, pitch - 0.335, Math.round(pitch / 0.367))
  }
}

export function courtBands(k: Kit, w: number, bays: number) {
  k.box(0, 0.094, 0.009, w + 0.065, 0.757, 0.148, 'stone:#bdafa0')
  k.box(0, 0.511, 0.047, w + 0.085, 0.129, 0.209, ashlar, 0.151)
  k.box(0, 3.961, 0.046, w + 0.066, 0.142, 0.263, trim)
  k.box(0, 10.866, 0.049, w + 0.088, 0.13, 0.202, trim)
  coping(k, w, bays)
}

export function courtBay(k: Kit, x: number, centre = false) {
  if (!centre) {
    sash(k, x, 1.397, 1.013, 1.828, 4)
    panel(k, x, 0.599, 0.093, 1.187, 0.278, '#372d28')
    for (let i = -3; i <= 3; ++i) panel(k, x + i * 0.154, 0.599, 0.119, 0.039, 0.284, iron)
  }
  sash(k, x, 5.084, 1.098, centre ? 2.718 : 2.372, 4)
  const head = centre ? 8.215 : 7.889
  k.box(x, head - 0.143, 0.072, 1.583, 0.19, 0.157, age)
  k.box(x, head, 0.107, 1.857, 0.169, 0.312, trim)
  k.box(x, head + 0.106, 0.139, 2.012, 0.086, 0.401, ashlar)
  sash(k, x, 9.159, 1.095, 1.139, 2)
}

export function downpipe(k: Kit, x: number) {
  const foot = k.scope === 'district' ? k.ground(x, 0.169) - buildingLevel('w166155974') - 0.079 : 0
  k.cyl(x, (10.97 + foot) / 2, 0.169, 0.066, 0.066, 10.97 - foot, iron, 7)
  k.box(x, 10.781, 0.129, 0.235, 0.387, 0.264, iron)
  for (const y of [0.825, 3.987, 7.504]) k.cyl(x, y, 0.167, 0.091, 0.091, 0.11, iron, 7)
}

export function stockStack(k: Kit, x: number, z: number, h: number) {
  k.box(x, 11.1 + h / 2, z, 0.735, h, 1.702, 'stock:#e2d0b2')
  for (const y of [11.1 + h - 0.312, 11.1 + h]) k.box(x, y, z, 0.883, 0.159, 1.844, age)
  for (const d of [-0.557, 0, 0.557]) k.cyl(x, 11.1 + h + 0.174, z + d, 0.109, 0.123, 0.296, 'brick:#bd9778', 7)
}
