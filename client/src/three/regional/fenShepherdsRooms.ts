import { panel, stroke } from '../blocks/botolphMasonry'
import { terrain, type Kit } from '../kit'
import { bayTable, fireside, post, tables } from './fenShepherdsPlan'

// Dining room after the 2025 refurbishment and close view of the hearth.
// https://www.greatbritishfoodawards.com/best-british-food-and-drink/review-ancient-shepherds-by-mark-poynton-fen-ditton-cambridge
// https://www.sainsburysmagazine.co.uk/lifestyle/food/taking-orders-the-ancient-shepherds-cambridge
const plaster = '#ead8d0'
const beam = '#a59c83'
const coal = '#2c2724'
const walnut = '#60412d'
const blue = '#28424a'
const chalk = '#f6f2e8'
const glow = 'light:#ffde9d'
const metal = 'metal:#a39b8f'
const linen = '#f4f4ef'
const turn = Math.PI / 2
type Grade = (x: number, z: number) => number

function floor(k: Kit) {
  terrain(k, () => {
    const colours = ['#885c40', '#855b43', '#80513b', '#986846', '#8a5c3f']
    for (let i = 0; i < 33; i++) {
      const f = -0.193 - i * 0.196
      let left = 0.781
      for (let j = 0; left < 18.22; j++) {
        const right = Math.min(18.22, left + (j ? 4.071 : 1.134 + (i % 4) * 0.911))
        k.convexGround(
          [
            [left, f],
            [right, f],
            [right, f - 0.196],
            [left, f - 0.196],
          ],
          0.035,
          colours[(i * 3 + j) % 5]
        )
        left = right
      }
    }
    k.convexGround(
      [
        [8.294, -6.661],
        [10.717, -6.661],
        [10.717, -8.775],
        [8.294, -8.775],
      ],
      0.035,
      'flags:#9d8c80'
    )
  })
}

function light(k: Kit, x: number, y = 1.944) {
  k.cyl(x, y, 0.034, 0.155, 0.155, 0.061, '#d4a66f', 14, turn)
  k.cyl(x, y, 0.086, 0.127, 0.142, 0.061, glow, 14, turn)
  k.cyl(x, y, 0.123, 0.105, 0.118, 0.019, 'light:#fff4d1', 14, turn)
}

// Small original still-life studies suggest the changing display supplied
// by Fen Ditton Gallery. The prints are not reproductions.
function picture(k: Kit, x: number, y: number, tint: string, w = 0.489) {
  const h = w * 1.163
  k.box(x, y, 0.031, w, h, 0.057, coal)
  panel(k, x, y, 0.061, w - 0.028, h - 0.028, chalk)
  panel(k, x, y, 0.063, w * 0.684, h * 0.701, '#dac7aa')
  panel(k, x, y - 0.087, 0.064, w * 0.683, 0.083, '#a08a75')
  for (const s of [-1, 1]) {
    const u = x + s * 0.054
    k.tri([u - 0.058, y - 0.065, 0.065], [u + 0.055, y - 0.067, 0.065], [u + s * 0.026, y + 0.094, 0.065], tint)
    k.tri(
      [u + 0.055, y - 0.067, 0.066],
      [u - s * 0.018, y + 0.058, 0.066],
      [u + s * 0.026, y + 0.094, 0.066],
      tint
    )
    stroke(k, u + s * 0.024, y + 0.056, u + s * 0.061, y + 0.113, 0.067, 0.016, '#496041')
  }
}

// One fire breast is at the east end. The other has a clear opening
// between dining areas, as seen behind the set tables in the close view.
function hearth(k: Kit, through: boolean) {
  const brick = 'stock:#a47a58:#895941:0.51'
  const depth = through ? 0.508 : 0.334
  for (const s of [-1, 1]) {
    k.box(s * 0.781, 0.637, 0, 0.287, 1.655, depth, brick)
    k.box(s * 0.933, 1.254, 0, 0.066, 2.782, depth, beam)
    k.box(s * 0.41, 2.034, 0, 0.099, 1.236, depth, beam)
  }
  k.box(0, 1.461, 0, 1.87, 0.168, depth + 0.07, beam)
  k.box(0, 2.075, 0, 1.805, 1.062, depth - 0.044, plaster)
  k.box(0, 2.333, 0, 1.866, 0.067, depth, beam)
  k.box(0, 0.087, 0, 1.92, 0.157, depth + 0.079, 'flags:#483d35')
  k.box(0, 1.32, 0, 1.283, 0.139, depth - 0.049, '#463b32')
  if (through) return
  panel(k, 0, 0.733, -0.154, 1.315, 1.26, '#241c19')
  k.box(0, 0.917, 0.026, 1.278, 0.719, 0.19, '#372921')
  k.box(0, 0.33, 0.031, 0.937, 0.226, 0.183, coal)
  for (const j of [-2, -1, 0, 1, 2]) {
    k.box(j * 0.157, 0.464, 0.086, 0.154, 0.097, 0.177, '#67432b', 0, j * 0.13, j * 0.2)
    k.rod(j * 0.173, 0.16, 0.146, j * 0.194, 0.461, 0.173, 0.013, coal, 5)
  }
  k.box(0, 0.416, 0.172, 0.861, 0.024, 0.029, coal)
  k.box(0, 1.559, 0.141, 1.946, 0.073, 0.229, '#83785e')
}

function curtains(k: Kit) {
  for (const [a, b] of [
    [-2.248, -0.233],
    [-6.634, -4.487],
  ]) {
    k.box(10.536, 1.231, (a + b) / 2, 0.118, 2.799, b - a, plaster)
    const z = b === -0.233 ? a : b
    k.box(10.534, 1.256, z, 0.212, 2.741, 0.117, beam)
    const sign = b === -0.233 ? 1 : -1
    for (let j = 0; j < 7; j++)
      k.box(
        10.534 + (j % 2 ? 0.046 : -0.043),
        1.398,
        z + sign * (0.073 * j - 0.025),
        0.146,
        2.311,
        0.092,
        j % 2 ? '#57513e' : '#78624d',
        0,
        sign * 0.095
      )
  }
  k.box(10.536, 2.49, -3.414, 0.18, 0.239, 6.425, beam)
  k.rod(10.538, 2.433, -4.937, 10.538, 2.433, -1.743, 0.031, 'metal:#a77c42', 7)
}

function structure(k: Kit) {
  k.box(9.504, 2.716, -3.407, 17.437, 0.218, 6.492, '#e8e0d6')
  k.box(9.52, 2.674, -7.61, 2.386, 0.114, 2.043, '#e1d7c9')
  k.box(post[0], 1.208, post[1], 0.182, 2.841, 0.184, beam)
  k.box(5.613, 2.475, post[1], 9.833, 0.28, 0.181, beam)
  for (const x of [post[0], 5.334, 7.931, 12.837, 16.221]) k.box(x, 2.523, -3.404, 0.156, 0.17, 6.442, beam)
  k.box(5.329, 1.274, -6.175, 0.41, 2.72, 0.919, plaster)
  k.at(0.966, 0, -4.068, turn, () => {
    hearth(k, false)
    k.at(0, 0, 0.168, 0, () => light(k, 0, 1.997))
  })
  k.at(5.334, 0, -4.849, turn, () => hearth(k, true))
  k.at(0.811, 0, 0, turn, () => {
    light(k, 5.953, 1.972)
    picture(k, 5.947, 1.387, '#374059', 0.411)
    picture(k, 2.118, 1.531, '#834628')
  })
  k.at(0, 0, -6.631, 0, () => {
    panel(k, 4.557, 1.273, 0, 7.524, 2.76, plaster)
    light(k, 3.083, 1.971)
    picture(k, 3.079, 1.431, '#aa633e', 0.397)
    picture(k, 4.195, 1.668, '#616c3b', 0.582)
    picture(k, 7.491, 1.624, '#344751', 0.738)
    k.box(1.911, 1.132, 0.068, 1.097, 2.306, 0.122, '#b8ad98')
    panel(k, 1.911, 1.101, 0.133, 0.935, 2.175, '#e7dbc4')
    for (const u of [1.703, 2.111])
      for (const y of [0.613, 1.649]) {
        panel(k, u, y, 0.135, 0.352, 0.83, '#c6b99f')
        panel(k, u, y, 0.138, 0.311, 0.785, '#e2d6bf')
      }
    k.box(2.217, 1.161, 0.18, 0.134, 0.033, 0.074, 'metal:#b28f57')
  })
  k.at(18.201, 0, 0, -turn, () => {
    panel(k, -3.401, 1.275, 0, 6.443, 2.757, plaster)
    light(k, -2.215)
    picture(k, -3.399, 1.625, '#7d3b32', 0.691)
  })
  curtains(k)
}

function chair(k: Kit, x: number) {
  k.at(x, 0, 0, 0, () => {
    for (const s of [-1, 1]) {
      for (const t of [-1, 1])
        k.box(s * 0.163, 0.217, t * 0.183, 0.042, 0.434, 0.041, walnut, 0.061 * t, 0, -0.059 * s)
      k.box(0.174, 0.646, s * 0.178, 0.082, 0.356, 0.164, blue, 0.014, -s * 0.544, -0.119)
    }
    k.box(0.199, 0.642, 0, 0.082, 0.419, 0.291, blue, 0, 0, -0.097)
    k.box(0, 0.437, 0, 0.436, 0.113, 0.469, blue)
  })
}

function forTwo(k: Kit, round = false) {
  if (round) k.cyl(0, 0.746, 0, 0.491, 0.491, 0.078, 'honedStone:#c9b3a7', 20)
  else k.box(0, 0.746, 0, 0.768, 0.078, 0.783, 'honedStone:#c9b3a7')
  k.box(0, 0.359, 0, 0.104, 0.711, 0.104, walnut)
  k.box(0, 0.03, 0, 0.514, 0.058, 0.511, coal)
  const seats = round ? 4 : 2
  for (let i = 0; i < seats; i++)
    k.at(0, 0, 0, (i * Math.PI * 2) / seats, () => {
      chair(k, round ? 0.681 : 0.609)
      k.box(round ? 0.303 : 0.225, 0.798, 0.022, 0.222, 0.024, 0.098, linen)
      k.box(round ? 0.311 : 0.233, 0.816, 0.044, 0.221, 0.018, 0.049, chalk)
      const x = round ? 0.171 : 0.105
      k.box(x, 0.847, -0.176, 0.009, 0.127, 0.009, metal)
      k.cyl(x, 0.944, -0.176, 0.047, 0.033, 0.111, 'plateGlass:#c4d7df', 9)
      k.box(x, 0.788, -0.176, 0.071, 0.006, 0.066, metal)
    })
  k.box(0, 0.821, 0.01, 0.042, 0.069, 0.051, chalk)
}

function bottle(k: Kit, x: number, y: number, z: number, i: number) {
  const tint = ['#5b4932', '#555023', '#3b432c', '#4d2523'][i % 4]
  k.cyl(x, y + 0.104, z, 0.046, 0.049, 0.212, tint, 5)
  k.cyl(x, y + 0.245, z, 0.017, 0.031, 0.081, tint, 5)
  panel(k, x, y + 0.116, z + 0.048, 0.069, 0.081, i % 2 ? chalk : '#be933f')
}

function bar(k: Kit) {
  k.at(15.831, 0, -4.779, 0, () => {
    k.box(0, 0.586, 0, 4.617, 1.331, 0.698, 'weatheredOak:#714630')
    for (let i = 0; i < 6; i++) {
      const u = (i - 2.5) * 0.743
      panel(k, u, 0.762, 0.351, 0.689, 0.756, '#493325')
      panel(k, u, 0.762, 0.354, 0.617, 0.689, '#734739')
    }
    k.box(0, 1.259, 0, 4.732, 0.089, 0.789, 'honedStone:#c8b5a7')
    k.box(0, 1.166, 0.346, 4.679, 0.021, 0.067, glow)
    k.box(0, 1.328, -1.561, 4.652, 2.558, 0.529, '#433129')
    panel(k, 0, 1.796, -1.294, 4.333, 1.275, '#877258')
    for (const y of [1.238, 1.738, 2.238]) {
      k.box(0, y, -1.178, 4.443, 0.051, 0.232, walnut)
      k.box(0, y - 0.041, -1.11, 4.373, 0.024, 0.027, glow)
      if (y < 2)
        for (let i = 0; i < 12; i++) bottle(k, (i - 5.5) * 0.342, y + 0.035, -1.143, i + Math.round(y * 4))
    }
    k.box(1.218, 1.363, 0.047, 0.347, 0.133, 0.231, coal)
    k.box(1.216, 1.533, 0.048, 0.361, 0.241, 0.046, '#343435', 0.224)
    k.box(1.216, 1.537, 0.076, 0.309, 0.188, 0.026, 'glass:#65716e', 0.224)
    k.box(-1.371, 1.321, 0.094, 0.676, 0.036, 0.381, '#3a3434')
    for (const u of [-1.565, -1.382, -1.183])
      k.cyl(u, 1.412, 0.08, 0.059, 0.048, 0.147, 'plateGlass:#e4dccf', 8)
  })
  // Diners can see the pass. The service recess ends behind the lamps.
  k.at(12.085, 0, -6.564, 0, () => {
    k.box(0, 0.574, 0, 2.734, 1.19, 0.311, beam)
    k.box(0, 1.159, 0.041, 2.761, 0.067, 0.312, metal)
    k.box(0, 2.428, 0, 2.738, 0.362, 0.278, metal)
    k.box(0, 1.731, -1.523, 2.664, 1.356, 0.073, 'paintedStock:#f7ecd9')
    k.box(0, 1.228, -0.947, 2.61, 0.108, 1.154, metal)
    for (const s of [-1, 1]) {
      k.box(1.357 * s, 1.693, -0.694, 0.071, 1.382, 1.704, beam)
      k.cyl(0.571 * s, 2.129, -0.206, 0.019, 0.019, 0.249, metal, 6)
      k.cyl(0.571 * s, 1.977, -0.206, 0.069, 0.194, 0.125, metal, 10)
      k.cyl(0.571 * s, 1.909, -0.206, 0.161, 0.167, 0.014, glow, 10)
      for (let i = 0; i < 3; i++) k.cyl(0.731 * s, 1.294 + i * 0.034, -0.829, 0.163, 0.114, 0.028, chalk, 12)
    }
  })
}

export function restaurant(k: Kit, grade: Grade) {
  floor(k)
  structure(k)
  bar(k)
  for (const [x, z] of tables) k.at(x, grade(x, z), z, 0, () => forTwo(k))
  k.at(fireside[0], grade(...fireside), fireside[1], turn, () => forTwo(k))
  k.at(bayTable[0], grade(...bayTable), bayTable[1], 0, () => forTwo(k, true))
}
