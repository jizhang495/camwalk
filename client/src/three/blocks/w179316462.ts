import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { pitched, stack } from '../regional/placeParts'
import { run } from './grantchesterCottages'
import { plainSash } from './sashWindow'
import type { BuildingDetail } from './types'

// Barn Cottage stands closer to Coton Road than Grape House. The gable
// is dark boarded above two shallow rows of lighter, variegated brick.
// https://www.geograph.org.uk/photo/6441748
const brick = 'stock:#d1ae80'
const tile = 'agedClay:#ad5838'
const oak = '#43392d'
const trim = '#ecebe4'
const deck = '#373431'
const eaves = 4.586
const ridge = 7.806
const depth = 8.189

function casement(k: Kit, x: number, y: number) {
  k.box(x, y, 0.021, 1.969, 1.506, 0.062, '#665a4e')
  k.box(x, y, 0.062, 1.872, 1.411, 0.046, 'glass:#414452')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.927, y, 0.095, 0.068, 1.454, 0.076, trim)
    k.box(x, y + s * 0.707, 0.104, 1.874, 0.073, 0.092, trim)
    k.box(x + s * 0.323, y, 0.098, 0.057, 1.327, 0.063, trim)
  }
  for (const t of [-0.636, 0, 0.636]) {
    k.box(x + t, y, 0.109, 0.021, 1.373, 0.024, trim)
    if (t !== 0) k.box(x + t, y + 0.473, 0.109, 0.539, 0.024, 0.024, trim)
  }
  k.box(x, y + 0.281, 0.097, 1.848, 0.057, 0.068, trim)
  k.box(x, y - 0.194, 0.108, 1.849, 0.023, 0.031, trim)
  k.box(x, y - 0.788, 0.096, 1.994, 0.089, 0.183, 'stone:#d1c2a0')
}

function entry(k: Kit) {
  k.box(1.046, 1.198, 0.031, 1.019, 2.42, 0.066, trim)
  k.box(1.046, 1.071, 0.067, 0.899, 2.031, 0.061, '#563e2f')
  k.box(1.046, 2.219, 0.064, 0.886, 0.251, 0.048, 'glass:#424442')
  for (const x of [0.813, 1.046, 1.279]) k.box(x, 2.219, 0.095, 0.021, 0.256, 0.024, trim)
  k.box(1.046, 2.083, 0.095, 0.934, 0.043, 0.058, trim)
  k.cyl(1.388, 1.027, 0.113, 0.039, 0.039, 0.052, 'metal:#998361', 7, Math.PI / 2)
  k.box(1.046, 2.536, 0.309, 1.454, 0.112, 0.798, 'metal:#5d5954', 0.172)
  for (const x of [0.557, 1.532]) k.rod(x, 2.263, 0.058, x, 2.422, 0.529, 0.034, oak, 5)
  k.box(1.046, -0.043, 0.174, 1.161, 0.189, 0.396, 'stone:#a89479')
}

function boards(k: Kit, w: number) {
  const slope = (ridge - eaves) / (w / 2)
  for (let i = 0; i < 16; i++) {
    const y = 5.018 + 0.172 * i
    const width = (2 * (ridge - y)) / slope
    k.box(w / 2, y, 0.04, width, 0.178, 0.059, i % 3 ? deck : '#403c38', 0.105)
  }
  const half = w / 2 + 0.279,
    rise = half * slope
  for (const s of [-1, 1]) {
    k.box(
      w / 2 + (s * half) / 2,
      ridge - rise / 2,
      0.229,
      Math.hypot(half, rise),
      0.137,
      0.127,
      oak,
      0,
      0,
      -s * Math.atan(slope)
    )
  }
}

export default {
  id: 'w179316462',
  name: 'Barn Cottage, Grantchester',
  view: [-1712.973, 2563.032, -1708.092, 2548.214, 2.924],
  wall: brick,
  roof: tile,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    const base = k.scope === 'district' ? k.ground(-1709.379, 2547.961) - foundationLevel(site) : 0
    k.at(0, base, 0, 0, () =>
      run(k, p[3], p[0], (w) => {
        k.box(w / 2, (eaves - 0.582) / 2, -depth / 2, w, eaves + 0.582, depth, brick)
        k.at(w / 2, 0, -depth / 2, Math.PI / 2, () =>
          pitched(k, {
            w: depth / 2,
            d: w / 2,
            eaves,
            ridge,
            over: 0.29,
            verge: 0.188,
            trim: oak,
            finish: tile,
            wall: brick,
          })
        )
        boards(k, w)
        casement(k, 3.329, 1.432)
        casement(k, 3.338, 4.098)
        k.box(1.216, 3.539, 0.044, 0.644, 0.297, 0.073, 'stone:#d7c6a4')
        entry(k)
        stack(k, w / 2, -3.891, 6.921, 8.514, 'stock:#bea571', 2)
        k.cyl(0.053, 1.985, 0.066, 0.049, 0.049, 4.282, deck, 7)
        k.at(0, 0, -depth, -Math.PI / 2, () => {
          for (const x of [1.937, 4.646]) plainSash(k, x, 1.483, 0, 0.997, 1.146)
        })
        k.at(w, 0, -depth, Math.PI, () => {
          for (const x of [1.418, 3.882]) plainSash(k, x, 1.526, 0, 1.273, 1.232)
        })
      })
    )
    return true
  },
} satisfies BuildingDetail
