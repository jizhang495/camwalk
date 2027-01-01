import type { Kit } from '../kit'
import { glazed } from '../regional/placeParts'
import { yawOf } from '../streetPlan'
import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'

// The operator gallery supersedes the colours and hanging signs seen in
// Geograph 4046361. The roof and recessed doors are in w766248716. The
// patio furniture, signpost and ground guards are in cherryRoadside.
// https://www.therockcambridge.co.uk/gallery
const navy = 'matte:#384860'
const trim = 'matte:#28384b'
const render = 'render:#435873'
const gold = 'metal:#cda652'
const porcelain = 'paintedStock:#f3efe5'

function lantern(k: Kit) {
  k.box(0, 2.44, 0.18, 0.05, 0.064, 0.36, trim)
  k.rod(0, 2.22, 0, 0, 2.43, 0.26, 0.019, trim)
  k.cyl(0, 2.451, 0.36, 0.043, 0.211, 0.125, gold, 6)
  k.cyl(0, 2.55, 0.36, 0.022, 0.055, 0.1, gold, 6)
  k.cyl(0, 2.219, 0.36, 0.171, 0.086, 0.34, 'glass:#e4d5ae', 6)
  for (const side of [-1, 1]) {
    k.rod(side * 0.087, 2.049, 0.36, side * 0.18, 2.391, 0.36, 0.012, gold, 5)
    k.rod(side * 0.152, 1.71, 0.36, 0, 2.05, 0.36, 0.007, trim, 4)
  }
  k.cyl(0, 2.047, 0.36, 0.104, 0.087, 0.042, gold, 6)
  k.cyl(0, 1.615, 0.36, 0.161, 0.098, 0.18, 'matte:#815637', 9)
  k.cyl(0, 1.723, 0.36, 0.114, 0.178, 0.073, '#566d37', 9)
  for (const side of [-1, 1])
    k.cyl(side * 0.094, 1.768, 0.41, 0.044, 0.033, 0.047, side < 0 ? '#e4c351' : '#ba4c33', 5)
}

// Recess the seating into the depth of the ground floor projection. The
// gallery shows copper pendant shades and tawny padded bench backs.
function windowSeats(k: Kit, middle: boolean) {
  panel(k, 0, 1.711, 0.039, 2.754, 1.877, middle ? '#53443b' : '#393338')
  k.box(0, 0.628, 0.3, 3.2, 0.461, 0.64, porcelain)
  k.box(0, 2.781, 0.3, 3.2, 0.42, 0.64, porcelain)
  for (const s of [-1, 1]) {
    k.box(s * 1.46, 1.716, 0.3, 0.28, 1.72, 0.64, porcelain)
    k.box(s * 0.87, 1.036, 0.124, 0.856, 0.489, 0.103, middle ? '#96502d' : '#78645c')
    k.box(s * 0.87, 0.949, 0.373, 0.709, 0.048, 0.263, '#885230')
    if (middle || s === 1) {
      const u = s * 0.86
      k.rod(u, 2.59, 0.32, u, 2.176, 0.32, 0.013, trim, 5)
      k.cyl(u, 2.135, 0.32, 0.075, 0.198, 0.137, 'metal:#c4814c', 8)
      k.cyl(u, 2.064, 0.32, 0.18, 0.134, 0.036, 'light:#f2d2a1', 8)
    }
  }
  k.at(0, 0, 0.557, 0, () =>
    glazed(k, 0, 0.844, 2.713, 1.751, {
      lights: 4,
      transom: 0.781,
      glass: 'plateGlass:#94a6ac',
      sill: trim,
    })
  )
}

function bay(k: Kit, middle: boolean) {
  const half = 1.87
  const rise = 2.07
  // Window boxes with narrow lights in the returns and a black brick foot.
  k.box(0, 0.152, 0.311, 3.26, 0.5, 0.661, 'paintedStock:#302f2e')
  windowSeats(k, middle)
  k.box(0, 4.408, 0.3, 3.42, 2.772, 0.64, render)
  k.box(0, 3.036, 0.325, 3.53, 0.167, 0.71, trim)
  k.tri([-half, 5.77, 0.618], [half, 5.77, 0.618], [0, 5.77 + rise, 0.618], render)
  k.at(0, 0, 0.621, 0, () => {
    glazed(k, 0, 3.9, 2.01, 1.365, { lights: 4, transom: middle ? 0.77 : 0, sill: '#ecebe6' })
  })
  for (const s of [-1, 1]) {
    k.box(s * 1.556, 1.758, 0.64, 0.11, 1.876, 0.128, trim)
    k.box(s * 1.65, 4.45, 0.636, 0.136, 2.71, 0.105, navy)
    k.box(s * 1.285, 4.441, 0.638, 0.101, 2.66, 0.054, navy)
    k.at(s * 1.602, 0, 0.333, (s * Math.PI) / 2, () =>
      glazed(k, 0, 0.862, 0.418, 1.72, { lights: 1, transom: 0.777, sill: trim })
    )
    // Continue the tiled eaves of the street shell over the bay.
    k.box(
      (s * half) / 2,
      5.78 + rise / 2,
      0.219,
      Math.hypot(half, rise) + 0.08,
      0.132,
      1.04,
      trim,
      0,
      0,
      -s * Math.atan2(rise, half)
    )
    k.at(s * 1.51, 0, 0.68, 0, () => lantern(k))
  }
  k.box(0, 5.713, 0.644, 3.41, 0.128, 0.071, navy)
  if (middle) {
    for (const [i, text] of ['THE', 'ROCK'].entries())
      k.sign(0, 6.76 - 0.515 * i, 0.634, i ? 1.76 : 1.18, 0.526, text, 'transparent', '#f6daa0', 0, {
        border: false,
        font: 'Arial,sans-serif',
        weight: 600,
        tracking: 0.095,
      })
  } else k.box(0, 6.763, 0.641, 0.129, 2.002, 0.06, navy)
}

export default {
  id: 'w172294607',
  name: 'The Rock',
  view: [1994.9, 1815.98, 1998.35, 1827.36, 3.94],
  extra(k, { points: p }) {
    k.at(p[3][0], 0, p[3][1], yawOf(p[3], p[4]), () => {
      for (const [i, x] of [1.878, 6.706, 11.534].entries()) k.at(x, 0, 0, 0, () => bay(k, i === 1))
      for (const x of [4.438, 8.974]) {
        k.box(x, 2.742, 0.362, 1.65, 0.127, 0.8, trim)
        for (const s of [-1, 1]) k.rod(x + s * 0.64, 2.29, 0.03, x + s * 0.64, 2.71, 0.538, 0.044, navy, 4)
      }
    })
    k.at(p[4][0], 0, p[4][1], yawOf(p[4], p[5]), () => {
      k.box(2.05, 4.477, 0.068, 1.461, 1.741, 0.109, trim)
      for (const [i, text] of ['THE', 'ROCK'].entries())
        k.sign(2.05, 4.718 - 0.438 * i, 0.135, i ? 1.12 : 0.808, 0.35, text, 'transparent', '#f5dda7', 0, {
          weight: 600,
          tracking: 0.071,
        })
      for (const y of [3.78, 5.163]) k.box(2.05, y, 0.134, 1.294, 0.021, 0.02, gold)
    })
  },
} satisfies BuildingDetail
