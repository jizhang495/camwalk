import type { Kit } from '../kit'
import { chalk, glass, iron, light, panel, stone } from './physiologyLabs'
import type { BuildingDetail } from './types'

// Psychological Laboratory, D035. A wider pier separates the first bay
// from the others. The canopy is under the sixth pair, towards the east.
const wall = 'stock:#d4aca3'
const metal = 'metal:#bdc8ca'
const zinc = 'metal:#627573'
const oak = '#7f5035'
const rows = [
  [1.298, 2.441],
  [5.09, 2.575],
  [9.273, 1.939],
  [12.559, 1.894],
]

function casement(k: Kit, x: number, y: number, w: number, h: number, i: number, paired = true) {
  const pane = ['glass:#526975', 'glass:#344953', 'glass:#6c7a80', 'glass:#465969'][i % 4]
  const n = paired ? 2 : 1
  light(k, x, y, w, h, n, 1, { paint: chalk, pane, sill: y > 2 ? 'metal:#757878' : stone })
  if (paired) k.box(x, y + h / 2, 0.066, 0.084, h + 0.11, 0.086, '#a79682')
  for (let j = 0; j < n; j++) {
    const cx = paired ? x + ((j - 0.5) * w) / 2 : x,
      half = w / n
    const side = j === 0 ? -1 : 1
    panel(k, cx + side * half * 0.326, y + h / 2, 0.111, 0.029, h, metal)
    for (const u of [0.172, 0.869])
      panel(k, cx - side * half * 0.081, y + h * u, 0.101, half * 0.788, 0.039, chalk)
    if ((i + j) % 5 === 2) panel(k, cx, y + h * 0.913, 0.086, half - 0.154, h * 0.101, 'glass:#8498a3')
  }
}

function doorway(k: Kit) {
  k.box(0, 1.904, 0.04, 2.843, 3.671, 0.13, oak)
  panel(k, 0, 2.016, 0.124, 2.643, 3.343, 'glass:#35464a')
  k.box(0, 3.157, 0.147, 2.647, 0.069, 0.058, oak)
  for (const s of [-1, 1]) {
    const x = s * 0.363
    k.box(x, 1.738, 0.134, 0.715, 2.708, 0.061, oak)
    panel(k, x, 1.099, 0.178, 0.549, 1.013, glass)
    panel(k, x, 2.428, 0.178, 0.549, 1.059, glass)
    k.box(x, 0.523, 0.168, 0.713, 0.142, 0.037, metal)
    k.box(s * 0.088, 1.696, 0.201, 0.029, 0.439, 0.062, metal)
    k.box(s * 1.534, 0.961, 0.209, 0.044, 1.098, 0.049, iron)
  }
  for (let i = 0; i < 3; i++)
    k.box(0, 0.068 + i * 0.143, 0.048, 3.456 - 0.168 * i, 0.143, 0.394 - i * 0.061, 'stone:#a79a83')
  k.box(0, 3.466, 0.688, 3.403, 0.126, 1.424, '#dad5c9')
  k.box(0, 3.568, 0.707, 3.479, 0.083, 1.494, 'metal:#6f9b93')
  k.box(0, 3.394, 0.869, 0.396, 0.069, 0.303, '#b3ad9b')
  for (const x of [-1.688, 1.688]) {
    k.box(x, 2.261, 0.052, 0.487, 0.217, 0.087, x < 0 ? '#546966' : '#e0d7c4')
  }
}

function rooftop(k: Kit) {
  // The uppermost ribbon and the ventilated cap both stand back from
  // the brick face. The survey puts the highest plant over the eastern half.
  k.box(0, 16.515, 0, 32.471, 2.204, 10.637, '#d9d9d4')
  k.box(0, 18.354, 0, 32.448, 1.553, 10.574, zinc)
  k.box(0, 19.159, 0, 32.581, 0.118, 10.625, 'metal:#596262')
  k.box(4.788, 19.661, 0.564, 5.45, 2.673, 5.912, 'metal:#736c65')
  for (const s of [-1, 1]) {
    k.at(0, 0, s * 5.322, s === 1 ? 0 : Math.PI, () => {
      for (let i = 0; i < 16; i++) {
        const x = (i - 7.5) * 1.986
        if (i % 5 !== 0) light(k, x, 15.589, 1.851, 1.435, 2, 1, { pane: 'glass:#82969c' })
        k.box(x + 0.965, 16.488, 0.024, 0.083, 2.071, 0.117, '#eeeeea')
        panel(k, x, 18.368, 0.015, 0.044, 1.486, '#424f50')
        if (i % 3 === 1) panel(k, x, 17.987, 0.024, 0.563, 0.271, '#2f393a')
      }
    })
    k.at(s * 16.239, 0, 0, (s * Math.PI) / 2, () => {
      for (const x of [-3.789, 0, 3.789]) light(k, x, 15.638, 1.583, 1.398, 2, 1, { pane: 'glass:#809698' })
      for (let i = -5; i <= 5; i++) panel(k, i * 0.931, 18.341, 0.012, 0.042, 1.49, '#454f50')
    })
  }
}

function south(k: Kit) {
  const bays = [-14.487, -10.227, -6.751, -3.259, 0.245, 3.726, 7.179, 10.657, 14.126]
  for (const [i, x] of bays.entries()) {
    for (const [y, h] of rows) {
      if (i === 5 && y < 2) continue
      casement(k, x, y, 2.584, h, i + Math.trunc(y))
    }
  }
  for (const [y, h] of rows.slice(1)) k.box(-12.144, y + h / 2, 0.064, 0.138, h - 0.232, 0.125, stone)
  k.at(bays[5], 0, 0, 0, () => doorway(k))
  k.box(1.985, 16.144, 0.104, 0.093, 5.739, 0.13, iron)
  k.at(0, 0, -6.01, 0, () => rooftop(k))
}

function west(k: Kit) {
  k.box(0, 2.208, 0.019, 2.114, 3.151, 0.094, 'stone:#afa28e')
  for (const s of [-1, 1]) {
    casement(k, s * 2.691, 1.298, 2.939, 2.441, 2)
    k.box(s * 4.287, 2.219, 0.044, 0.176, 3.312, 0.11, stone)
  }
  for (let i = 0; i < 4; i++)
    for (const [y, h] of rows.slice(1)) casement(k, (i - 1.5) * 2.312, y, 1.355, h, i + 1, false)
}

function workshopLane(k: Kit) {
  // The leftmost ten metres are against Physiology. The glazed stair
  // separates the later strip of rooms from the shared wall.
  k.box(-5.924, 8.62, -0.412, 2.094, 17.361, 1.046, wall)
  k.at(-5.924, 0, 0.117, 0, () => light(k, 0, 0.74, 1.297, 15.26, 3, 14))
  for (let i = 0; i < 6; i++) {
    const x = -3.192 + i * 3.551
    for (const [y, h] of rows) casement(k, x, y, i === 0 ? 1.692 : 2.491, h * 0.849, i + 1)
  }
  k.box(-3.117, 2.894, 0.206, 0.828, 0.691, 0.443, '#c6c4bb')
  panel(k, -3.117, 2.893, 0.437, 0.723, 0.597, '#565e5b')
  for (let j = 0; j < 7; j++) panel(k, -3.117, 2.66 + j * 0.077, 0.449, 0.706, 0.019, '#9eaaa3')
}

const model: BuildingDetail = {
  id: 'w28343083',
  name: 'Psychological Laboratory canopy',
  view: [403.956, 234.004, 378.481, 221.745, 8.4],
  wall,
  eaves: 15.43,
  roofRise: 0,
  roof: 'slate:#828783',
  facade(k, { x, z, w }) {
    if (x > 385) return true
    if (w > 30 && z > 215) south(k)
    else if (w > 30) workshopLane(k)
    else west(k)
    // Stop the front plinth before the steps.
    const corner = w / 2
    const courses = (a: number, b: number) => {
      k.box((a + b) / 2, 0.207, 0.021, b - a, 0.476, 0.102, 'brick:#574748')
      k.box((a + b) / 2, 0.496, 0.027, b - a, 0.123, 0.143, stone)
    }
    if (z > 215 && w > 30) {
      courses(-corner, 2.106)
      courses(5.346, corner)
    } else courses(-corner, corner)
    k.box(0, 3.955, 0.037, w + 0.017, 0.294, 0.137, 'stone:#d7c9b3')
    return true
  },
}
export default model
