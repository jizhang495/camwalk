import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { aged, arch, ashlar, iron, panel, pipe, sides, slate } from './oldPress'
import { worksWindow } from './oldPressSilver'

// Bell & Son's 1904 warehouse, immediately west of the Pitt Building.
// https://www.greatercambridgeplanning.org/media/fe1ii40k/mill-lane-historic-environment-analysis.pdf#page=37
// https://greatercambridgeplanning.org/media/1545/historic-core-appraisal-2016-silver-street.pdf#page=1
const wall = 'brick:#c27c62'
const dark = 'brick:#945749'
const grille = 'metal:#625c51'
const eave = 9.91

function basement(k: Kit, x: number, w: number) {
  // The pavement partially masks the lower courses towards the Gothic wing.
  const top = 0.81
  k.box(x, 0.302, 0.085, w, 1.027, 0.047, '#332e2c')
  arch(k, x, top, 0.111, w, 0.455, '#332e2c')
  panel(k, x, 0.496, 0.123, w - 0.212, 0.582, 'glass:#596268')
  for (let i = -4; i <= 4; i++) {
    const t = i / 4.5
    const h = top + 0.449 * (1 - t * t)
    k.box(x + (w * t) / 2, h / 2, 0.149, 0.039, h, 0.04, grille)
  }
  for (const y of [0.198, 0.697]) k.box(x, y, 0.141, w, 0.055, 0.048, iron)
  for (const s of sides) k.box(x + (s * w) / 2, 0.392, 0.121, 0.066, 0.834, 0.099, iron)
}

function wallBays(k: Kit, w: number, n: number) {
  k.box(0, 0.468, 0.007, w, 1.816, 0.148, 'portland:#a69d88')
  k.box(0, 1.392, 0.066, w, 0.114, 0.176, aged)
  k.box(0, 5.374, 0.014, w, 0.153, 0.091, 'stock:#9b825f')
  k.box(0, 6.311, 0.022, w, 0.116, 0.199, aged)
  k.box(0, 9.702, 0.061, w, 0.235, 0.239, dark)
  k.box(0, 9.913, 0.042, w, 0.149, 0.264, aged)
  const pitch = (w - 0.468) / n
  for (let i = 0; i <= n; i++) {
    const x = (i - n / 2) * pitch
    k.box(x, 0.551, 0.071, 0.603, 1.7, 0.229, aged)
    k.box(x, 3.283, 0.073, 0.477, 3.695, 0.233, wall)
    k.box(x, 5.212, 0.103, 0.607, 0.219, 0.255, ashlar)
    k.box(x, 5.406, 0.074, 0.53, 0.203, 0.206, aged, -0.419)
    k.box(x, 7.548, 0.041, 0.367, 4.098, 0.19, wall)
    if (i === 0 || i === n) k.box(x, 9.012, 0.079, 0.476, 0.296, 0.21, ashlar)
    if (i === n) break
    const u = x + pitch / 2
    basement(k, u, 1.675)
    worksWindow(k, u, 2.252, 2.162, 2.875, dark, i % 3 ? 'glass:#5f6c76' : 'glass:#4e6069')
    worksWindow(k, u, 6.42, 2.225, 2.624, dark, 'glass:#6e7b84')
    panel(k, u, 5.988, 0.038, 0.21, 0.15, '#68463c')
  }
  pipe(k, -pitch * (n / 2 - 1) + 0.368, 9.554)
  if (n === 5) pipe(k, pitch * 1.5 - 0.37, 9.554)
}

// The surface grid shows a level front strip, then two tall ridges set
// well back. Turn the local x axis into the depth of the works.
function ridges(k: Kit) {
  const profile = [
    [4.4, eave],
    [7.98, 14.11],
    [9.78, 12.27],
    [11.99, 14.23],
    [14.09, 12.54],
    [14.35, eave],
  ]
  for (let i = 1; i < profile.length; i++) {
    const [a, h] = profile[i - 1],
      [b, t] = profile[i]
    const length = Math.hypot(b - a, t - h)
    const left = (v: number) => 9.09 - v * 0.044
    const right = (v: number) => -9.11 - v * 0.099
    // UVs run in metres along the rake and ridge.
    k.tri([a, h, left(a)], [b, t, left(b)], [b, t, right(b)], slate, [
      [left(a), 0],
      [left(b), length],
      [right(b), length],
    ])
    k.tri([b, t, right(b)], [a, h, right(a)], [a, h, left(a)], slate, [
      [right(b), length],
      [right(a), 0],
      [left(a), 0],
    ])
    if (h > eave) {
      k.tri([a, eave, left(a)], [b, eave, left(b)], [a, h, left(a)], dark)
      k.tri([b, eave, right(b)], [a, eave, right(a)], [a, h, right(a)], dark)
    }
    if (t > eave) {
      k.tri([b, eave, left(b)], [b, t, left(b)], [a, h, left(a)], dark)
      k.tri([b, t, right(b)], [b, eave, right(b)], [a, h, right(a)], dark)
    }
  }
}

export default {
  id: 'w393081416',
  name: 'Bell’s former Silver Street warehouse',
  view: [-2.17, 179.65, -10.34, 189.23, 4.83],
  wall,
  roof: slate,
  eaves: eave,
  roofRise: 0,
  facade(k, { x, z, w }) {
    if (z < 191) {
      wallBays(k, w, 5)
      k.at(0, 0, 0, Math.PI / 2, () => ridges(k))
    } else if (x > -2) {
      wallBays(k, w, 4)
      // Small plates on the corner. No inferred occupier or traffic sign.
      k.box(w / 2 - 0.373, 1.954, 0.176, 0.558, 0.795, 0.063, 'enamel:#e4dcc6')
      k.box(w / 2 - 0.464, 0.988, 0.127, 0.339, 0.234, 0.042, 'enamel:#344a6d')
    }
    return true
  },
} satisfies BuildingDetail
