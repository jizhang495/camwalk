import type { Kit } from '../kit'
import { stripLights } from '../regional/engineeringGlazing'
import { threshold, walls } from '../regional/placeParts'
import { panel, sheet, type Point } from '../regional/westCambridgeLabs'
import { yawOf } from '../roadPlan'
import { needhamReception } from './needhamReception'
import type { BuildingDetail } from './types'

// RMJM, Roger Needham Building, seen from J J Thomson Avenue on 8 May 2018.
// https://www.geograph.org.uk/photo/5766443
// Local x follows the west entrance from its north jamb towards the south.
// Keep the mapped courtyard, side windows and private line of w161871536.
const red = 'castConcrete:#d17a5e',
  bronze = 'metal:#565149',
  silver = 'metal:#c2c1b9',
  trim = 'metal:#34393c',
  glass = 'glass:#425458',
  gallery = 8.246,
  south = 11.174

function courses(k: Kit, x: number, w: number, low: number, high: number) {
  k.box(x, (low + high) / 2, -0.091, w, high - low, 0.183, red)
  // Thin horizontal joints run through the returns. Angle and framing
  // conceal most of the vertical seams in the long red facing panels.
  for (let y = 0.034; y < high; y += 0.153) panel(k, x, y, 0.007, w, 0.013, '#783f2e')
  const n = Math.max(1, Math.round(w / 1.59))
  for (let j = 1; j < n; j++)
    panel(k, x + w * (j / n - 0.5), (high + low) / 2, 0.009, 0.01, high - low, '#965944')
  k.box(x, high, 0, w, 0.062, 0.214, trim)
}

function southOffice(k: Kit, w: number, base: number) {
  courses(k, 0, w, base, south)
  const left = 3.64 - w / 2,
    right = w / 2 - 0.014,
    span = right - left,
    mid = (left + right) / 2
  for (const bottom of [0.879, 4.57, 8.26]) {
    const h = 1.536,
      y = bottom + h / 2
    panel(k, mid, y, 0.038, span, h, glass)
    for (let i = 0; i < 8; i++) {
      const u = left + ((i + 0.5) * span) / 8
      panel(
        k,
        u,
        y,
        0.051,
        span / 8 - 0.04,
        h - 0.048,
        ['glass:#829ba2', 'glass:#3f5358', 'glass:#687e84'][i % 3]
      )
      if (i % 2 === 1) panel(k, u - 0.475, y, 0.069, 0.399, h - 0.08, i === 3 ? '#b9ad89' : '#caa650')
      k.box(u, bottom + h + 0.04, 0.41, span / 8 - 0.021, 0.067, 0.792, silver)
      k.rod(u - 0.68, bottom + h - 0.167, 0.096, u - 0.68, bottom + h, 0.76, 0.024, trim, 6)
    }
    for (let j = 0; j <= 8; j++) k.box(left + (j * span) / 8, y, 0.093, 0.06, h, 0.115, trim)
    k.box(mid, bottom, 0.119, span + 0.084, 0.068, 0.264, silver)
  }
}

// The 2019 EA surface scan shows the same rising curve three times.
const roofHeight = (t: number) => 14.201 - 1.954 * (1 - t) ** 2

function sweep(
  k: Kit,
  left: number,
  right: number,
  front: number,
  back: number,
  screen?: [number, number, number, number]
) {
  const x = (t: number) => left + t * (right - left)
  const rise = (u: number) => roofHeight((u - left) / (right - left))
  const at = (u: number, v: number, drop = 0): Point => [u, rise(u) - drop, v]
  for (let i = 0; i < 18; i++) {
    const a = x(i / 18),
      b = x((i + 1) / 18)
    sheet(k, at(a, back), at(a, front), at(b, front), at(b, back), 'metal:#929494')
    sheet(k, at(a, front, 0.303), at(a, back, 0.303), at(b, back, 0.303), at(b, front, 0.303), '#ba905b')
    sheet(k, at(a, front), at(a, front, 0.303), at(b, front, 0.303), at(b, front), silver)
    sheet(k, [a, 11.82, back], [b, 11.82, back], at(b, back), at(a, back), trim)
    if (!screen) {
      sheet(k, [a, 11.82, front], [b, 11.82, front], at(b, front, 0.303), at(a, front, 0.303), trim)
      continue
    }
    // Single seam across each bay of the soffit. A darker inset runs
    // parallel to the front edge behind the slender round columns.
    const z = front - 1.68
    sheet(k, at(a, z, 0.31), at(b, z, 0.31), at(b, z - 1.74, 0.31), at(a, z - 1.74, 0.31), '#82725f')
    sheet(
      k,
      at(a, front, 0.314),
      at(a + 0.016, front, 0.314),
      at(a + 0.016, z - 3, 0.314),
      at(a, z - 3, 0.314),
      bronze
    )
    const [l, r, v, y] = screen,
      u = Math.max(a, l),
      w = Math.min(b, r)
    if (w - u < 0.01) continue
    sheet(k, [u, y, v], [w, y, v], at(w, v, 0.298), at(u, v, 0.298), glass)
    k.box(u, (rise(u) - 0.302 + y) / 2, v + 0.04, 0.04, rise(u) - 0.302 - y, 0.079, trim)
  }
  for (const u of [left, right])
    sheet(k, at(u, front), at(u, back), at(u, back, 0.303), at(u, front, 0.303), trim)
}

function canopies(k: Kit) {
  // Split the middle roof around the opening onto the court.
  sweep(k, -20.44, 1.29, 13.54, -65.38, [-20.08, -3.34, 8.83, gallery])
  sweep(k, -0.517, 16.48, 1.72, -28.34, [0, 14.85, -4.85, 12.02])
  sweep(k, -0.517, 16.48, -50.4, -65.45)
  sweep(k, 14.31, 31.59, -3.3, -65.426, [14.85, 29.8, -5.822, south])
  // Dark clerestories close the steps between adjacent roof heights.
  for (const x of [-0.116, 14.736]) k.box(x, 12.902, -35.084, 0.099, 1.931, 60.377, glass)
  k.box(13.475, 11.948, -39.37, 2.02, 0.12, 22.18, 'metal:#737677')
  k.box(22.337, south - 0.083, -5.367, 14.926, 0.164, 1.084, trim)
  // Balustrade and recessed glass above the taller projecting wing.
  k.box(-10.16, gallery - 0.075, 3.638, 19.996, 0.15, 17.211, trim)
  panel(k, -10.16, gallery + 0.516, 11.921, 19.81, 1.02, 'glass:#779194')
  for (const y of [gallery + 0.075, gallery + 1.023]) k.box(-10.16, y, 11.956, 19.876, 0.062, 0.069, silver)
  k.at(-0.247, 0, 3.548, Math.PI / 2, () => {
    panel(k, 0, gallery + 0.516, 0, 16.773, 1.02, 'glass:#779194')
    for (const y of [gallery + 0.075, gallery + 1.023]) k.box(0, y, 0.03, 16.773, 0.062, 0.069, silver)
  })
  k.at(-3.356, 0, 2.002, Math.PI / 2, () => {
    panel(k, 0, 11.018, 0, 13.663, 5.551, glass)
    for (const y of [gallery + 1.411, 11.129, 12.391]) k.box(0, y, 0.032, 13.667, 0.037, 0.077, silver)
  })
  for (const y of [9.657, 11.129]) k.box(-11.682, y, 8.901, 16.722, 0.045, 0.088, silver)
  // The first posts rise from the open gallery. The atrium column runs
  // down to the paving, just inside the surveyed frontage.
  for (const [u, v, y, h] of [
    [-0.346, 11.691, gallery, 13.86],
    [-0.344, 7.524, gallery, 13.86],
    [14.732, -0.115, 0, 13.85],
    [29.461, -5.148, south, 13.86],
  ]) {
    k.cyl(u, (h + y) / 2, v, 0.103, 0.133, h - y, silver, 9)
    k.cyl(u, h - 0.57, v, 0.167, 0.167, 0.126, trim, 9)
    k.rod(u, h - 0.56, v, u - 6.3, h - 2.309, v - 0.056, 0.027, trim, 6)
  }
  k.cyl(0.097, 10.138, -0.17, 0.093, 0.105, 3.826, silver, 9)
  k.rod(0.097, 11.927, -0.17, 8.432, 11.543, -0.17, 0.019, trim, 6)
  for (const u of [2.221, 7.391, 12.556]) {
    const ceiling = roofHeight((u + 0.517) / 16.997) - 0.293
    k.rod(u, 11.781, -1.812, u, ceiling, -1.812, 0.013, trim, 6)
    k.ball(u, 11.652, -1.812, 0.169, 0.156, 0.162, '#e7dfd4')
  }
}

function ribbons(k: Kit, w: number, base: number, recess: boolean) {
  const top = 11.957
  k.box(0, (top + base) / 2, -0.078, w + 0.012, top - base, 0.156, 'brick:#b57d5f')
  k.box(0, 0.22, 0.046, w, 0.45, 0.13, 'stone:#807b73')
  if (recess) {
    panel(k, 0, top / 2, 0.036, w - 0.08, top - 0.36, 'glass:#516c78')
    for (let j = 0; j <= 8; j++) k.box((j / 8 - 0.5) * (w - 0.18), top / 2, 0.078, 0.092, top, 0.154, silver)
    for (const y of [3.92, 4.73, 7.92, 8.72, 11.92]) k.box(0, y, 0.122, w, 0.094, 0.23, bronze)
  } else if (w >= 5.4) {
    const runs = Math.max(1, Math.round(w / 10.25)),
      step = w / runs
    for (let i = 0; i < runs; i++)
      k.at(step * (i + 0.5 - runs / 2), 0, 0, 0, () => {
        for (let j = 0; j < 3; j++) {
          const y = 0.95 + j * 3.95
          stripLights(k, step - 0.45, y, 2.24, 1.72, bronze, (i + j) % 3 ? 'glass:#6a7e82' : 'glass:#63777c')
          k.box(0, y + 2.53, 0.116, step - 0.58, 0.095, 0.28, silver)
        }
      })
  }
}

const model: BuildingDetail = {
  id: 'r2834133',
  name: 'Roger Needham Building',
  view: [-1679.8, -796.3, -1658.6, -801.1, 4.7],
  wall: 'brick:#b57d5f',
  roof: 'metal:#777a7a',
  eaves: 12.7,
  roofRise: 1.5,
  mass(k, site) {
    const p = site.points
    if (p.length !== 12 || site.holes?.length !== 1) return false
    k.at(p[0][0], 0, p[0][1], yawOf(p[0], p[1]), () => canopies(k))
    walls(k, site, 12.7, (face, base, i) => {
      const w = face.w
      if (i === 0) {
        const floor = threshold(k, site, face, 4.007 - w / 2)
        k.at(-w / 2, floor, 0, 0, () => {
          k.box(7.421, -0.123, -2.317, 14.873, 0.234, 5.115, 'flags:#aaa9a0')
          needhamReception(k)
        })
      } else if (i === 1) {
        k.box(0, (base + 11.16) / 2, -0.043, w, 11.16 - base, 0.086, glass)
      } else if (i === 2) southOffice(k, w, base)
      else if (i === 10) courses(k, 0, w, base, gallery)
      else if (i === 11) courses(k, 2.43, w + 4.86, base, gallery)
      else {
        ribbons(k, w, base, i === 6)
        if (i === 3) k.box(0, 12.901, -0.048, w, 1.915, 0.093, glass)
        if (i === 9) k.box(0, 12.06, -0.048, w, 0.228, 0.093, trim)
      }
    })
    walls(k, site, 12.7, ({ w }, base) => ribbons(k, w, base, false), site.holes[0])
    return true
  },
}
export default model
