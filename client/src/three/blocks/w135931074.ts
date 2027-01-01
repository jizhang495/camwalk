import type { Kit } from '../kit'
import { panel } from '../regional/millPanels'
import { counter } from './displayJoinery'
import type { BuildingDetail } from './types'

// D10 B262. The front and narrow return are from the former office.
// The public register and takeaway listing replace its obsolete fascias.
// https://www.geograph.org.uk/photo/4270377
// https://ratings.food.gov.uk/business/2021784
const brick = 'paintedStock:#e6e0c7'
const frame = '#f0ece0'
const fascia = 'enamel:#33353d'
const tile = 'slate:#625d56'
const steel = 'metal:#a9a698'
const glass = 'plateGlass:#92a1a2'
const head = 2.177

function takeaway(k: Kit) {
  // One room wraps around the corner. Leave the side doorway clear.
  for (const y of [-0.026, 2.715]) k.box(2.069, y, -2.244, 4.079, 0.052, 4.468, '#b8ae98')
  k.box(0.033, 1.363, -2.224, 0.105, 2.715, 4.348, '#e9dec6')
  k.box(2.057, 1.344, -4.454, 4.154, 2.725, 0.121, '#b7b1a7')
  k.box(1.63, 1.074, -4.18, 2.961, 0.91, 0.477, steel)
  for (const x of [1.042, 2.46]) {
    k.box(x, 2.126, -4.367, 1.326, 0.716, 0.095, fascia)
    for (let i = 0; i < 4; i++) {
      panel(k, x - 0.143, 2.362 - i * 0.151, -4.316, 0.827 - i * 0.046, 0.047, '#e8dabb')
      panel(k, x + 0.492, 2.362 - i * 0.151, -4.316, 0.174, 0.048, '#efa95d')
    }
    k.box(x, 2.652, -1.331, 1.029, 0.047, 0.163, 'light:#ffe8cc')
  }
  k.at(2.272, 0, -2.977, 0, () => counter(k, 3.391, '#795949', steel))
  k.box(1.183, 1.164, -2.906, 1.092, 0.449, 0.446, 'glass:#949586')
  k.box(1.183, 1.421, -2.906, 1.135, 0.093, 0.469, steel)
  k.box(1.183, 1.359, -2.693, 0.942, 0.024, 0.047, 'light:#fbd891')
  for (let i = 0; i < 4; i++) k.box(1.718, 0.974 + i * 0.077, -2.861, 0.254, 0.071, 0.206, '#d0b88c')
}

function window(k: Kit, x: number, w: number) {
  k.box(x, 0.175, 0.014, w, 0.813, 0.176, brick)
  panel(k, x, 1.348, -0.023, w, 1.598, glass)
  for (const u of [-w / 2, 0, w / 2]) k.box(x + u, 1.362, 0.036, 0.084, 1.692, 0.114, frame)
  for (const y of [0.533, 2.146]) k.box(x, y, 0.056, w + 0.141, 0.075, 0.164, frame)
  k.box(x, 0.456, 0.081, w + 0.214, 0.073, 0.244, 'stone:#c8bfaa')
}

function upper(k: Kit, x: number, w: number) {
  panel(k, x, 4.362, 0.022, w, 1.082, 'glass:#9ca4a3')
  for (const u of [-0.5, -0.192, 0.19, 0.5]) k.box(x + u * w, 4.362, 0.064, 0.078, 1.141, 0.097, frame)
  for (const y of [3.82, 4.893]) k.box(x, y, 0.068, w + 0.051, 0.077, 0.124, frame)
  k.box(x, 4.581, 0.054, w * 0.388, 0.068, 0.089, frame)
  k.box(x, 3.731, 0.057, w + 0.161, 0.094, 0.216, 'stone:#b8b09e')
}

function turn(k: Kit) {
  window(k, 0.686, 1.198)
  panel(k, 1.896, 1.266, -0.023, 1.027, 1.736, glass)
  k.box(1.896, 0.183, 0.027, 0.994, 0.664, 0.129, frame)
  for (const x of [1.392, 2.401]) k.box(x, 1.082, 0.036, 0.088, 2.237, 0.142, frame)
  for (const y of [0.479, 2.117]) k.box(1.896, y, 0.057, 0.997, 0.109, 0.159, frame)
  k.box(2.272, 1.117, 0.126, 0.049, 0.416, 0.049, steel)
  k.box(1.883, 0.034, 0.044, 1.167, 0.079, 0.226, 'stone:#a3a299')
  k.box(1.366, 3.026, 0.084, 2.911, 0.744, 0.198, fascia)
  for (const x of [3.499, 6.733]) upper(k, x, 0.848)
  k.box(4.208, 1.633, 0.024, 0.683, 0.918, 0.079, 'glass:#929692')
  k.box(4.208, 1.124, 0.051, 0.779, 0.107, 0.163, frame)
  k.cyl(6.027, 2.741, 0.052, 0.052, 0.052, 5.637, steel, 8)
}

export default {
  id: 'w135931074',
  name: 'TFC Cambridge',
  tenantUnverified: true,
  view: [1980.308, -1860.296, 1983.301, -1857.555, 1.681],
  eaves: 5.345,
  roofRise: 0,
  roof: tile,
  wall: brick,
  shopOpenings: [
    { from: [1984.8, -1859], to: [1982, -1856], head, span: [0.086, 0.854] },
    { from: [1982, -1856], to: [1987.9, -1850.5], head, span: [0.008, 0.302] },
  ],
  facade(k, { a, w }) {
    if (a[0] === 1984.8)
      k.at(-w / 2, 0, 0, 0, () => {
        takeaway(k)
        window(k, 1.928, 3.154)
        upper(k, 2.227, 1.817)
        k.box(w / 2, 3.026, 0.097, w + 0.099, 0.744, 0.187, fascia)
        k.sign(w / 2, 3.027, 0.198, 1.14, 0.431, 'TFC', 'transparent', frame, 0, { weight: 700 })
        k.box(w / 2, 5.297, 0.091, w + 0.137, 0.113, 0.183, 'metal:#605b4e')
        k.box(3.736, 3.623, 0.097, 0.167, 0.189, 0.218, '#c4bb97')
        for (let i = 0; i < 13; i++) k.box(0.196 + i * 0.31, 5.217, 0.088, 0.093, 0.138, 0.154, brick)
      })
    if (a[0] === 1982) k.at(-w / 2, 0, 0, 0, () => turn(k))
    return true
  },
  extra(k) {
    k.at(1984.8, 0, -1859, Math.atan2(-3, -2.8), () => {
      for (const s of [-1, 1]) k.box(1.978, 6.508, -4.051 + s * 2.071, 4.445, 0.113, 4.866, tile, s * 0.539)
      k.tri([4.104, 5.34, 0], [4.099, 5.34, -8.07], [4.101, 7.782, -4.051], brick)
      k.box(1.963, 7.761, -4.051, 4.451, 0.129, 0.211, tile)
      const stock = 'gault:#8d7c61'
      k.box(1.131, 7.851, -3.477, 1.201, 1.888, 0.766, stock)
      k.box(1.131, 8.719, -3.477, 1.292, 0.224, 0.849, stock)
      for (const x of [0.741, 1.131, 1.521]) {
        k.cyl(x, 9.058, -3.477, 0.12, 0.151, 0.469, '#ae825f', 8)
        k.cyl(x, 9.271, -3.477, 0.141, 0.145, 0.077, '#bb8762', 8)
      }
    })
  },
} satisfies BuildingDetail
