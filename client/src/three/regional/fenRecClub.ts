import { panel } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { sheet } from './placeParts'

// The room stays closed between hires. Its timber roof, tables and
// blue stackable chairs can be seen from the adjoining public walk.
// https://fenditton-pc.gov.uk/the-parish/the-pavilion/ (photographs 2–4)
export const block = 'paintedStock:#ebe9db'
const wood = 'weatheredOak:#754c35'
const oak = 'weatheredOak:#ac7851'
const dark = 'metal:#393531'
const white = '#ece9de'
const turn = Math.PI / 2

// The hatch is open down to the left counter. The other side is a
// doorway. Beyond it keep a short view into the service area.
function hatch(k: Kit) {
  k.at(6.811, 0, 0, turn, () => {
    const wall = (l: number, r: number, y: number, h: number) =>
      k.box((l + r) / 2, y + h / 2, -0.072, r - l, h, 0.144, block)
    wall(1.613, 2.086, 0, 2.765)
    wall(2.086, 3.596, 0, 0.852)
    wall(4.62, 5.028, 0, 2.765)
    wall(6.029, 8.988, 0, 2.316)
    wall(5.024, 6.029, 2.167, 0.598)
    sheet(
      k,
      [
        [1.611, 2.765, 0],
        [6.029, 2.765, 0],
        [6.029, 3.595, 0],
        [4.554, 4.28, 0],
        [1.611, 2.942, 0],
      ],
      block
    )
    sheet(
      k,
      [
        [6.029, 2.316, 0],
        [8.988, 2.316, 0],
        [8.988, 2.346, 0],
        [6.029, 3.595, 0],
      ],
      block
    )
    for (const x of [2.081, 3.601, 4.62, 5.025, 6.029]) k.box(x, 1.388, 0.011, 0.064, 2.772, 0.104, oak)
    const width = 2.536
    for (const h of [2.16, 2.698]) k.box(3.352, h, 0.013, width, 0.066, 0.102, wood)
    k.box(2.837, 0.882, 0.021, 1.582, 0.071, 0.378, oak)
    k.box(5.531, 2.328, 0.023, 0.553, 0.146, 0.034, '#356748')
    panel(k, 5.45, 2.335, 0.043, 0.078, 0.086, white)
    panel(k, 5.627, 2.349, 0.043, 0.098, 0.013, white)
    for (const j of [-1, 1]) k.box(5.656, 2.35 + j * 0.015, 0.043, 0.059, 0.016, 0.004, white, 0, 0, -j * 0.53)
    // Cupboards and a kettle on the back worktop.
    k.box(3.409, 0.429, -1.721, 2.489, 0.856, 0.607, '#babdb1')
    k.box(3.411, 0.884, -1.704, 2.524, 0.066, 0.715, '#8b8e89')
    for (const x of [2.547, 3.396, 4.211]) {
      k.box(x, 0.456, -1.397, 0.797, 0.764, 0.031, '#d7d7ce')
      k.box(x, 0.788, -1.359, 0.122, 0.016, 0.031, dark)
    }
    k.cyl(3.568, 1.034, -1.558, 0.075, 0.109, 0.23, 'metal:#afa996', 10)
    k.cyl(3.568, 1.167, -1.558, 0.069, 0.088, 0.035, dark, 10)
    k.rod(3.631, 1.094, -1.55, 3.732, 1.172, -1.553, 0.027, 'metal:#918d7e', 6)
    for (const x of [3.069, 3.115]) k.cyl(x, 1.114, -1.684, 0.036, 0.053, 0.393, 'metal:#9c9a8b', 8)
    k.box(2.515, 1.052, -1.702, 0.494, 0.286, 0.384, '#c7c8bb')
    k.box(2.474, 1.053, -1.502, 0.319, 0.213, 0.017, dark)
    wallDecoration(k)
  })
  k.box(5.311, 1.14, -8.958, 2.909, 2.404, 0.082, block)
  k.box(5.321, 1.326, -4.629, 2.807, 2.993, 0.096, block)
  k.box(3.973, 1.141, -5.087, 0.128, 2.582, 7.023, block)
  k.box(5.355, 2.243, -5.106, 2.81, 0.073, 7.013, '#d4d1c4')
  for (let j = 0; j < 3; j++)
    k.box(
      4.811 + j * 0.458,
      1.418,
      -4.783,
      0.354,
      1.131,
      0.117,
      ['#5e584e', '#454345', '#332f2a'][j],
      0,
      0,
      0.044 * j
    )
}

function wallDecoration(k: Kit) {
  // Three presentation shields at the east corner.
  for (let i = 0; i < 3; i++) {
    const y = 1.825 - i * 0.39
    k.box(1.815, y, 0.031, 0.199, 0.173, 0.052, wood)
    k.box(1.815, y - 0.077, 0.031, 0.141, 0.141, 0.05, wood, 0, 0, Math.PI / 4)
    for (const s of [-1, 0, 1]) panel(k, 1.815 + s * 0.049, y, 0.059, 0.033, 0.021, '#b59754')
  }
}

function album(k: Kit, x: number, y: number, i: number) {
  k.box(x, y, 0, 0.354, 0.272, 0.026, i % 3 ? wood : '#433930')
  panel(k, x, y, 0.016, 0.316, 0.235, '#e2d6bb')
  panel(k, x, y, 0.019, 0.274, 0.17, i < 3 ? '#9a907c' : '#858884')
  panel(k, x, y - 0.021, 0.022, 0.263, 0.066, '#55524c')
  for (let j = 0; j < 6; j++)
    panel(k, x + (j - 2.5) * 0.04, y + 0.018 + ((i + j) % 2) * 0.009, 0.023, 0.026, 0.047, '#4a4841')
}

function heater(k: Kit, x: number) {
  k.box(x, 0.371, 0.068, 0.632, 0.362, 0.112, dark)
  for (const s of [-1, 1]) k.box(x + s * 0.311, 0.374, 0.073, 0.032, 0.358, 0.122, oak)
  for (let i = 0; i < 5; i++) panel(k, x, 0.278 + i * 0.053, 0.127, 0.589, 0.014, '#252421')
}

function stacked(k: Kit) {
  for (const s of [-1, 1]) {
    for (const i of [-1, 1]) k.box(i * 0.234, 0.221, s * 0.196, 0.024, 0.487, 0.023, dark, 0.097 * s)
    k.box(s * 0.234, 0.722, -0.18, 0.026, 0.582, 0.033, dark, -0.13)
  }
  const fabric = '#26396a'
  for (let i = 0; i < 3; i++) {
    const y = 0.452 + i * 0.068
    k.box(0, y, -0.011, 0.461, 0.072, 0.446, fabric)
    k.box(0, y + 0.355, -0.215, 0.448, 0.262, 0.063, fabric, -0.138)
    for (const s of [-1, 1]) k.box(s * 0.241, y + 0.104, 0.018, 0.024, 0.221, 0.026, dark)
  }
}

function stored(k: Kit, width: number, height: number) {
  for (const s of [-1, 1])
    for (const t of [-1, 1])
      k.box(s * (width * 0.5 - 0.065), height * 0.5, t * 0.246, 0.032, height, 0.032, dark)
  k.box(0, height - 0.021, 0, width, 0.042, 0.591, oak)
  for (let i = 0; i < (width > 1 ? 2 : 1); i++) {
    const x = width > 1 ? (i - 0.5) * 0.61 : 0
    k.box(x, height + 0.027, -0.061, 0.413, 0.054, 0.395, wood)
    k.box(x, height - 0.258, 0.193, 0.42, 0.512, 0.042, oak, 0.048)
    for (const s of [-1, 1])
      for (const t of [-1, 1]) k.box(x + s * 0.183, height + 0.236, -0.06 + t * 0.171, 0.038, 0.438, 0.036, oak)
  }
}

function galleryWall(k: Kit) {
  k.at(0, 0, -1.671, Math.PI, () => {
    for (let i = 0; i < 4; i++) album(k, -8.443, 2.287 - 0.351 * i, i)
    for (let i = 0; i < 3; i++) album(k, -10.769, 1.97 - 0.372 * i, i + 3)
    for (const s of [-1, 1]) {
      const x = -8.438 + s * 0.126
      const d = s < 0 ? 0.081 : 0.051
      k.cyl(x, 0.553, 0.122, d, d, 0.431, '#b92921', 9)
      k.cyl(x, 0.786, 0.122, d * 0.31, d, 0.06, '#ac281f', 9)
      k.cyl(x, 0.334, 0.122, d + 0.009, d + 0.009, 0.071, dark, 9)
      k.box(x + 0.031, 0.832, 0.119, 0.121, 0.032, 0.03, dark, 0, 0, 0.235)
      k.rod(x - d, 0.759, 0.131, x - d - 0.04, 0.469, 0.158, 0.011, dark, 6)
      panel(k, x, 0.552, 0.123 + d, 0.076, 0.033, white)
      panel(k, x, 0.986, 0.009, 0.089, 0.091, '#992f25')
    }
    k.box(-9.526, 2.524, -0.013, 0.574, 0.581, 0.058, wood)
    k.ball(-9.526, 2.524, 0.021, 0.247, 0.249, 0.016, dark)
  })
  for (const x of [7.64, 11.667]) k.at(x, 0, -2.053, 0, () => stored(k, 0.757, 0.576))
  k.at(7.252, 0, -2.945, -turn, () => stored(k, 1.22, 0.721))
}

function trusses(k: Kit) {
  for (const x of [6.938, 9.713, 11.86]) {
    k.box(x, 2.811, -4.524, 0.112, 0.169, 5.987, wood)
    for (const s of [-1, 1]) {
      k.box(x, 3.543, -4.545 + s * 1.473, 0.117, 0.149, 3.285, wood, Math.atan(s * 0.441))
      k.box(x, 3.169, -4.541 + s * 1.229, 0.086, 0.086, 1.125, wood, s * 0.674)
      k.box(x, 3.351, -4.541 + s * 0.664, 0.087, 0.084, 1.394, wood, -s * 0.867)
      for (const z of [1.627, 2.803])
        k.box(x - 0.059, 2.834, -4.545 + s * z, 0.018, 0.072, 0.076, 'metal:#8a8171')
    }
  }
  for (const z of [-6.078, -3.097]) {
    k.cyl(11.86, 2.609, z, 0.009, 0.009, 0.322, dark, 5)
    k.cyl(11.86, 2.429, z, 0.032, 0.197, 0.173, '#d1bc96', 9)
    k.cyl(11.86, 2.345, z, 0.178, 0.178, 0.021, 'light:#f9f0d6', 9)
  }
}

export function club(k: Kit) {
  k.box(8.219, -0.077, -5.272, 9.129, 0.154, 7.357, '#aeaa9e')
  k.box(9.773, 1.195, -8.941, 6.04, 2.444, 0.072, block)
  k.box(9.744, 0.057, -8.876, 5.963, 0.112, 0.049, oak)
  for (const x of [7.784, 11.537]) k.box(x, 0.057, -1.657, 2.05, 0.112, 0.046, oak)
  for (const z of [-2.584, -7.159]) k.box(12.745, 0.056, z, 0.053, 0.113, z < -4 ? 3.441 : 1.886, oak)
  k.at(12.739, 0, 0, -turn, () => {
    for (const z of [-2.611, -6.317]) heater(k, z)
    album(k, -2.218, 1.336, 4)
  })
  for (const z of [-5.684, -7.191, -7.722, -8.283]) k.at(12.376, 0, z, -turn, () => stacked(k))
  hatch(k)
  galleryWall(k)
  trusses(k)
}
