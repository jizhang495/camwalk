import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import {
  arch,
  brass,
  climber,
  cream,
  dormer,
  freestone,
  iron,
  lead,
  pitched,
  shadow,
  sides,
  stack,
  white,
  worn,
} from './christsCourts'
import type { BuildingDetail } from './types'

// The First Court part of the Lodge occupies CHRISTS012. CHRISTS013,
// labelled Master's Lodge on the map, is its return along the garden.
const marl = 'portland:#d2b992'
const crimson = '#92312c'
const green = '#334d3d'
const slate = 'slate:#967c67'

function sash(k: Kit, x: number, low: number, h: number, w = 1.214) {
  const y = low + h / 2
  k.box(x, y, 0.034, w + 0.289, h + 0.247, 0.153, worn)
  panel(k, x, y, 0.124, w + 0.184, h + 0.112, shadow)
  panel(k, x, y, 0.138, w, h, white)
  panel(k, x, y, 0.153, w - 0.128, h - 0.127, 'glass:#455665')
  for (const s of sides) panel(k, x + (s * (w - 0.09)) / 6, y, 0.161, 0.043, h - 0.08, white)
  for (let i = 1; i < 5; i++) panel(k, x, low + (i * h) / 5, 0.171, w - 0.071, i === 2 ? 0.076 : 0.037, white)
  k.box(x, low - 0.086, 0.089, w + 0.372, 0.121, 0.271, cream)
  k.box(x, low + h + 0.103, 0.076, w + 0.299, 0.133, 0.171, marl)
}

function arms(k: Kit) {
  // Red rails frame the crowned quarterly shield, foliage and pale supporters.
  panel(k, 0, 0, 0, 1.868, 1.147, crimson)
  panel(k, 0, 0, 0.013, 1.704, 0.983, brass)
  panel(k, 0, 0, 0.029, 1.641, 0.932, green)
  const blue = '#35587b'
  const fawn = '#eee6cf'
  k.box(0, 0, 0.053, 0.507, 0.474, 0.069, brass)
  for (const s of sides) {
    panel(k, 0.115 * s, 0.106, 0.099, 0.217, 0.211, s < 0 ? blue : crimson)
    panel(k, 0.115 * s, -0.081, 0.099, 0.217, 0.153, s < 0 ? crimson : blue)
    k.tri([0, -0.148, 0.099], [s * 0.224, -0.148, 0.099], [0, -0.324, 0.099], s < 0 ? crimson : blue)
    for (let i = 0; i < 3; i++) {
      panel(k, s * 0.119, i * 0.061 + (s > 0 ? 0.048 : -0.148), 0.112, 0.137, 0.027, brass)
      k.box(
        s * (i === 2 ? 0.118 : i === 1 ? 0.176 : 0.062),
        i === 2 ? -s * 0.057 : -s * 0.155,
        0.114,
        0.029,
        0.049,
        0.025,
        brass
      )
    }
    k.rod(s * 0.614, -0.207, 0.074, s * 0.386, 0.075, 0.074, 0.077, fawn, 6)
    k.rod(s * 0.389, 0.041, 0.077, s * 0.479, 0.234, 0.077, 0.054, fawn, 6)
    k.box(s * 0.465, 0.249, 0.083, 0.161, 0.087, 0.099, fawn, 0, 0, s * 0.428)
    k.rod(s * 0.487, 0.273, 0.074, s * 0.661, 0.374, 0.074, 0.019, brass, 4)
    k.rod(s * 0.568, -0.174, 0.076, s * 0.674, -0.324, 0.076, 0.028, fawn, 4)
    k.rod(s * 0.434, 0.071, 0.085, s * 0.238, 0.017, 0.097, 0.024, fawn, 4)
    k.box(s * 0.175, 0.317, 0.102, 0.067, 0.128, 0.053, brass, 0, 0, -s * 0.39)
    k.box(s * 0.757, 0.071, 0.063, 0.083, 0.088, 0.045, cream, 0, 0, Math.PI / 4)
  }
  k.box(0, 0.268, 0.089, 0.421, 0.072, 0.074, brass)
  k.box(0, 0.345, 0.112, 0.074, 0.091, 0.052, brass)
}

function returnLight(k: Kit, s: number) {
  k.at(s * 1.157, 0, 0.427, s * Math.atan2(0.719, 0.432), () => {
    k.box(0, 5.863, -0.084, 0.845, 4.729, 0.187, marl)
    panel(k, 0, 4.145, 0.043, 0.835, 1.143, crimson)
    panel(k, 0, 4.145, 0.065, 0.745, 1.011, green)
    if (s < 0) {
      k.cyl(0, 4.115, 0.101, 0.274, 0.274, 0.066, crimson, 10, Math.PI / 2)
      k.cyl(0, 4.115, 0.154, 0.096, 0.096, 0.052, brass, 8, Math.PI / 2)
    } else {
      for (let i = -2; i <= 2; i++) panel(k, i * 0.102, 4.111, 0.079, 0.039, 0.568, brass)
      for (let i = -1; i <= 2; i++) panel(k, 0, 4.129 + 0.137 * i, 0.089, 0.535, 0.042, brass)
    }
    panel(k, 0, 6.026, 0.044, 0.563, 2.209, white)
    panel(k, 0, 6.026, 0.058, 0.439, 2.093, 'glass:#50606a')
    for (let i = 1; i < 5; i++) panel(k, 0, 4.921 + i * 0.442, 0.076, 0.533, 0.041, white)
    for (const y of [4.813, 7.431, 7.913, 8.435]) k.box(0, y, 0.016, 0.939, 0.136, 0.217, cream)
  })
}

function oriel(k: Kit) {
  const r = 0.542,
    y = 2.133
  k.box(0, 1.336, 0.057, 1.483, 2.723, 0.154, worn)
  panel(k, 0, y / 2, 0.149, 1.148, y, shadow)
  arch(k, 0, y, 0.155, r, 0.274, 0.075, '#765038', shadow, true)
  for (const s of sides) {
    panel(k, s * 0.274, y / 2, 0.166, 0.527, y, '#79523b')
    for (let i = 1; i <= 5; i++) panel(k, s * 0.275, i * 0.372, 0.178, 0.054, 0.057, iron)
    k.box(s * 0.684, 1.338, 0.123, 0.094, 2.682, 0.182, freestone)
  }
  k.box(0.164, 1.214, 0.208, 0.094, 0.211, 0.064, brass)
  for (let i = 0; i < 6; i++) {
    const depth = 0.217 + i * 0.13
    k.box(0, 2.746 + i * 0.152, depth / 2, 1.514 + 0.137 * i, 0.157, depth, i % 2 ? crimson : green)
    k.box(0, 2.814 + i * 0.152, depth + 0.018, 1.541 + 0.137 * i, 0.043, 0.073, brass)
  }
  k.box(0, 5.967, 0.387, 1.914, 4.969, 0.811, marl)
  for (const s of sides) {
    returnLight(k, s)
    k.box(s * 0.844, 6.135, 0.793, 0.122, 2.558, 0.198, cream)
    k.tri([s * 0.932, 8.417, 0.775], [s * 0.932, 8.417, 0.04], [s * 1.402, 8.417, 0.04], lead)
  }
  k.at(0, 4.145, 0.819, 0, () => arms(k))
  k.at(0, 0, 0.738, 0, () => sash(k, 0, 4.926, 2.236, 1.306))
  for (const y of [4.813, 7.431, 7.913, 8.435]) k.box(0, y, 0.786, 2.031, 0.136, 0.236, cream)
}

function court(k: Kit, w: number) {
  k.box(0, 0.175, 0.034, w, 0.39, 0.154, cream)
  k.box(0, 7.491, 0.044, w, 0.194, 0.329, worn)
  k.box(0, 7.641, 0.048, w, 0.106, 0.402, cream)
  k.box(0, 8.41, 0.019, w + 0.052, 0.194, 0.208, cream)
  k.box(0, 8.521, 0.031, w + 0.044, 0.069, 0.227, lead)
  // A flush blind panel above the single sash left of the entrance.
  k.box(-4.237, 5.81, 0.039, 1.511, 2.364, 0.104, worn)
  panel(k, -4.237, 5.821, 0.103, 1.16, 2.015, marl)
  k.box(-4.237, 4.613, 0.101, 1.626, 0.133, 0.239, cream)
  for (const x of [-4.237, 0.174, 2.918, 5.381, 7.774]) sash(k, x, 1.101, 2.063)
  for (const x of [2.918, 5.381, 7.774]) sash(k, x, 4.732, 2.073)
  k.at(-1.983, 0, 0, 0, () => oriel(k))
  for (const x of [-6.293, -1.983, 2.843, 6.749]) dormer(k, x, 8.407, -0.397, 1.535, false, slate)
  // Trained stems frame the sashes. A few pendants pick up the late-May colours.
  climber(k, [
    [-7.415, 0.206],
    [-7.044, 2.771],
    [-7.737, 4.523],
    [-6.941, 6.8],
  ])
  climber(k, [
    [-7.042, 0.38],
    [-6.059, 2.271],
    [-6.157, 4.679],
    [-5.739, 6.088],
  ])
  climber(
    k,
    [
      [1.964, 0.162],
      [1.243, 1.565],
      [1.436, 4.291],
      [0.651, 6.97],
      [3.984, 7.201],
    ],
    true
  )
  climber(
    k,
    [
      [1.276, 1.855],
      [2.076, 3.753],
      [4.415, 4.052],
      [4.021, 6.902],
      [6.593, 7.191],
    ],
    true
  )
  climber(
    k,
    [
      [4.187, 0.289],
      [3.825, 1.749],
      [4.418, 3.658],
      [5.887, 4.115],
      [6.407, 5.714],
    ],
    true
  )
  climber(
    k,
    [
      [6.315, 0.241],
      [6.884, 2.019],
      [6.308, 3.881],
      [6.791, 6.909],
      [8.408, 7.084],
    ],
    true
  )
  climber(
    k,
    [
      [0.787, 0.37],
      [0.91, 2.472],
      [0.432, 3.723],
      [-0.179, 5.687],
    ],
    true
  )
}

function garden(k: Kit, w: number) {
  // The stair turret belongs to the Hall. Leave the junction with the
  // lower garden wing solid at the other end.
  k.box(0, 7.62, 0.036, w, 0.162, 0.278, worn)
  k.box(0, 8.438, 0.04, w, 0.211, 0.252, cream)
  k.box(-0.549, 0.282, 0.017, 13.689, 0.601, 0.147, worn)
  for (const x of [-6.061, -2.013, 0.217, 3.532, 5.274]) {
    sash(k, x, 1.156, 1.921, 1.041)
    sash(k, x, 4.791, 1.917, 1.031)
  }
  for (const x of [-4.041, 1.891]) {
    k.box(x, 4.316, 0.039, 1.49, 8.658, 0.305, marl)
    for (let i = 0; i < 5; i++) k.box(x, 8.666 + 0.283 * i, 0.066, 1.584 - 0.25 * i, 0.319, 0.303, freestone)
    k.box(x, 5.934, 0.214, 0.312, 0.312, 0.056, '#414d54', 0, 0, Math.PI / 4)
    stack(k, x, -0.499, 8.154, 4.192, 1.107, marl)
    k.box(x, 9.761, -0.508, 1.214, 0.125, 1.021, worn)
  }
  dormer(k, -0.726, 8.409, -0.481, 1.551, false, slate)
  k.box(0.965, 3.964, 0.127, 0.107, 7.39, 0.139, iron)
}

export default {
  id: 'w147487954',
  name: "Christ's College Lodge heraldic oriel",
  view: [318.93, -164.927, 329.725, -176.98, 4.726],
  wall: marl,
  roof: slate,
  roofRise: 0,
  facade(k, { w, x }) {
    if (w > 15 && x < 332) {
      pitched(k, w, 9.122, 8.467, 2.945, slate, freestone)
      stack(k, -8.057, -4.514, 10.14, 3.786, 0.915, marl)
      court(k, w)
    } else if (w > 15) garden(k, w)
    return true
  },
} satisfies BuildingDetail
