import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  onFront,
  opening,
  pipe,
  sill,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { coat, face, sheet } from '../regional/homeFinish'
import { casement } from '../regional/homeFronts'
import { cover, strip } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// 82 Arbury Road. The oblique view through the drive shows a shallow
// glazed porch and a second door behind the pair of entrance lights.
// https://www.klook.com/en-US/hotels/detail/323556-north-cambridge-guesthouse/
const cream = 'render:#f2e5c3'
const white = 'enamel:#f8f6f1'
const iron = 'metal:#242630'
const timber = 'matte:#68422e'
const bands: Bands = [
  [0.093, coat('board:#282529')],
  [8.988, coat(cream)],
]
const slate = coat('slate:#686972')
const eaves = 5.819
const ridge = 8.594

function lantern(k: Kit, x: number) {
  k.box(x, 2.289, 0.059, 0.121, 0.204, 0.102, iron)
  k.box(x, 2.241, 0.147, 0.036, 0.044, 0.188, iron)
  k.cyl(x, 2.297, 0.236, 0.109, 0.061, 0.155, 'light:#fff0c8', 6)
  k.cyl(x, 2.181, 0.236, 0.073, 0.023, 0.074, iron, 6)
  k.cyl(x, 2.411, 0.236, 0.039, 0.136, 0.084, iron, 6)
  k.cyl(x, 2.478, 0.236, 0.023, 0.024, 0.078, iron, 6)
  for (const s of [-1, 1]) k.rod(x + s * 0.058, 2.193, 0.246, x + s * 0.106, 2.372, 0.246, 0.011, iron, 5)
}

function glazing(k: Kit, bars: number[], z: number, low = 0.97) {
  const l = bars[0],
    r = bars[bars.length - 1]
  sheet(k, l, r, low, 2.829, z, 'plateGlass:#8da4a8')
  for (const x of bars) k.box(x, (low + 2.83) / 2, z + 0.042, 0.081, 2.83 - low, 0.094, white)
  for (const y of [low + 0.045, 2.215, 2.785]) k.box((l + r) / 2, y, z + 0.051, r - l, 0.083, 0.103, white)
}

function curtains(k: Kit, x: number, w: number) {
  for (let i = 0; i < 8; i++) {
    const l = x - w / 2 + (w * i) / 8
    const tint = i % 2 ? 'matte:#acbfc9' : 'matte:#c9d7da'
    sheet(k, l, l + w / 8 + 0.004, 0.989, 2.769, -0.156 - (i % 2) * 0.037, tint)
  }
}

function porch(k: Kit, s: Site) {
  wall(k, s, [0.225, -0.286], [3.307, -0.286], { tops: 0.962, bands })
  wall(k, s, [5.994, -0.286], [8.112, -0.286], { tops: 0.962, bands })
  wall(k, s, [0.225, -1.457], [0.225, -0.286], { tops: 0.962, bands })
  wall(k, s, [8.112, -0.286], [8.112, -1.457], { tops: 0.962, bands })
  k.at(0, 0, -0.286, 0, () => {
    glazing(k, [0.275, 0.63, 1.336, 2.764, 3.316], 0)
    glazing(k, [5.968, 6.668, 7.406, 8.073], 0)
    glazing(k, [3.316, 4.231, 5.088, 5.968], 0.017, 0.086)
    for (const x of [3.764, 5.534]) {
      k.box(x, 0.927, 0.062, 0.891, 0.103, 0.113, white)
      sheet(k, x - 0.396, x + 0.396, 0.17, 0.862, 0.01, 'glass:#a1abac')
    }
    k.box(4.986, 1.26, 0.153, 0.029, 0.391, 0.039, 'metal:#aaa28e')
    for (const y of [1.118, 1.404]) k.box(4.986, y, 0.11, 0.027, 0.033, 0.091, 'metal:#afa490')
    for (const x of [0.25, 8.094]) k.box(x, 1.898, 0.053, 0.148, 1.9, 0.131, white)
    for (const [x, rz] of [
      [0.225, -Math.PI / 2],
      [8.112, Math.PI / 2],
    ]) {
      k.at(x, 0, x < 1 ? -1.135 : 0, rz, () => {
        glazing(k, [0.023, 1.106], 0.015)
        curtains(k, 0.546, 1.229)
        k.box(0.568, 0.951, -0.016, 1.212, 0.072, 0.198, white)
        k.box(0.569, 2.896, 0.079, 1.429, 0.211, 0.192, iron)
      })
    }
    for (const [x, w] of [
      [1.751, 3.208],
      [7.057, 2.199],
    ])
      k.box(x, 0.953, 0.044, w, 0.079, 0.188, white)
    for (const [x, w] of [
      [0.788, 1.067],
      [3.031, 0.584],
      [6.311, 0.617],
      [7.742, 0.707],
    ])
      curtains(k, x, w)
    for (const x of [3.313, 5.959]) lantern(k, x)
    k.sign(5.508, 0.937, 0.135, 0.156, 0.099, '82', 'transparent', '#242731', 0, {
      border: false,
      height: 0.766,
      pixelsPerMetre: 430,
    })
    k.box(6.322, 0.693, 0.063, 0.231, 0.139, 0.051, 'metal:#534f48')
    k.sign(6.322, 0.694, 0.095, 0.174, 0.111, '82', 'transparent', '#d1c5aa', 0, {
      border: false,
      height: 0.799,
      pixelsPerMetre: 430,
    })
    k.box(4.156, 2.881, 0.078, 8.217, 0.197, 0.216, iron)
    k.box(4.156, 3.001, 0.084, 8.276, 0.051, 0.267, 'metal:#888274')
    k.box(4.167, 2.887, -0.617, 8.126, 0.216, 1.417, 'matte:#c2b8a5')
    k.box(4.648, 0.022, 0.018, 2.81, 0.149, 0.371, 'matte:#847569')

    // Behind the white outer screen the inner entrance remains shut.
    // No part of the guest accommodation is visible through this lobby.
    k.box(4.176, 0.022, -1.193, 7.856, 0.128, 2.396, 'matte:#817266')
    k.box(4.178, 2.731, -1.768, 7.862, 0.137, 1.299, 'matte:#bdad96')
    for (const x of [0.308, 8.031]) k.box(x, 1.416, -1.777, 0.137, 2.807, 1.269, 'render:#c6ba9e')
    k.box(4.147, 1.378, -2.339, 7.826, 2.754, 0.147, 'render:#baac94')
    for (const [x, w] of [
      [2.303, 1.323],
      [4.616, 1.116],
      [6.677, 1.265],
    ]) {
      const y = x < 3 || x > 6 ? 0.967 : 0.086
      casement(k, x, y, w, 2.191 - y, -2.215, 1, 'plain', white, 8)
      k.box(x, 1.012, -2.163, w, 0.067, 0.076, white)
    }
    k.box(4.593, 0.096, -0.829, 1.253, 0.026, 1.041, 'matte:#494445')
    k.box(2.247, 0.594, -1.543, 1.317, 1.013, 0.382, 'matte:#6b4431')
    k.box(2.247, 1.135, -1.543, 1.413, 0.073, 0.439, 'matte:#98745a')
    k.cyl(2.442, 1.272, -1.469, 0.103, 0.081, 0.211, 'matte:#684535', 8)
    k.cyl(2.442, 1.429, -1.469, 0.066, 0.116, 0.144, 'matte:#586137', 7)
  })
}

function windowPane(k: Kit, o: Opening, parts = 1) {
  const sky = o.low > 3.5 && o.x < 7 ? 'glass:#97afb5' : undefined
  casement(k, o.x, o.low, o.w, o.top - o.low, -o.deep, parts, 'plain', white, Math.round(o.x * 3), 0.057, sky)
  sill(k, o, 'honedStone:#dfd1b6', 0.054, 0.066, 0.071)
  k.box(o.x, o.top + 0.038, 0.013, o.w + 0.121, 0.057, 0.072, 'render:#d0c19f')
}

function front(k: Kit, s: Site) {
  const upper = [1.943, 4.646, 6.954, 10.243, 12.721].map((x) => opening(x, 1.151, 4.143, 5.301, 0.084))
  wall(k, s, [0.044, -1.416], [14.604, -1.416], { tops: eaves, bands, ops: upper, base: 2.874 }, () => {
    for (const o of upper) windowPane(k, o)
    pipe(k, 0.018, -0.158, 6.018, 0.117, iron)
    pipe(k, 8.371, -0.176, 6.081, 0.125, iron, 0.059)
    pipe(k, 8.097, -0.164, eaves, 0.071, iron, 0.032)
    strip(k, [8.371, 2.986, 0.134], [8.837, 3.067, 0.141], 0.106, 0.096, iron)
    strip(k, [8.838, 3.067, 0.141], [9.094, 3.312, 0.04], 0.106, 0.096, iron)
    k.box(5.652, 5.547, 0.136, 0.088, 0.141, 0.216, iron)
    k.cyl(5.653, 5.539, 0.277, 0.061, 0.067, 0.133, 'enamel:#d9d5cf', 7, Math.PI / 2)
    k.box(7.271, 5.742, 0.091, 14.841, 0.137, 0.177, iron)
  })
  wall(k, s, [0.044, -1.416], [0.274, -1.416], { tops: 2.885, bands })
  wall(k, s, [8.089, -1.416], [8.769, -1.416], { tops: 2.885, bands })
  wall(k, s, [12.932, -1.416], [14.593, -1.416], { tops: 2.885, bands })
  wall(k, s, [14.593, -1.416], [14.593, -0.286], { tops: 2.952, bands })
  const east = opening(1.057, 1.086, 0.972, 2.155, 0.119)
  wall(k, s, [14.593, -0.286], [17.323, -0.286], { tops: 2.952, bands, ops: [east] }, () => {
    windowPane(k, east, 2)
    k.box(1.359, 2.895, 0.041, 2.808, 0.262, 0.137, iron)
    pipe(k, 1.029, 2.873, 3.318, 0.109, iron)
    pipe(k, 1.283, 2.873, 3.318, 0.109, iron)
    k.box(1.148, 2.421, 0.248, 0.279, 0.077, 0.113, iron)
    for (const x of [1.029, 1.283]) {
      k.box(x, 2.864, 0.229, 0.041, 0.884, 0.079, iron)
      k.box(x, 3.302, 0.099, 0.051, 0.051, 0.383, iron)
    }
    pipe(k, 1.139, 0.839, 2.421, 0.155, iron, 0.027)
  })
  porch(k, s)
}

// The photographs show the timber gates folded back against the two
// walls. Model them shut at the existing private drive boundary.
function drive(k: Kit, s: Site) {
  const left = 8.77,
    right = 12.929,
    x = (left + right) / 2
  wall(k, s, [left, -1.416], [9.57, -8.815], { tops: 2.876, bands })
  wall(k, s, [12.49, -8.723], [right, -1.416], { tops: 2.876, bands })
  k.box(x, 2.958, -5.088, 4.214, 0.181, 7.468, 'render:#c6b79b')
  k.box(x, 0.007, -4.713, 4.267, 0.068, 8.53, 'aggregate:#91887b')
  for (let i = 0; i < 6; i++) k.box(x, 2.857, -1.62 - i * 1.337, 4.164, 0.019, 0.029, 'matte:#8a7b6b')
  for (const u of [left, right]) {
    k.box(u, 1.349, -1.095, 0.167, 2.874, 0.727, timber)
    for (const y of [0.473, 1.979]) k.box(u, y, -0.713, 0.149, 0.082, 0.057, iron)
  }
  for (const side of [-1, 1]) {
    const u = x + side * 1.002
    k.box(u, 1.146, -0.841, 1.998, 2.167, 0.074, 'matte:#36231e')
    for (let i = 0; i < 14; i++)
      k.box(u + (i - 6.5) * 0.143, 1.146, -0.786, 0.137, 2.149, 0.043, i % 3 ? timber : 'matte:#774c38')
    for (const y of [0.193, 2.127]) k.box(u, y, -0.748, 1.986, 0.13, 0.065, timber)
    for (const shift of [-0.923, 0.921]) k.box(u + shift, 1.142, -0.742, 0.105, 2.159, 0.087, timber)
  }
  k.box(x, 1.107, -0.661, 0.293, 0.081, 0.087, iron)
  k.sign(right, 1.556, -0.677, 0.145, 0.097, '82', 'transparent', '#e5d7b6', 0, {
    border: false,
    pixelsPerMetre: 490,
  })
}

function rear(k: Kit, s: Site) {
  const flat = 3.197
  function lowWall(a: Vec2, b: Vec2, h: number, xs: number[]) {
    const ops = xs.map((x) => opening(x, 1.166, 1.048, 2.213, 0.113))
    wall(k, s, a, b, { tops: h, bands, ops }, () => {
      for (const o of ops) windowPane(k, o, 2)
      pipe(k, 0.145, -0.178, h, 0.069, iron)
    })
  }
  lowWall([17.323, -0.286], [17.345, -12.355], 2.936, [2.293, 5.627, 9.79])
  lowWall([17.345, -12.355], [12.518, -12.346], 2.936, [1.319, 3.489])
  lowWall([12.518, -12.346], [12.49, -8.723], 2.936, [1.834])
  k.box(14.909, 2.962, -6.889, 5.051, 0.123, 11.081, 'matte:#535354')
  k.box(16.011, 2.962, -0.781, 2.847, 0.123, 1.135, 'matte:#535354')
  lowWall([9.571, -8.815], [9.656, -18.904], flat, [1.388, 4.212, 7.821])
  lowWall([9.656, -18.904], [1.064, -18.91], flat, [1.86, 4.457, 7.044])
  lowWall([1.064, -18.91], [0.992, -8.68], flat, [1.572, 4.308, 7.24])
  k.box(5.332, flat, -13.789, 8.946, 0.144, 10.492, 'matte:#555653')
  wall(k, s, [0.992, -8.68], [0.07, -8.668], { tops: 2.889, bands })
  const upper = [1.672, 4.778, 7.782, 10.347, 12.896].map((x) => opening(x, 1.149, 4.027, 5.269))
  wall(k, s, [14.606, -8.788], [0.07, -8.668], { tops: eaves, bands, ops: upper, base: 2.862 }, () => {
    for (const o of upper) windowPane(k, o, 2)
    k.box(7.265, eaves - 0.065, 0.082, 14.778, 0.147, 0.164, iron)
  })
  const side = [opening(2.693, 1.037, 1.081, 2.307), opening(5.142, 0.947, 4.05, 5.063)]
  wall(k, s, [0.07, -8.668], [0.044, -1.416], { tops: eaves, bands, ops: side }, () => {
    for (const o of side) windowPane(k, o)
  })
  wall(k, s, [14.604, -1.416], [14.606, -8.788], { tops: eaves, bands, base: 2.899 })
}

function roof(k: Kit) {
  // The ridge follows Arbury Road, stopping over the eastern ground
  // floor projection. The two lower ranges finish in flat roofs.
  for (const x of [0.046, 14.604]) {
    face(
      k,
      [
        [x, eaves, -1.416],
        [x, eaves, -8.793],
        [x, ridge, -5.287],
      ],
      coat(cream),
      [
        [0, eaves],
        [7.377, eaves],
        [3.871, ridge],
      ]
    )
    for (const z of [-1.216, -8.948]) strip(k, [x, eaves - 0.019, z], [x, ridge, -5.287], 0.131, 0.127, iron)
  }
  for (const z of [-1.216, -8.948]) {
    cover(
      k,
      [
        [-0.147, eaves, z],
        [14.817, eaves, z],
        [14.817, ridge, -5.287],
        [-0.147, ridge, -5.287],
      ],
      slate
    )
  }
  k.box(7.343, ridge, -5.287, 14.902, 0.102, 0.142, 'matte:#765844')
  k.box(0.344, 8.145, -5.151, 0.477, 1.686, 0.659, coat('gault:#926f4b').tint)
  k.box(0.344, 8.962, -5.151, 0.592, 0.123, 0.736, 'matte:#756756')
}

export default {
  id: 'w162274054',
  name: 'Guesthouse at 82 Arbury Road',
  view: [934.711, -2160.033, 945.26, -2166.105, 2.471],
  wall: cream,
  roof: 'slate:#686972',
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    onFront(k, site, 9, (s) => {
      front(k, s)
      drive(k, s)
      rear(k, s)
      roof(k)
    })
    return true
  },
} satisfies BuildingDetail
