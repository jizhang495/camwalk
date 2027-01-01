import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { pitched, stack } from '../regional/placeParts'
import { run } from './grantchesterCottages'
import type { BuildingDetail } from './types'

// The 1876 former chapel in John Sutton’s September 2022 photograph.
// https://www.geograph.org.uk/photo/7270620
// The two ranges form one private dwelling according to the planning report.
// https://scambs.moderngov.co.uk/documents/s8692/1321%20-%20Grantchester.pdf#page=1
const eaves = 3.851
const ridge = 6.469
const depth = 14.036
const wall = 'paintedStock:#e9e5db'
const trim = '#f0eee9'
const roof = 'slate:#6b645e'
const lead = '#3d3832'

function framed(k: Kit, x: number, w = 1.295) {
  const top = 3.206,
    low = 1.138,
    h = top - low,
    y = (top + low) / 2
  k.box(x, y, 0.009, w + 0.137, h + 0.124, 0.032, '#564f42')
  k.box(x, y, 0.031, w, h, 0.043, 'glass:#585e57')
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.03), y, 0.085, 0.069, h, 0.117, trim)
    k.box(x, y + s * (h / 2 - 0.03), 0.065, w, 0.066, 0.075, trim)
    k.box(x, y + s * 0.51, 0.059, 0.031, 0.992, 0.034, trim)
  }
  k.box(x, y, 0.082, w, 0.076, 0.053, trim)
  k.box(x, top + 0.061, 0.081, w + 0.171, 0.083, 0.194, wall)
  k.box(x, low - 0.101, 0.096, w + 0.187, 0.123, 0.198, trim)
}

function entrance(k: Kit, x: number) {
  const wood = '#a08767'
  k.box(x, 1.218, 0.023, 1.341, 2.169, 0.059, '#54442e')
  k.box(x, 1.211, 0.066, 1.099, 2.052, 0.066, wood)
  k.box(x, 1.688, 0.098, 0.704, 0.791, 0.068, 'glass:#594732')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.389, 1.691, 0.131, 0.065, 0.934, 0.079, '#856a4a')
    k.box(x, 1.688 + s * 0.435, 0.128, 0.778, 0.065, 0.081, '#876d4e')
    k.box(x + s * 0.624, 1.149, 0.126, 0.096, 2.199, 0.22, trim)
  }
  for (let i = -3; i <= 3; i++) k.box(x + 0.143 * i, 0.692, 0.103, 0.012, 1.035, 0.013, '#887452')
  k.box(x, 2.272, 0.147, 1.493, 0.125, 0.316, trim)
  k.box(x, 2.536, 0.102, 0.274, 0.399, 0.156, trim)
  k.box(x, 0.079, 0.269, 1.424, 0.249, 0.603, 'stone:#a6997d')
  k.box(x, 3.171, 0.064, 0.641, 0.397, 0.123, trim)
  k.sign(x, 3.173, 0.131, 0.581, 0.296, '1876', trim, '#454239')
}

// Small white dentils continue up the two raking cornices.
function cornice(k: Kit, w: number) {
  const rise = ridge - eaves
  const slope = Math.atan2(rise, w / 2)
  const length = Math.hypot(rise, w / 2)
  const line = (l: number) => {
    const count = Math.round(l / 0.218)
    k.box(0, 0, 0.103, l, 0.095, 0.214, trim)
    for (let i = 0; i < count; i++)
      k.box(((i + 0.5) / count - 0.5) * l, -0.083, 0.079, 0.104, 0.092, 0.158, trim)
  }
  k.at(w / 2, eaves, 0, 0, () => line(w + 0.158))
  for (const s of [-1, 1]) {
    const x = w / 2 + (s * w) / 4
    k.box(x, eaves + rise / 2 - 0.042, 0.091, length + 0.112, 0.167, 0.19, trim, 0, 0, -s * slope)
    for (let i = 0; i < 19; i++) {
      const t = (i + 0.5) / 19
      k.box(
        w / 2 + (s * t * w) / 2,
        eaves + rise * (1 - t) - 0.171,
        0.081,
        0.109,
        0.12,
        0.155,
        trim,
        0,
        0,
        -s * slope
      )
    }
  }
}

function gable(k: Kit, w: number) {
  for (const x of [1.396, w - 1.377]) framed(k, x)
  entrance(k, w / 2)
  for (const s of [-1, 1]) {
    const column = w / 2 + s * (w / 2 - 0.299)
    // Each shallow recess reads as a line of shadow between raised quoins.
    for (let i = 0; i < 11; i++) k.box(column, 0.166 + i * 0.341, 0.047, 0.582, 0.313, 0.109, wall)
    for (let i = 0; i < 9; i++) k.box(w / 2 + s * 1.047, 0.154 + i * 0.251, 0.055, 0.434, 0.229, 0.119, wall)
    k.box(w / 2 + s * 1.047, 2.342, 0.108, 0.532, 0.141, 0.176, trim)
  }
  k.cyl(w - 0.042, 1.864, 0.074, 0.044, 0.044, 3.918, '#342e25', 8)
  cornice(k, w)
}

export default {
  id: 'w201115566',
  name: 'Former chapel, Broadway',
  partOf: 'w179316400',
  view: [-1594.69, 2322.711, -1603.6, 2329.6, 2.523],
  wall,
  roof,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    const base = k.scope === 'district' ? k.ground(-1605.19, 2329.526) - foundationLevel(site) : 0
    k.at(0, base, 0, 0, () =>
      run(k, p[2], p[3], (w) => {
        k.box(w / 2, (eaves - 0.609) / 2, -depth / 2, w, eaves + 0.609, depth, wall)
        k.at(w / 2, 0, -depth / 2, Math.PI / 2, () =>
          pitched(k, {
            w: depth / 2,
            d: w / 2,
            eaves,
            ridge,
            over: 0.093,
            verge: 0.131,
            trim: lead,
            wall,
            finish: roof,
          })
        )
        gable(k, w)
        k.at(w, 0, 0, Math.PI / 2, () => {
          for (const x of [1.343, 3.916, 10.818]) framed(k, x, 1.138)
          k.box(depth / 2, 3.779, 0.061, depth, 0.124, 0.198, trim)
          k.cyl(depth - 0.077, 1.827, 0.073, 0.048, 0.048, 3.821, lead, 8)
        })
        stack(k, w - 0.414, -12.781, 3.763, 5.598, 'stock:#8d674a', 1)
        // A lower roof bridges the two buildings. The 2005 proposal
        // screened western openings facing the back garden next door.
        k.box(-1.154, 1.899, -10.568, 2.473, 4.744, 7.057, wall)
        k.box(-1.154, 4.287, -10.568, 2.505, 0.141, 7.219, 'metal:#605c53')
        k.box(-1.131, 2.763, -7.021, 2.193, 2.272, 0.069, 'glass:#4a5559')
        for (const x of [-2.196, -1.148, -0.093]) k.box(x, 2.763, -6.963, 0.079, 2.352, 0.112, lead)
      })
    )
    return true
  },
} satisfies BuildingDetail
