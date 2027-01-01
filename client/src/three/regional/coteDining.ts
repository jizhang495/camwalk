import { counter, lining } from '../blocks/displayJoinery'
import { espresso } from '../blocks/marketStreetDisplays'
import type { Kit } from '../kit'
import { pitch, type Point } from './magdaleneRiver'
import { banquette } from './millRoadTables'
import { bistro, cup, disc } from './shopProps'

// The restaurant's Cambridge gallery shows the curved corner from inside,
// the champagne gantry and the soft yellow seating along both windows.
// https://www.cote.co.uk/restaurant/cambridge
// Positions further back than the first tables are estimates.
const blue = '#263e4c',
  brass = 'metal:#b78f51',
  marble = '#ece1cb',
  walnut = '#693d27',
  linen = '#e6d7bc'
const light = 'light:#ffdd9e',
  amber = '#cc8632',
  red = '#6f3530',
  menu = '#3f6e8d'
const face = { border: false, height: 0.821, font: 'Georgia, serif', pixelsPerMetre: 517 }

function bottle(k: Kit, x: number, y: number, z: number) {
  cup(k, x, y + 0.108, z, 0.046, 0.056, 0.216, '#364727', 6)
  cup(k, x, y + 0.257, z, 0.018, 0.033, 0.091, brass)
  disc(k, x, y + 0.116, z + 0.051, 0.032, linen, 7)
}

function table(k: Kit) {
  k.box(0, 0.025, 0, 0.405, 0.051, 0.421, '#2c2521')
  k.box(0, 0.387, 0, 0.066, 0.693, 0.062, '#2c2521')
  k.box(0, 0.744, 0, 0.929, 0.051, 0.693, walnut)
  for (const s of [-1, 1]) {
    k.box(0, 0.774, s * 0.187, 0.493, 0.008, 0.261, blue)
    k.box(-0.027, 0.783, s * 0.191, 0.276, 0.014, 0.081, linen)
    cup(k, 0.329, 0.845, s * 0.115, 0.043, 0.029, 0.141, 'plateGlass:#a9b3b2', 6)
  }
  k.box(-0.326, 0.883, 0.051, 0.15, 0.227, 0.033, menu)
  k.sign(-0.326, 0.915, 0.069, 0.131, 0.041, 'CÔTE', 'transparent', linen, 0, face)
  // Bentwood chair facing the banquette.
  for (const x of [-0.189, 0.189]) {
    k.box(x, 0.243, -0.441, 0.042, 0.487, 0.049, walnut)
    k.box(x, 0.403, -0.843, 0.04, 0.794, 0.038, walnut, 0.092)
  }
  k.box(0, 0.451, -0.632, 0.454, 0.107, 0.46, red)
  for (const h of [0.663, 0.788]) k.box(0, h, -0.879, 0.429, 0.056, 0.057, walnut)
}

function sconce(k: Kit, x: number, z: number) {
  k.box(x, 1.98, z, 0.026, 0.037, 0.207, '#262323')
  cup(k, x, 1.881, z + 0.092, 0.077, 0.097, 0.166, light, 7)
}

// Nos. 21–22. A single room wraps right round the corner to Thompson's Lane.
export function cornerDining(k: Kit) {
  k.at(0, 0.109, 0, 0, () => {
    const ring = [
      [0.172, 0.335],
      [8.169, 0.335],
      [8.989, 0.558],
      [9.393, 1.079],
      [9.549, 1.689],
      [9.453, 5.303],
      [0.172, 5.303],
    ]
    pitch(
      k,
      ring.map(([x, d]): Point => [x, 0, -d]),
      '#ac835b'
    )
    pitch(
      k,
      ring.map(([x, d]): Point => [x, 3.161, -d]),
      '#f4ead9'
    )
    k.box(0.138, 1.567, -2.803, 0.08, 3.202, 5.147, marble)
    k.box(4.825, 1.574, -5.339, 9.361, 3.217, 0.113, marble)
    k.box(4.825, 0.523, -5.249, 9.361, 1.084, 0.083, blue)
    k.box(4.825, 1.085, -5.184, 9.368, 0.051, 0.088, blue)
    // Bottle niche beside the return banquette.
    k.box(8.541, 1.843, -5.265, 1.162, 1.535, 0.045, '#967656')
    for (const y of [1.149, 1.651, 2.152]) {
      k.box(8.541, y, -5.157, 1.134, 0.041, 0.237, walnut)
      for (let i = -2; i <= 2; i++) bottle(k, 8.545 + 0.184 * i, y + 0.022, -5.13)
    }
    for (const x of [2.631, 4.174, 6.934, 7.615]) sconce(k, x, -5.192)
    k.box(1.353, 1.338, -5.248, 1.827, 2.682, 0.226, blue)
    k.box(1.353, 1.268, -5.106, 1.549, 2.548, 0.087, '#4d3d32')
    k.at(2.463, 0, -3.353, 0, () => counter(k, 1.24, blue, marble))
    // The low backs disappear behind the café curtains from the street.
    k.at(5.183, 0, -0.734, Math.PI, () => banquette(k, 5.791, amber))
    k.at(8.943, 0, -3.219, -Math.PI / 2, () => banquette(k, 3.294, amber))
    k.at(8.513, 0, -1.156, -Math.PI * 0.75, () => banquette(k, 1.166, amber))
    for (const x of [3.187, 4.933, 6.713]) k.at(x, 0, -1.405, 0, () => table(k))
    for (const d of [2.185, 3.837]) k.at(8.209, 0, -d, Math.PI / 2, () => table(k))
    for (const x of [4.505, 6.517]) k.at(x, 0, -3.862, 0, () => bistro(k, walnut, red))
    k.box(5.384, 1.789, -5.222, 1.629, 0.938, 0.055, walnut)
    k.box(5.384, 1.789, -5.188, 1.488, 0.818, 0.022, linen)
    k.box(5.384, 1.789, -5.163, 1.281, 0.645, 0.036, '#af6550')
    for (const s of [-1, 1])
      k.box(5.39 + s * 0.248, 1.812, -5.132, 0.283, 0.458, 0.039, s > 0 ? amber : blue, 0, 0, s * 0.353)
  })
}

function drinksCard(k: Kit, x: number, z: number) {
  k.box(x, 1.155, z, 0.15, 0.287, 0.033, '#729ac5')
  k.sign(x, 1.192, z + 0.02, 0.137, 0.043, 'Drinks', 'transparent', blue, 0, face)
}

// The red fluted counter and illuminated gantry repeat the same rounded turn.
function cocktailBar(k: Kit) {
  const redOak = '#b95337'
  for (const [y, h, d, tint] of [
    [0.504, 0.981, 0.633, redOak],
    [0.974, 0.105, 0.772, marble],
    [2.079, 0.15, 0.571, brass],
    [2.101, 0.091, 0.586, light],
  ] as const) {
    k.box(0.183, y, 0, 2.944, h, d, tint)
    k.box(-1.289, y, -0.799, d, h, 1.598, tint)
    k.cyl(-1.289, y, 0, d / 2, d / 2, h, tint, 12)
  }
  for (let j = 0; j < 21; j++) k.box(-1.185 + j * 0.138, 0.474, 0.331, 0.037, 0.913, 0.054, '#dc764f')
  for (const x of [-1.293, 1.361]) {
    k.cyl(x, 1.554, 0, 0.032, 0.032, 1.151, brass, 7)
    k.cyl(x * 0.772, 1.161, 0.053, 0.014, 0.018, 0.284, brass, 6)
    cup(k, x * 0.772, 1.355, 0.053, 0.06, 0.141, 0.109, brass, 9)
    cup(k, x * 0.772, 1.304, 0.053, 0.126, 0.114, 0.026, light, 9)
  }
  for (let i = 0; i < 15; i++) bottle(k, -1.364 + i * 0.194, 2.158, -0.048)
  for (let i = 0; i < 6; i++) {
    const x = -0.847 + i * 0.264
    k.box(x, 1.949, 0.012, 0.011, 0.118, 0.011, '#ede1bf')
    cup(k, x, 1.832, 0.012, 0.036, 0.062, 0.12, 'plateGlass:#b1c6ca', 6)
  }
  for (const x of [-0.601, 0.172, 0.692]) drinksCard(k, x, 0.157)
  for (const x of [-1.213, -0.289, 0.775]) {
    cup(k, x, 0.382, 0.672, 0.048, 0.055, 0.725, brass)
    k.box(x, 0.699, 0.671, 0.451, 0.105, 0.454, '#485c6c')
    k.box(x, 0.892, 0.859, 0.483, 0.397, 0.091, '#485c6c', -0.153)
  }
}

export function barDining(k: Kit, w: number) {
  k.at(0, 0.006, 0, 0, () => {
    k.at(w / 2, 0, -0.124, 0, () => lining(k, w - 0.144, 2.782, 5.329, marble, '#9f7656'))
    k.box(w / 2, 0.577, -5.359, w - 0.346, 1.154, 0.1, blue)
    for (const x of [1.063, 2.695, 4.241]) sconce(k, x, -5.205)
    k.at(2.856, 0, -4.983, 0, () => banquette(k, 4.72, red))
    for (const x of [1.592, 3.259, 4.485]) k.at(x, 0, -4.297, Math.PI, () => table(k))
    for (const x of [1.467, 3.565]) k.at(x, 0, -1.338, 0, () => bistro(k, walnut, blue))
    k.at(8.452, 0, -2.578, 0, () => cocktailBar(k))
    k.at(8.516, 0, -4.73, 0, () => counter(k, 4.1, walnut, marble))
    k.at(8.656, 0.942, -4.743, 0, () => espresso(k, '#23272a', linen))
    k.box(8.433, 1.837, -5.235, 4.035, 1.51, 0.127, blue)
    for (const y of [1.527, 2.036]) {
      k.box(8.432, y, -5.027, 3.979, 0.043, 0.293, brass)
      k.box(8.432, y - 0.027, -4.945, 3.974, 0.013, 0.052, light)
      for (let i = 0; i < 11; i++) bottle(k, 6.753 + 0.342 * i, y + 0.022, -5.002)
    }
  })
}
