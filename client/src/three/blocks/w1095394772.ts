import { streetThreshold } from '../coreFrontage'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { passageBoard, passageHead } from './edwardPassage'
import { indigoBoard, indigoFront, indigoTable } from './indigoPlan'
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

const glass = 'plateGlass:#b2c7cd'
const oak = '#a4774d'
const steel = 'metal:#b2a99f'
const ink = '#2c2731'
const head = 2.88

function entrance(k: Kit, x: number) {
  // Navy leaf at the back of a deep painted reveal. The lower panel,
  // stiles and top rail share a single pane with the room.
  const navy = '#283349'
  passageHead(k, x, 2.351, 0.927, frame)
  for (const side of [-1, 1]) {
    k.box(x + side * 0.43, 1.21, -0.072, 0.07, 2.184, 0.286, frame)
    k.box(x + side * 0.351, 1.225, -0.148, 0.103, 2.13, 0.064, navy)
  }
  k.box(x, 2.317, -0.072, 0.919, 0.071, 0.286, frame)
  k.box(x, 2.233, -0.148, 0.607, 0.104, 0.064, navy)
  panel(k, x, 1.736, -0.148, 0.603, 0.897, glass)
  k.box(x, 0.724, -0.148, 0.607, 1.133, 0.064, navy)
  k.box(x, 0.655, -0.109, 0.609, 0.782, 0.025, shadow)
  panel(k, x, 0.652, -0.095, 0.544, 0.715, '#344057')
  k.box(x, 0.038, -0.006, 1.036, 0.29, 0.461, 'stone:#c2b5a1')
  k.box(x, 1.16, -0.103, 0.227, 0.072, 0.027, 'metal:#8b7047')
  k.box(x - 0.303, 1.073, -0.093, 0.126, 0.027, 0.052, 'metal:#a59a81')
  k.box(x, 0.708, -0.186, 0.597, 0.827, 0.018, '#69577e')
  k.rod(x - 0.343, 1.024, -0.242, x - 0.343, 1.324, -0.242, 0.014, steel)
  for (const y of [1.024, 1.324]) k.rod(x - 0.343, y, -0.242, x - 0.343, y, -0.17, 0.014, steel)
}

function table(k: Kit) {
  // Dark round tops and pale bentwood stools visible through the window.
  k.cyl(0, 0.732, 0, 0.335, 0.335, 0.036, ink, 16)
  k.cyl(0, 0.36, 0, 0.039, 0.039, 0.72, iron, 6)
  k.cyl(0, 0.022, 0, 0.158, 0.216, 0.044, iron, 10)
  for (const x of [-0.476, 0.476]) {
    k.cyl(x, 0.431, 0, 0.168, 0.168, 0.033, oak, 10)
    k.cyl(x, 0.454, 0, 0.159, 0.167, 0.021, shadow, 10)
    for (const dx of [-0.13, 0.13])
      for (const z of [-0.087, 0.087]) {
        k.rod(x + dx, 0, z, x + dx, 0.387, z, 0.018, oak, 5)
        k.rod(x + dx, 0.387, z, x + dx * 0.75, 0.425, z, 0.018, oak, 5)
      }
  }
  k.cyl(0.145, 0.76, 0.053, 0.085, 0.064, 0.02, chalk, 10)
  k.cyl(0.145, 0.817, 0.053, 0.049, 0.036, 0.094, violet, 8)
  k.cyl(0.145, 0.865, 0.053, 0.042, 0.042, 0.004, '#522e21', 8)
  k.ball(0.192, 0.824, 0.053, 0.029, 0.027, 0.012, violet)
}

function counter(k: Kit) {
  k.box(-0.703, 0.459, -3.328, 1.412, 0.918, 0.638, '#614d70')
  k.box(-0.703, 0.953, -3.328, 1.459, 0.07, 0.733, oak)
  for (const x of [-1.039, -0.366]) k.box(x, 0.465, -3, 0.592, 0.776, 0.027, '#79678b')

  // Espresso machine, cups and a tray of brownies.
  k.box(-0.974, 1.206, -3.283, 0.671, 0.434, 0.473, steel)
  k.box(-0.974, 1.191, -3.036, 0.586, 0.288, 0.047, shadow)
  k.box(-0.974, 1.38, -3.025, 0.688, 0.113, 0.13, steel)
  for (let i = 0; i < 4; i++) {
    const x = -1.193 + i * 0.146
    k.cyl(x, 1.477, -3.143, 0.042, 0.054, 0.108, i % 2 ? violet : chalk, 8)
    k.box(x, 1.296, -2.989, 0.048, 0.063, 0.068, steel)
  }
  k.box(-0.308, 1.004, -3.215, 0.449, 0.032, 0.293, chalk)
  for (let i = 0; i < 4; i++)
    for (const z of [-3.151, -3.272])
      k.box(-0.464 + i * 0.103, 1.056, z, 0.096, 0.073, 0.107, i % 2 ? '#76412f' : '#603429')

  // A high chalkboard and a rack of jars on the back wall.
  k.box(-0.811, 1.73, -5.387, 1.059, 0.938, 0.074, oak)
  panel(k, -0.811, 1.73, -5.346, 0.99, 0.861, '#31312f')
  k.sign(-0.811, 2.043, -5.336, 0.638, 0.143, 'Coffee', 'transparent', chalk, 0, {
    font: 'cursive',
    border: false,
  })
  for (let i = 0; i < 7; i++) {
    const w = 0.314 + ((i * 5) % 4) * 0.071
    panel(k, -1.231 + w / 2, 1.903 - i * 0.078, -5.34, w, 0.017, i ? '#d7cba9' : '#e1b877')
    panel(k, -0.467, 1.903 - i * 0.078, -5.34, 0.115, 0.015, '#d7cba9')
  }
  for (const y of [1.208, 1.535, 1.862]) {
    k.box(0.149, y, -5.313, 0.703, 0.036, 0.235, oak)
    for (const x of [-0.086, 0.069, 0.224, 0.379]) {
      k.cyl(x, y + 0.114, -5.302, 0.062, 0.061, 0.192, x < 0.1 ? '#805436' : '#b38451', 8)
      k.cyl(x, y + 0.217, -5.302, 0.058, 0.064, 0.017, steel, 8)
    }
  }
}

const plaster = 'render:#c5bda7'
// In the street photograph the purple glazed screen is seen nearly
// edge-on, with a pull at the far stile. The menu faces the window seats.
function entranceScreen(k: Kit) {
  const purple = '#66517b'
  k.at(0.539, 0, -0.659, -Math.PI / 2, () => {
    k.box(0, 0.729, 0, 0.929, 1.096, 0.068, purple)
    panel(k, 0, 1.774, 0, 0.786, 0.997, glass)
    for (const side of [-1, 1]) k.box(side * 0.426, 1.777, 0, 0.071, 1.014, 0.068, purple)
    k.box(0, 2.316, 0, 0.929, 0.089, 0.068, purple)
    k.box(0, 1.28, 0, 0.919, 0.034, 0.075, oak)
    for (const y of [1.331, 1.738]) k.rod(-0.425, y, 0.027, -0.425, y, 0.113, 0.021, steel)
    k.rod(-0.425, 1.331, 0.113, -0.425, 1.738, 0.113, 0.015, steel)
  })
  // Turn into the café past the glazed screen. The menu wall then
  // separates the tables from the stair for the length of its run.
  k.box(0.539, 1.436, -3.706, 0.102, 2.523, 3.423, plaster)
  k.box(0.539, 0.556, -3.706, 0.109, 0.747, 3.423, '#45515c')
  k.box(0.539, 2.486, -1.558, 0.101, 0.418, 0.879, plaster)
  k.box(0.539, 2.525, -0.659, 0.102, 0.347, 0.929, plaster)
  // Banknotes and small notices around the entry, as described by visitors.
  for (let i = 0; i < 6; i++) {
    const z = -0.392 - 0.196 * (i % 3),
      y = i < 3 ? 1.69 : 1.841
    k.box(1.443, y, z, 0.018, 0.103, 0.178, ['#a9b994', '#bea78f', '#c2becd'][i % 3], Math.sin(i * 5) * 0.09)
  }
}

function room(k: Kit) {
  // Stay inside both tapering party walls. The step sets the floor datum.
  k.box(0, 0.092, -2.844, 2.95, 0.182, 5.326, 'weatheredOak:#876349')
  k.box(0, 2.757, -1.735, 2.95, 0.125, 3.47, plaster)
  k.box(-0.433, 2.757, -4.489, 2.084, 0.125, 2.038, plaster)
  k.box(0, 1.405, -5.484, 2.97, 2.737, 0.12, plaster)
  for (const side of [-1, 1]) {
    k.box(side * 1.514, 1.419, -2.852, 0.12, 2.696, 5.307, plaster)
    k.box(side * 1.423, 0.553, -2.822, 0.07, 0.76, 5.243, '#45515c')
    k.box(side * 1.414, 0.948, -2.822, 0.09, 0.048, 5.243, '#474853')
  }
  // The wall notices and framed blackboard catch the oblique approach.
  entranceScreen(k)
  k.at(0.469, 1.814, -2.417, -Math.PI / 2, () => {
    k.box(0, 0, 0, 0.782, 0.899, 0.047, oak)
    panel(k, 0, 0, 0.026, 0.711, 0.828, '#333538')
    for (let i = 0; i < 9; i++) {
      panel(k, -0.074, 0.318 - i * 0.077, 0.031, 0.385 + (i % 3) * 0.051, 0.014, '#dbcaa7')
      panel(k, 0.251, 0.318 - i * 0.077, 0.031, 0.08, 0.014, chalk)
    }
  })
  // Narrow open rack beside the ordering counter.
  k.at(0.328, 0, -2.968, 0, () => {
    for (const x of [-0.129, 0.129]) {
      k.rod(x, 0.183, 0, x, 2.134, 0, 0.014, iron, 6)
      k.rod(x, 0.196, -0.144, x, 0.196, 0.144, 0.015, iron, 6)
    }
    k.box(0, 0.512, 0, 0.293, 0.658, 0.26, '#544335')
    for (let i = 0; i < 4; i++) {
      const y = 0.854 + i * 0.325
      k.box(0, y, 0, 0.296, 0.024, 0.279, iron)
      for (let j = -1; j <= 1; j++) {
        const x = j * 0.084
        k.cyl(x, y + 0.107, 0, 0.035, 0.036, 0.191, (i + j) % 2 ? '#64402b' : '#48603e', 7)
        k.cyl(x, y + 0.226, 0, 0.016, 0.019, 0.062, steel, 6)
        k.cyl(x, y + 0.093, 0, 0.037, 0.037, 0.069, j ? '#d0bd86' : '#bb684d', 7)
      }
    }
  })
  k.at(0, 0.183, 0, 0, () => {
    k.at(-0.739, 0, -0.433, 0.123, () => table(k))
    k.at(-0.741, 0, -1.584, 2.747, () => table(k))
    counter(k)
    // Upstairs seating is documented. The run behind the menu wall is inferred.
    k.box(1.016, 3.281, -4.466, 0.925, 0.08, 2.173, shadow)
    k.box(1.016, 2.891, -5.482, 0.925, 0.784, 0.133, shadow)
    for (const x of [0.562, 1.489]) k.box(x, 2.89, -4.489, 0.097, 0.786, 2.038, board)
    k.box(1.016, 2.891, -3.421, 0.925, 0.784, 0.102, board)
    for (let i = 0; i < 12; i++) {
      const rise = (i + 1) * 0.202
      k.box(1.018, rise / 2, -2.946 - i * 0.212, 0.763, rise, 0.213, '#78533d')
      k.box(1.018, rise, -2.929 - i * 0.212, 0.779, 0.041, 0.234, oak)
    }
    k.rod(0.654, 1.04, -2.937, 0.654, 2.52, -4.49, 0.036, oak, 6)
    for (let i = 0; i < 8; i += 2)
      k.box(0.654, 0.621 + i * 0.202, -2.937 - i * 0.212, 0.044, 0.862, 0.044, iron)

    for (const z of [-0.925, -2.568]) {
      k.rod(-0.729, 2.518, z, -0.729, 2.117, z, 0.009, iron)
      k.cyl(-0.729, 2.071, z, 0.047, 0.121, 0.112, '#986e44', 8)
      k.ball(-0.729, 2.003, z, 0.045, 0.048, 0.045, '#ffe3ac')
    }
  })
}

// A printed menu clipped to the glass and two fine loops of fairy lights.
function windowTrim(k: Kit) {
  k.box(0.264, 1.635, 0.181, 0.193, 0.347, 0.005, chalk)
  for (let i = 0; i < 9; i++) panel(k, 0.258, 1.769 - i * 0.033, 0.184, i % 2 ? 0.142 : 0.101, 0.008, frame)
  for (const upper of [false, true]) {
    let x = -1.405,
      y = upper ? 1.428 : 1.088
    for (let i = 1; i <= 12; i++) {
      const t = i / 12
      const u = -1.405 + 1.814 * t
      const v = upper
        ? 1.428 + 0.16 * t + 0.706 * (1 - Math.abs(2 * t - 1)) ** 2
        : 1.088 + 0.28 * t - 1.098 * t * (1 - t)
      k.rod(x, y, 0.116, u, v, 0.116, 0.003, '#b5a788', 4)
      k.box(u, v, 0.116, 0.014, 0.022, 0.014, '#fbe2ae')
      x = u
      y = v
    }
  }
}

function pavement(k: Kit, face: Elevation) {
  // The open folding table, two steel chairs and sandwich board in the
  // September 2022 photograph. Seat legs follow the small fall to the east.
  const { x, z, chair } = indigoTable
  const base = (u: number, v: number) => streetThreshold(k, id, face, u, v)
  k.at(x, base(x, z), z, 0, () => {
    for (let i = -4; i <= 4; i++)
      k.box(0, 0.72, i * 0.059, 0.611, 0.036, 0.054, i % 2 ? 'weatheredOak:#95765a' : 'weatheredOak:#b39573')
    for (const side of [-1, 1]) {
      for (const d of [-0.207, 0.207]) k.rod(side * 0.26, 0, d, -side * 0.245, 0.709, d, 0.022, oak, 6)
      k.rod(side * 0.22, 0.664, -0.238, side * 0.22, 0.664, 0.238, 0.021, oak, 6)
    }
  })
  const blue = 'metal:#839eb1'
  for (const side of [-1, 1]) {
    const u = x + side * chair
    k.at(u, base(u, z), z, (side * Math.PI) / 2, () => {
      for (const a of [-0.178, 0.178]) {
        k.rod(a, 0, -0.181, a, 0.805, 0.212, 0.013, blue, 6)
        k.rod(a, 0, 0.181, a, 0.421, -0.161, 0.013, blue, 6)
      }
      k.box(0, 0.428, 0, 0.381, 0.028, 0.365, blue)
      k.box(0, 0.725, 0.18, 0.374, 0.175, 0.025, blue, 0.37)
    })
  }
  const board = indigoBoard
  k.at(board.x, base(board.x, board.z), board.z, 0, () => {
    for (const s of [-1, 1]) {
      k.box(0, 0.533, s * 0.097, 0.462, 0.798, 0.027, '#1b202c', -s * 0.219)
      for (const u of [-0.228, 0.228]) k.rod(u, 0, s * 0.212, u, 0.925, 0, 0.016, iron, 5)
    }
    k.sign(0, 0.824, 0.055, 0.397, 0.135, 'indigo', 'transparent', violet, 0, {
      font: 'Arial',
      height: 1.06,
      border: false,
    })
    k.sign(0, 0.726, 0.074, 0.382, 0.074, 'COFFEE HOUSE', 'transparent', chalk, 0, { border: false })
  })
}

function shop(k: Kit, width: number, top: number) {
  // Only the strip between the two limewashed end piers is cut away.
  const brickwork = (a: number, b: number, low: number, high: number) =>
    k.box((a + b) / 2, (low + high) / 2, -0.105, b - a, high - low, 0.21, wall)
  brickwork(-0.4 * width, 0.445, -0.155, 0.64)
  brickwork(0.445, 0.684, -0.155, top)
  brickwork(0.684, 0.44 * width, 2.348, top)
  brickwork(-0.4 * width, 0.445, 2.685, top)
  k.box(-0.576, 0.076, 0.016, 2.495, 0.364, 0.052, '#212430')
  k.box(1.719, 0.076, 0.016, 0.211, 0.364, 0.052, '#212430')
  entrance(k, 1.147)
  room(k)
  windowTrim(k)
  panel(k, -0.502, 1.681, 0.185, 1.891, 2.046, glass)
  for (const x of [-1.449, 0.445]) k.box(x, 1.685, 0, 0.095, 2.063, 0.429, frame)
  for (const x of [-0.808, -0.196]) k.box(x, 2.465, 0.178, 0.056, 0.493, 0.071, frame)
  k.box(-0.502, 2.214, 0.166, 1.857, 0.066, 0.106, frame)
  k.box(-0.502, 0.641, 0.008, 2.063, 0.079, 0.449, frame)
  k.box(-0.502, 2.906, 0.091, 2.289, 0.43, 0.194, frame)
  k.box(-0.502, 2.915, 0.185, 2.201, 0.33, 0.032, green)
  for (let i = -10; i <= 10; i++) k.box(-0.502 + i * 0.099, 2.915, 0.202, 0.007, 0.331, 0.002, board)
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
  shopOpenings: [{ from: indigoFront[0], to: indigoFront[1], span: [0.1, 0.94], head }],
  name: 'Indigo Coffee House',
  aliases: ['8 St Edward’s Passage', 'Indigo Coffee'],
  view: [47.31, -65.94, 46.13, -61.56, 2.31925],
  wall,
  roof: 'slate:#927566',
  facade(k, face) {
    if (face.z < -61.5) {
      const base = streetThreshold(k, id, face, 1.147, 0.2)
      upper(k, face)
      pavement(k, face)
      k.at(0, base, 0, 0, () => shop(k, face.w, head - base))
      const x = 0.063 - face.w / 2
      k.rod(x, base, 0.067, x, face.h + 0.189, 0.067, 0.046, iron)
      for (const y of [1.58, 3.95, 6.215]) k.cyl(x, y, 0.067, 0.061, 0.061, 0.046, iron, 8)
    }
    return true
  },
} satisfies BuildingDetail
