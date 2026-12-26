import { streetThreshold } from '../coreFrontage'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { passageBoard, passageHead } from './edwardPassage'
import type { BuildingDetail, Elevation } from './types'

// No. 8, immediately east of the bookshop. The 17 September 2022 view
// catches the bottom sash up and the empty coir basket below it.
// https://commons.wikimedia.org/wiki/File:8_St_Edward%27s_Passage,_Cambridge.jpg
// https://historicengland.org.uk/listing/the-list/list-entry/1126078
// https://ratings.food.gov.uk/business/1473372/indigo-coffee-house-cambridge
const id = 'w1095394772'
const frame = '#404856'
const shadow = '#1e2633'
const iron = 'enamel:#30323b'
const wall = 'paintedStock:#f9f2e6'
const green = '#20534f'
const board = '#1f413e'
const violet = '#9b5ccb'
const chalk = '#faf6e9'

function upper(k: Kit, { w, h }: Elevation) {
  // A flat-topped dormer peeps over the low parapet.
  k.box(0, h + 0.072, -0.063, w, 0.155, 0.175, wall)
  k.box(0, h + 0.169, -0.061, w + 0.013, 0.059, 0.235, 'stone:#e5d8c2')
  k.box(-0.07, h + 0.583, -0.973, 1.496, 0.93, 1.342, frame)
  k.box(-0.07, h + 1.064, -0.963, 1.555, 0.077, 1.44, 'metal:#767676')
  k.box(-0.07, h + 0.641, -0.287, 1.387, 0.698, 0.046, 'glass:#64717e')
  for (let i = -1; i <= 1; i++)
    k.box(-0.07 + i * 0.344, h + 0.641, -0.251, i ? 0.025 : 0.052, 0.712, 0.039, frame)
  k.box(-0.07, h + 0.632, -0.242, 1.387, 0.025, 0.037, frame)

  const y = h - 1.846
  passageHead(k, 0, y + 0.857, 1.275, '#e2d7bf')
  k.box(0, y, 0.034, 1.277, 1.723, 0.073, frame)
  k.box(0, y + 0.378, 0.073, 1.153, 0.837, 0.034, 'glass:#626872')
  panel(k, 0, y - 0.406, 0.078, 1.151, 0.776, '#191920')
  for (let i = -1; i <= 1; i++) k.box(i * 0.287, y + 0.389, 0.102, 0.022, 0.833, 0.027, frame)
  k.box(0, y + 0.387, 0.103, 1.17, 0.023, 0.033, frame)
  k.box(0, y - 0.027, 0.103, 1.181, 0.063, 0.054, shadow)
  k.box(0, y - 0.855, 0.075, 1.334, 0.051, 0.185, '#5c6269')

  // A half-round trough and the bowed straps that hold its liner.
  const rim = y - 1.06
  k.rod(-0.46, rim, 0.043, 0.46, rim, 0.043, 0.153, '#795133')
  k.box(0, rim, 0.021, 0.95, 0.318, 0.055, wall)
  k.rod(-0.498, rim + 0.074, 0.213, 0.498, rim + 0.074, 0.213, 0.009, iron, 5)
  for (let i = -4; i <= 4; i++) {
    const x = i * 0.119
    k.rod(x, rim + 0.074, 0.213, x, rim - 0.105, 0.174, 0.008, iron, 5)
    k.rod(x, rim - 0.105, 0.174, x, rim - 0.158, 0.032, 0.008, iron, 5)
  }
}

function entrance(k: Kit, x: number) {
  passageHead(k, x, 2.351, 0.927, frame)
  k.box(x, 1.234, 0.026, 0.93, 2.23, 0.059, shadow)
  k.box(x, 1.214, 0.053, 0.765, 2.123, 0.046, '#283349')
  k.box(x, 1.736, 0.077, 0.603, 0.897, 0.029, 'glass:#455264')
  k.box(x, 0.655, 0.082, 0.609, 0.782, 0.025, shadow)
  panel(k, x, 0.652, 0.102, 0.544, 0.715, '#344057')
  for (const side of [-1, 1]) k.box(x + side * 0.43, 1.209, 0.081, 0.064, 2.182, 0.16, frame)
  k.box(x, 2.317, 0.086, 0.919, 0.071, 0.164, frame)
  k.box(x, 0.018, 0.104, 1.036, 0.233, 0.242, 'stone:#c2b5a1')
  k.box(x, 1.16, 0.101, 0.227, 0.072, 0.027, 'metal:#8b7047')
  k.box(x - 0.303, 1.073, 0.116, 0.126, 0.027, 0.052, 'metal:#a59a81')
}

function counter(k: Kit) {
  // Coffee equipment, crockery and a menu inside the shallow glazed bay.
  const steel = 'metal:#b2a99f'
  k.box(-0.502, 0.897, 0.082, 1.77, 0.473, 0.116, '#644f72')
  k.box(-0.502, 1.13, 0.098, 1.803, 0.051, 0.154, '#a0764e')
  k.box(-0.927, 1.317, 0.083, 0.624, 0.317, 0.099, steel)
  k.box(-0.927, 1.323, 0.132, 0.544, 0.232, 0.047, shadow)
  k.box(-0.927, 1.477, 0.128, 0.633, 0.081, 0.083, steel)
  for (const x of [-1.08, -0.883, -0.745]) {
    k.cyl(x, 1.565, 0.115, 0.048, 0.039, 0.096, chalk, 8)
    k.box(x, 1.425, 0.141, 0.048, 0.048, 0.068, steel)
  }
  k.box(-0.173, 1.884, 0.063, 0.684, 0.608, 0.063, '#715241')
  panel(k, -0.173, 1.884, 0.102, 0.625, 0.539, '#30332f')
  for (let i = 0; i < 6; i++) {
    const w = 0.196 + ((i * 5) % 4) * 0.044
    panel(k, -0.429 + w / 2, 2.081 - i * 0.074, 0.109, w, 0.015, i ? '#c5bd9d' : '#e1b877')
    panel(k, 0.045, 2.081 - i * 0.074, 0.109, 0.071, 0.014, '#c5bd9d')
  }
  for (const x of [-0.4, -0.241, -0.082]) {
    k.cyl(x, 1.227, 0.092, 0.062, 0.054, 0.146, '#805436', 8)
    k.cyl(x, 1.307, 0.092, 0.059, 0.064, 0.016, '#b29974', 8)
  }
  k.rod(-1.108, 2.688, 0.112, -1.108, 2.057, 0.112, 0.009, iron)
  k.cyl(-1.108, 2.025, 0.112, 0.035, 0.078, 0.089, '#986e44', 8)
  k.ball(-1.108, 1.968, 0.112, 0.045, 0.048, 0.045, '#ffe3ac')
}

function shop(k: Kit) {
  k.box(0, 0.076, 0.016, 3.647, 0.364, 0.052, '#212430')
  entrance(k, 1.147)
  k.box(-0.502, 1.689, 0.019, 1.968, 2.128, 0.047, '#282932')
  counter(k)
  panel(k, -0.502, 1.681, 0.185, 1.891, 2.046, 'plateGlass:#b2c7cd')
  for (const x of [-1.449, 0.445]) k.box(x, 1.685, 0.108, 0.095, 2.063, 0.213, frame)
  for (const x of [-0.808, -0.196]) k.box(x, 2.465, 0.178, 0.056, 0.493, 0.071, frame)
  k.box(-0.502, 2.214, 0.166, 1.857, 0.066, 0.106, frame)
  k.box(-0.502, 0.641, 0.108, 2.063, 0.079, 0.249, frame)
  k.box(-0.502, 2.906, 0.091, 2.289, 0.43, 0.194, frame)
  k.box(-0.502, 2.915, 0.185, 2.201, 0.33, 0.032, green)
  k.box(-0.502, 3.139, 0.1, 2.345, 0.052, 0.244, 'metal:#92989b')

  const title = { height: 0.876, weight: 800, font: 'Arial,sans-serif', border: false, pixelsPerMetre: 520 }
  const small = { height: 0.792, weight: 650, font: 'cursive', border: false, pixelsPerMetre: 520 }
  k.sign(-1.031, 2.912, 0.21, 0.803, 0.299, 'indigo', 'transparent', violet, 0, title)
  k.sign(-0.077, 2.911, 0.21, 1.071, 0.291, 'coffee house', 'transparent', chalk, 0, small)
  passageBoard(k, -1.183, 3.481, 0.631, 0.463, board, (s, yaw) => {
    k.sign(0, 0.102, 0.023 * s, 0.582, 0.225, 'indigo', board, violet, yaw, title)
    k.sign(0, -0.116, 0.023 * s, 0.594, 0.18, 'coffee house', board, chalk, yaw, small)
  })
}

export default {
  id,
  name: 'Indigo Coffee House',
  aliases: ['8 St Edward’s Passage', 'Indigo Coffee'],
  view: [47.31, -65.94, 46.13, -61.56, 2.31925],
  wall,
  roof: 'slate:#927566',
  facade(k, face) {
    if (face.z < -61.5) {
      const base = streetThreshold(k, id, face, 1.147, 0.2)
      upper(k, face)
      k.at(0, base, 0, 0, () => shop(k))
      const x = 0.063 - face.w / 2
      k.rod(x, base, 0.067, x, face.h + 0.189, 0.067, 0.046, iron)
      for (const y of [1.58, 3.95, 6.215]) k.cyl(x, y, 0.067, 0.061, 0.061, 0.046, iron, 8)
    }
    return true
  },
} satisfies BuildingDetail
