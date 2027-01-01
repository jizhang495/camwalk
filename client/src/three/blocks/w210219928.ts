import type { Kit } from '../kit'
import {
  eavesBoard,
  lights,
  onFront,
  opening,
  pipe,
  ridge,
  slope,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { coat, type Point } from '../regional/homeFinish'
import { lightBicycle } from '../regional/stEdmundsCycles'
import type { BuildingDetail } from './types'

// The former convenience on Lammas Land is now a bicycle workshop.
// M. Bullivant, 2019, printed in History of Lammas Land, p.33.
// https://static1.squarespace.com/static/67c7620c2ba7e3286aa30c79/t/67cc51e7920dc00c3f5cd5f8/1741443577734/History%2Bof%2BLammas%2BLand%2BMarch%2B25.pdf#page=33
const timber = '#292524'
const white = '#e9e7dc'
const iron = 'metal:#363836'
const eaves = 2.617,
  peak = 5.61
const tile = coat('agedClay:#815346')
const bands: Bands = [
  [0.582, coat('brick:#aa6f55')],
  [2.71, coat('render:#e6e5df')],
]

function roof(k: Kit, s: Site) {
  const out = 0.412,
    width = s.width,
    depth = 5.471,
    run = depth / 2
  const a: Point = [-out, eaves, out],
    b: Point = [width + out, eaves, out],
    c: Point = [width + out, eaves, -depth - out],
    d: Point = [-out, eaves, -depth - out],
    p: Point = [run, peak, -run],
    q: Point = [width - run, peak, -run]
  slope(k, s, [a, b, q, p], tile, eaves)
  slope(k, s, [b, c, q], tile, eaves)
  slope(k, s, [c, d, p, q], tile, eaves)
  slope(k, s, [d, a, p], tile, eaves)
  ridge(k, p, q, '#955e49', 0.089)
  for (const point of [a, d]) ridge(k, point, p, '#87523f', 0.045)
  for (const point of [b, c]) ridge(k, point, q, '#87523f', 0.045)
  for (let i = 0; i < 4; i++)
    eavesBoard(k, s.ring[i], s.ring[(i + 1) % 4], eaves, {
      trim: timber,
      gutter: iron,
      out: 0.374,
      drop: 0.023,
      ends: [0.376, 0.376],
    })

  // A pair of low clay hoods interrupts the front slope.
  const z = -1.655,
    y = eaves + ((out - z) * (peak - eaves)) / (out + run)
  for (const x of [3.087, 5.094]) {
    k.box(x, y + 0.077, z, 0.381, 0.172, 0.067, '#302820')
    k.box(x, y + 0.201, z - 0.032, 0.474, 0.054, 0.266, '#ac7355', 0.297)
    for (const side of [-1, 1]) {
      const x1 = x + 0.186 * side
      k.tri([x1, y, z + 0.008], [x1, y + 0.192, z + 0.008], [x1, y + 0.207, z - 0.225], '#804e41')
    }
  }
}

function studs(k: Kit, w: number, posts: number[], end = w) {
  for (const x of posts) k.box(x, 1.552, 0.04, 0.136, 1.932, 0.078, timber)
  k.box(end / 2, 0.659, 0.085, end, 0.163, 0.079, timber)
  k.box(end / 2, 1.672, 0.084, end, 0.135, 0.074, timber)
  k.box(w / 2, 2.463, 0.062, w, 0.151, 0.096, timber)
}

function hireSign(k: Kit, x: number) {
  k.box(x, 2.166, 0.147, 2.071, 0.418, 0.106, 'enamel:#eeeade')
  k.sign(x, 2.261, 0.206, 1.931, 0.168, 'CYCLE HIRE / RENTALS', 'transparent', '#312924', 0, {
    height: 0.831,
    weight: 650,
  })
  k.sign(x, 2.071, 0.206, 1.842, 0.134, 'CYCLE SALES / REPAIRS', 'transparent', '#312924', 0, {
    height: 0.814,
    weight: 550,
  })
  k.box(x, 1.157, 0.143, 0.823, 0.852, 0.076, 'enamel:#f1efe3')
  k.sign(x, 1.062, 0.185, 0.664, 0.121, 'CYCLE', 'transparent', timber, 0, { height: 0.971, weight: 530 })
  k.sign(x, 0.847, 0.185, 0.652, 0.201, 'HIRE', 'transparent', timber, 0, { height: 0.958, weight: 680 })
  for (const t of [-0.173, 0.173]) {
    k.cyl(x + t, 1.326, 0.202, 0.12, 0.12, 0.026, timber, 14, Math.PI / 2)
    k.cyl(x + t, 1.326, 0.222, 0.094, 0.094, 0.018, white, 14, Math.PI / 2)
    k.rod(x + t, 1.326, 0.239, x - 0.022, 1.452, 0.239, 0.019, '#994f39', 6)
  }
}

// Through the fixed counter light one can see a repair stand, tools
// and a shelf of parts. The front door stays shut.
function workshop(k: Kit, door: Opening, window: Opening) {
  const { x, w, low, top, deep } = door
  const z = -deep
  k.box(x - 0.621, 1.125, -2.036, 3.145, 2.623, 0.154, '#62594a')
  k.box(x - 0.621, 0.002, -1.016, 3.145, 0.12, 2.041, '#695e4d')
  k.box(x - 0.621, 2.347, -1.016, 3.145, 0.09, 2.047, '#c2b9a7')
  for (const a of [x - 2.132, x + 0.887]) k.box(a, 1.119, -1.036, 0.114, 2.541, 1.942, '#8d836c')
  k.box(x, 2.281, -1.119, 0.926, 0.036, 0.121, '!#ffe5b7')
  k.box(x - 0.143, 1.577, -1.928, 1.775, 1.034, 0.081, 'perforated:#a6916e')
  for (let i = 0; i < 8; i++) {
    const u = x - 0.791 + i * 0.186
    k.box(u, 1.864, -1.874, 0.042, 0.249, 0.042, iron)
    k.box(u, 1.732, -1.872, 0.062, 0.104, 0.06, i % 3 ? '#b4452e' : '#426979')
  }
  k.box(x - 0.434, 0.871, -1.058, 0.04, 1.784, 0.053, iron)
  k.box(x - 0.434, 1.187, -0.943, 0.537, 0.06, 0.139, '#698286')
  k.at(x - 0.073, 0.721, -0.847, -0.108, () => lightBicycle(k, 3))
  k.box(window.x, 1.728, -0.286, 1.008, 0.057, 0.417, '#b48d66')
  for (let i = 0; i < 5; i++) {
    const u = window.x - 0.385 + i * 0.187
    k.box(u, 1.908, -0.238, 0.139, 0.298, 0.107, ['#b8683e', '#e6dab4', '#517982'][i % 3])
    k.box(u, 1.89, -0.181, 0.112, 0.077, 0.008, white)
  }
  lights(k, window, { parts: 1, frame: '#d8d7c6', glass: 'plateGlass:#c1c9bd' })
  lights(k, door, { parts: 1, transom: 2.078, frame: white, glass: 'plateGlass:#c1c9bd' })
  k.box(x, (1.081 + low) / 2, z + 0.052, w - 0.102, 1.081 - low, 0.073, white)
  for (const y of [0.186, 0.97]) k.box(x, y, z + 0.104, w - 0.041, 0.133, 0.048, '#e1dfd5')
  k.box(x, top - 0.131, z + 0.042, w - 0.079, 0.221, 0.087, white)
  k.rod(x + 0.376, 1.011, z + 0.133, x + 0.376, 1.332, z + 0.133, 0.019, 'metal:#b0aa97', 7)
  for (const y of [1.026, 1.312]) k.rod(x + 0.376, y, z + 0.064, x + 0.376, y, z + 0.13, 0.017, iron, 6)
  k.box(x, 0.026, -0.012, w + 0.079, 0.068, 0.271, 'stone:#a8a393')
}

function shell(k: Kit, s: Site) {
  const narrow = (x: number) => opening(x, 0.539, 1.758, 2.366, 0.093)
  const front = [0.961, 2.212, 5.561, 6.194, 7.428].map(narrow)
  const counter = opening(2.933, 0.944, 1.738, 2.381, 0.117)
  const door = opening(4.315, 1.068, -0.003, 2.301, 0.146)
  for (let i = 0; i < 4; i++) {
    const p = s.ring[i],
      q = s.ring[(i + 1) % 4]
    const ops =
      i === 2
        ? front
        : i === 3
          ? [counter, door]
          : i === 0
            ? [1.843, 4.19, 6.529].map(narrow)
            : [1.019, 3.802].map(narrow)
    wall(k, s, p, q, { tops: eaves, bands, ops }, (w) => {
      if (i === 3) {
        studs(k, w, [0.102, 0.491, 2.074, 2.414, 3.544, 3.709, 4.956, w - 0.096], 3.764)
        for (const y of [0.659, 1.672]) k.box((4.894 + w) / 2, y, 0.083, w - 4.894, 0.139, 0.08, timber)
        workshop(k, door, counter)
      } else {
        const posts =
          i === 2
            ? [0.098, 0.532, 1.413, 1.793, 3.038, 3.527, 4.722, 5.154, 6.596, 6.949, 7.854, w - 0.091]
            : i === 1
              ? [0.105, 0.508, 1.431, 2.637, 3.293, 4.281, w - 0.095]
              : [0.096, 0.528, 1.319, 2.289, 3.721, 4.711, 5.952, 7.059, w - 0.091]
        studs(k, w, posts)
        for (const o of ops) lights(k, o, { parts: 1, frame: '#c3c4b7', glass: 'glass:#808d8b' })
        if (i === 2) {
          for (const u of [0.113, w - 0.078]) pipe(k, u, -0.143, 2.593, 0.166, iron, 0.049)
          hireSign(k, 4.117)
        }
      }
    })
  }
  roof(k, s)
}

export default {
  id: 'w210219928',
  name: 'City Cycle Hire',
  view: [-337.257, 665.936, -326.1, 664.24, 1.613],
  eaves,
  roofRise: peak - eaves,
  wall: 'render:#e6e5df',
  roof: 'agedClay:#815346',
  mass(k, site) {
    onFront(k, site, 2, (s) => shell(k, s))
    return true
  },
} satisfies BuildingDetail
