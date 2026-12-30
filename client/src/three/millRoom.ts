import type { Kit } from './kit'
import { panel } from './wallPanel'

// The Mill, 14 Mill Lane. Local origin is the step under THE MILL.
// The counter, tables and side room are inferred from CAMRA's survey
// and the pub's private hire photographs. +X goes towards the river.
const oak = 'weatheredOak:#ac774c'
const walnut = '#633b27'
const rail = '#42271e'
const brass = 'metal:#cf9b52'
const iron = '#242226'
const leather = '#793633'
const ivory = '#eddcb8'
const plaster = 'render:#cfb792'
const sides = [-1, 1]

function rooms(k: Kit) {
  // Mill Lane rises eastwards. The two low risers keep the boards clear
  // of the grade, with a level path between the lower corner thresholds.
  const boards = (left: number, right: number, near: number, far: number, y: number) =>
    k.box(
      (left + right) / 2,
      y - 0.123,
      -(near + far) / 2,
      right - left,
      0.246,
      far - near,
      'weatheredOak:#896346'
    )
  boards(-10.58, -3.72, 0, 3.73, 0.34)
  boards(-3.72, -0.72, 0, 3.338, 0.17)
  boards(-3.72, -1.45, 3.338, 3.73, 0.34)
  boards(-1.45, -0.72, 3.338, 3.73, 0.17)
  boards(-0.72, 4.013, 0, 2.31, 0)
  boards(-0.72, 2.26, 2.31, 3.73, 0.17)
  boards(2.26, 3.848, 2.31, 6.78, 0)
  boards(-7.03, -1.45, 3.73, 6.49, 0.34)
  boards(-1.45, 2.26, 3.73, 6.78, 0.17)
  boards(-1.45, 3.66, 6.78, 10.81, 0.34)
  k.box(3.838, -0.027, -5.225, 0.236, 0.053, 0.907, 'stone:#b2a894', 0, 0.038)

  // The brick side room stops short of the service yard. The return
  // beyond the counter follows the narrow southern leg of the footprint.
  k.box(-3.305, 2.946, -1.873, 14.59, 0.104, 3.75, plaster)
  k.box(-1.607, 2.946, -5.131, 10.866, 0.104, 2.77, plaster)
  k.box(1.099, 2.946, -8.633, 5.14, 0.104, 4.234, plaster)
  k.box(-10.56, 1.45, -1.89, 0.105, 2.91, 3.78, walnut)
  k.box(-8.788, 1.45, -3.718, 3.58, 2.91, 0.116, 'brick:#bd8159')
  k.box(-7.003, 1.45, -5.103, 0.133, 2.91, 2.88, plaster)
  k.box(-4.225, 1.45, -6.462, 5.66, 2.91, 0.111, plaster)
  k.box(-1.445, 1.45, -8.608, 0.128, 2.91, 4.411, walnut)
  k.box(1.109, 1.45, -10.75, 5.224, 2.91, 0.133, rail)
  for (const x of [-6.93, -1.39]) {
    k.box(x, 2.777, -3.243, 0.174, 0.242, 6.108, rail)
    k.box(x, 1.391, -3.664, 0.19, 2.78, 0.19, walnut)
  }
  k.box(-6.93, 1.421, -0.785, 0.14, 2.842, 1.139, walnut)
  k.box(-6.93, 0.653, -2.022, 0.122, 0.861, 1.414, walnut)
  k.box(-6.93, 1.117, -2.022, 0.189, 0.067, 1.454, oak)
}

// A pair of mixed dining chairs, turned in towards the table.
// Leave a glass and a candle by the window.
function table(k: Kit) {
  k.box(0, 0.722, 0, 0.826, 0.058, 0.704, oak)
  k.cyl(0, 0.352, 0, 0.054, 0.054, 0.698, iron, 8)
  k.cyl(0, 0.029, 0, 0.241, 0.241, 0.058, iron, 8)
  for (const s of sides) {
    const x = s * 0.604
    k.box(x, 0.446, 0, 0.39, 0.06, 0.414, s > 0 ? leather : '#405852')
    for (const dz of [-0.157, 0.157]) {
      k.box(x - s * 0.155, 0.223, dz, 0.038, 0.446, 0.038, walnut)
      k.box(x + s * 0.16, 0.435, dz, 0.038, 0.87, 0.038, walnut)
    }
    k.box(x + s * 0.163, 0.785, 0, 0.054, 0.135, 0.412, oak)
    k.box(x + s * 0.163, 0.64, 0, 0.041, 0.048, 0.366, walnut)
  }
  k.box(-0.178, 0.755, 0.007, 0.129, 0.008, 0.132, ivory)
  k.cyl(-0.178, 0.828, 0.007, 0.039, 0.039, 0.14, '#b96422', 8)
  k.cyl(-0.178, 0.906, 0.007, 0.04, 0.04, 0.019, ivory, 8)
  k.cyl(0.179, 0.806, -0.132, 0.051, 0.051, 0.11, '#ba6c39', 8)
  k.ball(0.179, 0.869, -0.132, 0.023, 0.039, 0.023, '!#ffce78')
}

function pendant(k: Kit, x: number, z: number, y: number) {
  k.rod(x, 2.897, z, x, y, z, 0.012, iron, 6)
  k.cyl(x, y, z, 0.048, 0.048, 0.126, brass, 8)
  k.cyl(x, y - 0.107, z, 0.073, 0.21, 0.124, 'enamel:#355249', 12)
  k.cyl(x, y - 0.174, z, 0.213, 0.213, 0.026, '!#f2a04e', 12)
  k.ball(x, y - 0.192, z, 0.069, 0.072, 0.069, '!#ffe5b4')
}

const drinks = ['#993c2e', '#d1ad65', '#43706b', '#292225', '#76505a', '#e8c994', '#405535', '#ac5735']

function spirits(k: Kit, x: number, y: number) {
  k.box(x, y - 0.026, -1.694, 1.17, 0.052, 0.283, oak)
  k.box(x, y - 0.063, -1.605, 1.055, 0.023, 0.052, '!#e4af6a')
  for (let i = 0; i < 8; i++) {
    const u = x + (i - 3.5) * 0.134
    const h = 0.18 + 0.023 * ((i + Math.round(y * 5)) % 3)
    const tint = ['#38615a', '#c28040', '#743924', '#47563a'][(i + (x > 0 ? 1 : 0)) % 4]
    k.cyl(u, y + h / 2, -1.659, 0.048, 0.048, h, tint, 8)
    k.cyl(u, y + h + 0.038, -1.659, 0.021, 0.021, 0.081, tint, 8)
    panel(k, u, y + h * 0.49, -1.609, 0.074, h * 0.53, i % 3 ? ivory : '#b65739')
  }
}

// Eight handpumps, with separate clips, on the block top. Let the
// counter turn away from Mill Lane at the approach to the rear snug.
function bar(k: Kit) {
  k.box(-0.197, 0.483, 0, 4.503, 0.964, 0.77, '#17596c')
  k.box(-0.21, 0.991, 0, 4.614, 0.076, 0.876, oak)
  k.cyl(2.043, 0.477, 0, 0.386, 0.386, 0.954, '#17596c', 12)
  k.cyl(2.043, 0.988, 0, 0.438, 0.438, 0.075, oak, 12)
  for (let i = -3; i <= 3; i++) {
    const x = -0.194 + i * 0.629
    k.box(x, 0.466, 0.396, 0.566, 0.774, 0.033, '#103a49')
    k.box(x, 0.466, 0.418, 0.502, 0.698, 0.022, '#206579')
  }
  k.rod(-2.358, 0.198, 0.537, 2.035, 0.198, 0.537, 0.024, brass)
  for (const x of [-2.206, 0, 1.94]) k.rod(x, 0.198, 0.393, x, 0.198, 0.533, 0.018, brass)

  for (const s of sides) {
    const x = 1.529 * s
    k.box(x, 1.677, -1.788, 1.251, 1.338, 0.09, rail)
    for (const y of [1.124, 1.539, 1.953]) spirits(k, x, y)
    k.box(0.777 * s, 1.047, 0.103, 1.36, 0.032, 0.29, brass)
  }
  for (const x of [-1.716, -0.864, 0, 0.941]) {
    k.cyl(x, 0.374, 0.866, 0.035, 0.035, 0.748, iron, 8)
    k.cyl(x, 0.025, 0.866, 0.194, 0.194, 0.05, iron, 12)
    k.cyl(x, 0.752, 0.866, 0.185, 0.185, 0.071, x < -1 || x > 0 ? leather : '#315572', 12)
  }
  for (const [i, clip] of drinks.entries()) {
    const x = (i - 3.5) * 0.324 + (i < 4 ? -0.145 : 0.145)
    k.cyl(x, 1.175, 0.076, 0.036, 0.036, 0.228, brass, 8)
    k.rod(x, 1.272, 0.076, x, 1.54, -0.012, 0.027, iron)
    k.ball(x, 1.532, -0.011, 0.037, 0.068, 0.037, iron)
    k.cyl(x, 1.271, 0.148, 0.096, 0.096, 0.056, clip, 10, Math.PI / 2)
    panel(k, x, 1.277, 0.18, 0.114, 0.043, i === 1 || i === 5 ? rail : ivory)
  }
  k.box(-1.959, 1.167, 0, 0.085, 0.277, 0.086, iron)
  k.box(-1.959, 1.308, 0, 0.357, 0.244, 0.074, iron, -0.29)
  k.box(-1.959, 1.319, 0.037, 0.316, 0.196, 0.009, '!#a9bab0', -0.29)
  k.box(0, 1.771, -1.775, 1.714, 1.146, 0.072, walnut)
  panel(k, 0, 1.771, -1.736, 1.62, 1.057, '#213732')
  k.sign(0, 2.165, -1.729, 1.27, 0.189, 'CASK ALES', 'transparent', ivory, 0, {
    border: false,
    tracking: 0.058,
  })
  for (const s of sides)
    for (let i = 0; i < 4; i++) {
      const x = s * 0.385
      panel(k, x - 0.099, 1.946 - i * 0.168, -1.729, 0.368 + (i % 3) * 0.055, 0.029, ivory)
      panel(k, x + 0.254, 1.946 - i * 0.168, -1.729, 0.104, 0.026, '#dfa652')
    }
  k.box(-0.013, 2.395, -1.681, 4.384, 0.106, 0.337, oak)
}

// The wood burner beneath the framed islands in the pub's snug photo.
function hearth(k: Kit) {
  k.box(0, 0.488, 0.16, 1.44, 0.976, 0.343, 'brick:#a4603f')
  k.box(0, 0.439, 0.343, 0.938, 0.879, 0.052, '#231815')
  k.box(0, 0.056, 0.406, 1.525, 0.112, 0.749, 'stone:#625445')
  k.box(0, 1.034, 0.208, 1.685, 0.118, 0.456, oak)
  k.box(0, 0.41, 0.493, 0.637, 0.571, 0.314, iron)
  k.cyl(0, 0.78, 0.456, 0.071, 0.071, 0.175, iron, 8)
  panel(k, 0, 0.431, 0.655, 0.502, 0.339, '!#9b3918')
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.09
    k.tri(
      [x - 0.058, 0.277, 0.659],
      [x + 0.056, 0.277, 0.659],
      [x + 0.028, 0.579 - 0.039 * Math.abs(i), 0.659],
      i % 2 ? '!#f36724' : '!#ffb33f'
    )
  }
  k.box(0, 1.756, 0.075, 0.998, 1.188, 0.106, rail)
  panel(k, 0, 1.756, 0.137, 0.922, 1.116, ivory)
  panel(k, 0, 1.756, 0.141, 0.818, 1.004, '#82928a')
  const coast = [
    [-0.19, 0.374],
    [0.059, 0.418],
    [-0.044, 0.31],
    [0.111, 0.315],
    [0.023, 0.161],
    [0.109, 0.054],
    [0.141, -0.097],
    [0.279, -0.151],
    [0.209, -0.245],
    [0.295, -0.297],
    [0.119, -0.335],
    [-0.24, -0.404],
    [-0.072, -0.264],
    [-0.166, -0.19],
    [-0.017, -0.086],
    [-0.039, 0.053],
    [-0.181, 0.12],
    [-0.114, 0.19],
  ]
  for (let i = 0; i < coast.length; i++) {
    const [x, y] = coast[i],
      [u, v] = coast[(i + 1) % coast.length]
    k.tri([0.018, 1.748, 0.145], [x, 1.756 + y, 0.145], [u, 1.756 + v, 0.145], i % 3 ? '#dcc091' : '#d3b177')
  }
  k.ball(-0.25, 1.715, 0.145, 0.094, 0.149, 0.004, '#d6b784')
  k.rod(-0.299, 2.363, 0.184, 0.299, 2.363, 0.184, 0.04, brass)
  k.box(0, 2.33, 0.186, 0.548, 0.018, 0.064, '!#ffdaa0')
}

function snug(k: Kit) {
  for (let i = -3; i <= 3; i++) {
    const x = 1.045 + 0.694 * i
    k.box(x, 1.228, -10.65, 0.626, 2.367, 0.085, walnut)
    for (const y of [0.58, 1.751]) k.box(x, y, -10.601, 0.529, 0.989, 0.036, oak)
  }
  k.at(1.062, 0, -10.577, 0, () => hearth(k))
  for (const s of sides) {
    const x = 1.07 + s * 1.606
    k.at(x, 0, -8.812, s * 0.114, () => table(k))
    k.at(x, 0, -7.787, -s * 0.067, () => table(k))
    k.at(x, 0, -9.926, 0, () => table(k))
    k.box(1.07 + s * 1.791, 1.269, -6.953, 1.451, 2.538, 0.128, rail)
    k.box(1.07 + s * 1.791, 1.213, -6.88, 1.317, 2.243, 0.051, walnut)
    k.box(1.07 + s * 1.791, 1.027, -6.832, 1.376, 0.061, 0.066, oak)
  }
  k.box(1.07, 2.298, -6.952, 2.159, 0.499, 0.157, rail)
  k.sign(1.07, 2.293, -6.863, 1.429, 0.24, 'The Snug', 'transparent', ivory, 0, { border: false, weight: 400 })
}

function records(k: Kit) {
  k.box(0, 0.392, 0, 1.333, 0.731, 0.458, walnut)
  k.box(0, 0.782, 0, 1.421, 0.065, 0.492, oak)
  for (const s of sides) {
    panel(k, 0.439 * s, 0.488, 0.235, 0.368, 0.421, '#ad895f')
    for (let i = -2; i <= 2; i++) k.box(s * 0.44 + i * 0.066, 0.488, 0.241, 0.018, 0.425, 0.017, rail)
    k.cyl(s * 0.15, 0.455, 0.246, 0.039, 0.039, 0.044, brass, 8, Math.PI / 2)
  }
  panel(k, 0, 0.61, 0.238, 0.414, 0.104, '!#e79e58')
  k.cyl(0.183, 0.827, 0, 0.176, 0.176, 0.023, iron, 16)
  k.cyl(0.183, 0.842, 0, 0.056, 0.056, 0.009, leather, 12)
  k.rod(0.401, 0.868, -0.126, 0.289, 0.85, 0.081, 0.009, brass)
  for (const [i, tint] of drinks.entries()) k.box(-0.535 + i * 0.023, 0.973, 0, 0.023, 0.316, 0.316, tint)
}

export function millRoom(k: Kit) {
  rooms(k)
  k.at(-4.081, 0.34, -4.596, 0, () => bar(k))
  k.at(0, 0.34, 0, 0, () => snug(k))
  k.at(3.451, 0, -2.352, -Math.PI / 2 + 0.038, () => records(k))
  // A framed board hangs on the exposed brick, beyond the eastern window.
  k.box(-9.219, 1.894, -3.615, 1.465, 1.14, 0.112, walnut)
  panel(k, -9.219, 1.894, -3.555, 1.361, 1.046, '#26403b')
  k.sign(-9.219, 2.181, -3.546, 1.135, 0.196, 'THE MILL', 'transparent', ivory, 0, { border: false })
  k.sign(-9.219, 1.882, -3.546, 0.854, 0.152, 'Pub Quiz', 'transparent', '#f4b66f', 0, {
    border: false,
    font: 'cursive',
  })
  for (const s of sides) k.box(-9.219, 1.64 + s * 0.033, -3.546, 0.697 + s * 0.166, 0.016, 0.009, ivory)
  for (const [x, y, z, turn] of [
    [-9.411, 0.34, -1.451, 1.59],
    [-5.487, 0.34, -0.883, 0.107],
    [-2.223, 0.17, -0.91, -0.03],
    [2.058, 0, -0.892, 0.062],
    [1.568, 0.17, -4.283, 1.634],
  ])
    k.at(x, y, z, turn, () => table(k))
  for (const [x, z] of [
    [-9.297, -1.34],
    [-5.684, -1.096],
    [-2.247, -1.073],
    [-5.418, -4.543],
    [-2.704, -4.543],
    [2.054, -0.885],
    [1.52, -4.193],
    [-0.574, -8.736],
    [2.622, -8.736],
  ])
    pendant(k, x, z, z > -1.2 ? 2.062 : 2.413)
}
