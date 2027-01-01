import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { pitched } from '../regional/placeParts'
import { run } from './grantchesterCottages'
import { plainSash, sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// The blue door and dark side gate in the more recent Bidwells view
// supersede the earlier green door on Ivy Dene.
// https://historicengland.org.uk/listing/the-list/list-entry/1162891
// https://www.zoopla.co.uk/for-sale/details/62004146/
const wall = 'render:#d7c7b8'
const brick = 'gault:#bda47d'
const roof = 'slate:#655d53'
const paint = '#f1eee0'
const eaves = 5.606
const ridge = 7.784

function door(k: Kit, x: number) {
  // Narrow glazed panels and a fluted timber case surround the blue entrance.
  const panel = '#294553'
  const face = '#37586b'
  k.box(x, 1.136, 0.009, 1.043, 2.346, 0.069, '#403b32')
  k.box(x, 1.141, 0.046, 0.921, 2.243, 0.067, face)
  for (const s of [-1, 1]) {
    const u = x + s * 0.215
    k.box(u, 1.959, 0.087, 0.302, 0.344, 0.049, 'glass:#343a3b')
    for (const [y, h] of [
      [0.551, 0.758],
      [1.339, 0.656],
    ]) {
      k.box(u, y, 0.078, 0.317, h, 0.064, panel)
      k.box(u, y, 0.101, 0.253, h - 0.069, 0.057, face)
    }
  }
  k.box(x, 0.925, 0.129, 0.313, 0.065, 0.064, 'metal:#867350')
  k.ball(x - 0.397, 0.992, 0.177, 0.044, 0.045, 0.053, 'metal:#857048')
  for (const s of [-1, 1]) {
    const u = x + s * 0.604
    k.box(u, 1.194, 0.084, 0.223, 2.463, 0.161, paint)
    for (const dx of [-0.063, 0, 0.063]) k.box(u + dx, 1.176, 0.167, 0.019, 2.297, 0.037, '#d3c8b2')
    for (const [y, h, w] of [
      [0.092, 0.219, 0.254],
      [2.317, 0.062, 0.264],
      [2.526, 0.157, 0.241],
    ])
      k.box(u, y, 0.117, w, h, 0.195, paint)
  }
  k.box(x, 2.472, 0.084, 1.427, 0.316, 0.169, paint)
  k.box(x, 2.327, 0.143, 1.537, 0.054, 0.188, paint)
  k.box(x, 2.669, 0.149, 1.598, 0.074, 0.26, 'stone:#958878')
  k.sign(x, 2.426, 0.191, 0.492, 0.102, 'IVY DENE', '#403b33', '#f2ebd6')
  k.box(x - 0.956, 2.389, 0.188, 0.072, 0.459, 0.111, 'metal:#403c34')
  k.cyl(x - 0.958, 2.453, 0.324, 0.104, 0.073, 0.237, 'glass:#827963', 5)
  k.cyl(x - 0.958, 2.616, 0.324, 0.018, 0.128, 0.121, '#433f35', 5)
  k.box(x, 0.036, 0.233, 1.237, 0.091, 0.521, 'stone:#928574')
}

function sash(k: Kit, x: number, y: number) {
  k.box(x, y, 0.012, 1.11, 1.882, 0.048, '#8a7969')
  sashWindow(k, x, y, 0.039, 1.034, 1.852, 3, paint)
  k.box(x, y - 0.989, 0.074, 1.178, 0.098, 0.174, paint)
  k.box(x, y + 0.953, 0.053, 1.147, 0.077, 0.126, paint)
}

function pots(k: Kit, x: number, z: number) {
  const cap = 'stock:#967956'
  k.box(x, 7.649, z, 1.153, 1.543, 0.784, cap)
  for (const y of [7.827, 8.252, 8.432]) k.box(x, y, z, 1.28, 0.121, 0.899, 'stock:#816247')
  for (const [dx, dz, h, t] of [
    [-0.313, 0.177, 0.541, '#af7d4e'],
    [0.208, 0.175, 0.865, '#b48659'],
    [0.117, -0.211, 0.788, 'brick:#87432e'],
  ] as const) {
    k.cyl(x + dx, 8.451 + h / 2, z + dz, 0.153, 0.173, h, t, 8)
    k.cyl(x + dx, 8.451 + h, z + dz, 0.174, 0.174, 0.078, t, 8)
    k.cyl(x + dx, 8.493 + h, z + dz, 0.121, 0.121, 0.008, '#37322c', 8)
  }
}

export default {
  id: 'w179425601',
  name: 'Ivy Dene, Grantchester',
  view: [-1501.884, 2996.696, -1487.6, 2994.21, 3.131],
  wall,
  roof,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    const base = k.scope === 'district' ? k.ground(-1486.117, 2994.935) - foundationLevel(site) : 0
    k.at(0, base, 0, 0, () =>
      run(k, p[2], p[3], (w) => {
        const d = 8.296,
          h = 0.592
        k.box(w / 2, -0.021, -d / 2, w + 0.049, 1.238, d + 0.051, brick)
        k.box(w / 2, (h + eaves) / 2, -d / 2, w, eaves - h, d, wall)
        k.at(w / 2, 0, -d / 2, Math.PI / 2, () =>
          pitched(k, {
            w: d / 2,
            d: w / 2,
            hips: [d / 2 - 0.095, d / 2 - 0.095],
            eaves,
            ridge,
            over: 0.243,
            verge: 0.276,
            wall,
            finish: roof,
            trim: '#3d3a35',
          })
        )
        pots(k, w / 2, -d / 2)
        sash(k, 2.661, 4.357)
        sash(k, 6.273, 4.357)
        sash(k, 2.661, 1.521)
        door(k, 6.272)
        k.cyl(4.474, 5.061, 0.082, 0.147, 0.147, 0.111, paint, 6, Math.PI / 2)
        k.box(4.474, 4.96, 0.14, 0.163, 0.048, 0.047, '#263b5e')
        k.rod(w + 0.019, 0.209, -5.619, w + 0.019, 5.547, -5.617, 0.009, '#675950', 5)
        k.box(w + 0.054, 2.412, -5.618, 0.093, 0.121, 0.123, paint)
        k.at(w, 0, -d, Math.PI, () => {
          for (const x of [1.832, 5.712])
            for (const y of [1.549, 4.199]) plainSash(k, x, y, 0.019, 1.063, 1.679)
        })
      })
    )
    return true
  },
} satisfies BuildingDetail
