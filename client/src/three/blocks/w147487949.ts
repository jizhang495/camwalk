import type { Kit } from '../kit'
import { limestone } from '../limestone'
import { foliage, leafyShrub } from '../plants'
import { panel } from '../wallPanel'
import { iron, lead, sides, white } from './christsCourts'
import { collegeGlazing } from './collegeGlazing'
import type { BuildingDetail } from './types'

// First Court, looking towards the chapel clock. The last bay lines up
// with the mapped break just short of the chapel return.
const bays = [-9.2, -6.94, -4.67, -2.4, -0.1, 2.19, 4.6, 7.14, 9.53]
const entrance = bays[bays.length - 1]
const ashlar = limestone('#947c51', 0.31)
const worn = limestone('#7f6a4e', 0.64)
const freestone = limestone('#a28c68', 0.24)
const sill = limestone('#bcad92', 0.15)
const paint = '#d5d2c8'
const slate = 'slate:#958064'

function sash(k: Kit, x: number, low: number, seed: number) {
  const y = low + 0.83
  // A three-by-five sash, recessed behind the projecting stone jambs.
  panel(k, x, y, 0.032, 1.13, 1.66, paint)
  collegeGlazing(k, x, y, 0.064, 1.02, 1.55, { style: 'sash', seed, rail: 0.4, curtain: 'open' })
  for (const s of sides) panel(k, x + s * 0.17, y, 0.077, 0.032, 1.56, paint)
  for (let i = 1; i < 5; i++) {
    panel(k, x, low + 0.055 + 0.31 * i, 0.086, 1.03, i === 2 ? 0.062 : 0.03, paint)
  }
  k.box(x, low - 0.052, 0.139, 1.36, 0.104, 0.278, sill)
  k.box(x, low + 1.744, 0.11, 1.31, 0.168, 0.181, freestone)
}

function doorway(k: Kit) {
  // Dark inner leaves behind a deep stone surround and triangular hood.
  panel(k, 0, 1.337, 0.044, 1.25, 2.69, '#181714')
  k.box(0, 0.05, 0.27, 1.61, 0.1, 0.51, worn)
  for (const s of sides) {
    k.box(s * 0.53, 1.36, 0.099, 0.18, 2.51, 0.102, 'matte:#573c2a')
    k.box(s * 0.719, 1.38, 0.188, 0.205, 2.76, 0.367, worn)
    k.box(s * 0.72, 1.41, 0.369, 0.092, 2.62, 0.061, freestone)
    k.box(s * 0.721, 2.694, 0.241, 0.304, 0.119, 0.418, freestone)
  }
  k.box(0, 2.811, 0.213, 1.756, 0.151, 0.389, worn)
  k.box(0, 2.942, 0.306, 1.93, 0.113, 0.593, freestone)
  k.tri([-0.88, 2.99, 0.37], [0.88, 2.99, 0.37], [0, 3.412, 0.37], worn)
  for (const s of sides) {
    k.box(s * 0.442, 3.223, 0.298, 1.061, 0.117, 0.573, freestone, 0, 0, -s * 0.445)
  }
}

function courtWall(k: Kit, w: number, h: number) {
  // Leave real reveals around each opening. The shell backs the recesses.
  function stone(left: number, right: number, low: number, high: number, tint = ashlar) {
    k.box((left + right) / 2, (low + high) / 2, 0.086, right - left, high - low, 0.172, tint)
  }
  const jamb = entrance - 0.625
  stone(-w / 2, jamb, -0.05, 0.4, worn)
  stone(-w / 2, jamb, 0.4, 0.87)
  stone(entrance + 0.625, w / 2, -0.05, 0.87)
  stone(-w / 2, jamb, 2.53, 3.64)
  stone(jamb, entrance + 0.625, 2.66, 3.64)
  stone(entrance + 0.625, w / 2, 2.53, 3.64)
  stone(-w / 2, w / 2, 5.3, h - 1.935)
  for (const low of [0.87, 3.64]) {
    let left = -w / 2
    for (const [i, x] of bays.entries()) {
      const door = low < 1 && x === entrance
      const half = door ? 0.625 : 0.565
      stone(left, x - half, low, low + 1.66)
      if (!door) sash(k, x, low, i + (low < 1 ? 2 : 10))
      left = x + half
    }
    stone(left, w / 2, low, low + 1.66)
  }
  k.at(entrance, 0, 0, 0, () => doorway(k))
  k.box(5.74, 2.73, 0.292, 0.074, 0.465, 0.269, iron)
  k.box(5.74, 2.858, 0.453, 0.18, 0.257, 0.176, 'glass:#857964')
  k.box(5.74, 3.011, 0.453, 0.241, 0.067, 0.241, iron)
  const shrub = foliage('#445729')
  for (const [x, width, height] of [
    [3.66, 1.62, 3.18],
    [4.22, 1.22, 0.74],
    [6.89, 1.52, 1.43],
    [7.46, 1.31, 1.72],
    [8.04, 1.24, 2.61],
  ]) {
    leafyShrub(k, [x, 0, 0.69], width, height, shrub, { seed: Math.round(x * 53), cards: 66 })
  }
}

// Shallower than the Lodge dormers. Paired casements are tucked behind
// the cornice, with a bright projecting fascia along both rakes.
function attic(k: Kit, x: number, y: number) {
  k.box(x, y + 0.34, -0.19, 1.23, 0.756, 1.68, white)
  for (const s of sides) {
    const cx = x + 0.282 * s
    panel(k, cx, y + 0.328, 0.665, 0.472, 0.552, 'glass:#475159')
    panel(k, cx, y + 0.328, 0.674, 0.025, 0.552, paint)
    panel(k, cx, y + 0.328, 0.683, 0.472, 0.034, paint)
    k.box(x + s * 0.302, y + 0.963, -0.101, 0.892, 0.084, 1.742, slate, 0, 0, -s * 0.652)
    k.box(x + s * 0.302, y + 0.963, 0.793, 0.892, 0.074, 0.054, white, 0, 0, -s * 0.652)
  }
  k.box(x, y + 0.707, 0.674, 1.347, 0.08, 0.192, white)
  k.tri([x - 0.61, y + 0.71, 0.65], [x + 0.61, y + 0.71, 0.65], [x, y + 1.195, 0.65], freestone)
}

function courtRoof(k: Kit, w: number, h: number) {
  // Keep the surveyed ridge and the street-facing slope. Return the court
  // pitch over the wall head, down to the projecting cornice.
  k.box(0, h - 1.868, 0.171, w, 0.14, 0.359, worn)
  k.box(0, h - 1.742, 0.247, w, 0.112, 0.508, sill)
  k.box(0, h - 1.471, 0.181, w, 0.43, 0.367, freestone)
  k.box(0, h - 1.217, 0.357, w, 0.089, 0.742, lead)
  function slope(z: number, y: number, run: number, rise: number) {
    k.box(0, y + rise / 2, z - run / 2, w, 0.072, Math.hypot(run, rise), slate, Math.atan2(rise, run))
  }
  slope(0.67, h - 1.195, 0.705, 1.273)
  slope(-0.035, h + 0.078, 3.815, 1.904)
  k.box(0, h + 1.982, -3.85, w, 0.113, 0.153, lead)
  for (const x of [-8.67, -4.43, -0.21, 4.23, 6.98]) attic(k, x, h - 1.143)
}

export default {
  id: 'w147487949',
  name: "Christ's College First Court",
  view: [321.77, -152.81, 312.22, -171.39, 4.2],
  facade(k, { x, z, w, h }) {
    // EastFrontages still owns the Great Gate, street range and Christ's Lane.
    if (Math.abs(x - 307.465) > 0.1 || Math.abs(z + 166.255) > 0.1) return false
    courtWall(k, w, h)
    courtRoof(k, w, h)
    return true
  },
} satisfies BuildingDetail
