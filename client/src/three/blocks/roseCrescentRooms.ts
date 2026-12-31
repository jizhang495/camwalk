import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { counter, lining, shelves } from './displayJoinery'
import { spray } from './planting'

// The front windows follow the established Rose Crescent displays. Fit-outs
// behind them are estimates, measured up from the common stone thresholds.
const cream = '#f3eee2'
const black = '#232126'
const blue = '#233f81'
const brass = 'metal:#bd9658'
const honey = 'weatheredOak:#ba905f'
const walnut = 'weatheredOak:#634235'
const light = '!#ffeac2'
const sides = [-1, 1]

function toiletries(k: Kit, x: number, y: number, z: number, n: number, cobalt: boolean) {
  const colour = cobalt ? '#183c97' : ['#a6492d', '#64483b', '#dc9c36', '#762737'][n % 4]
  const jar = cobalt && n % 4 === 1
  const pump = !jar && n % 3 === 0
  const h = jar ? 0.089 : 0.18 + (n % 3) * 0.019
  const r = jar ? 0.074 : 0.059
  k.cyl(x, y + h / 2, z, r, r, h, colour, 8)
  k.cyl(x, y + h + 0.022, z, jar ? r : 0.037, jar ? r : 0.037, 0.044, black, 8)
  if (pump) {
    k.box(x, y + h + 0.06, z, 0.02, 0.031, 0.021, brass)
    k.box(x - 0.023, y + h + 0.081, z, 0.079, 0.014, 0.023, black)
  }
  panel(k, x, y + h * 0.59, z + r + 0.001, 0.086, jar ? 0.052 : 0.094, cream)
  panel(k, x, y + h * 0.61, z + r + 0.002, 0.059, 0.013, cobalt ? blue : black)
}

function bottleStand(k: Kit, w: number, cobalt: boolean) {
  k.box(0, 0.187, 0, w, 0.374, 0.383, cobalt ? blue : walnut)
  for (const s of sides) k.box(s * (w / 2 - 0.024), 1.212, -0.082, 0.025, 1.698, 0.024, brass)
  const n = Math.floor(w / 0.217)
  for (let row = 0; row < 3; row++) {
    const y = 0.679 + row * 0.409
    k.box(0, y, 0, w, 0.036, 0.213, brass)
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n - 0.5) * (w - 0.059)
      toiletries(k, x, y + 0.018, 0.001, i + row * 2, cobalt)
    }
  }
  k.box(0, 2.03, 0, w, 0.055, 0.221, cobalt ? blue : black)
  k.box(0, 1.997, 0.036, w - 0.086, 0.012, 0.044, light)
}

export function apothecary(k: Kit, w: number) {
  lining(k, w - 0.343, 2.687, 4.349, '#e9d8b9', 'weatheredOak:#b78b5e')
  const stock = [blue, '#cbb389', '#859c69', '#af8795', '#f1e6c9']
  for (const s of sides) {
    k.at(s * 1.718, 0, -0.306, 0, () => bottleStand(k, 2.047, true))
    k.at(s * 2.634, 0, -2.054, (-s * Math.PI) / 2, () => shelves(k, 2.581, honey, stock))
    k.at(s * 1.881, 0, -4.112, 0, () => bottleStand(k, 1.086, true))
    // Drawer pulls below the rows of jars.
    for (let row = 0; row < 2; row++) {
      for (let j = -1; j <= 1; j++) {
        const x = s * 1.881 + j * 0.353
        const y = 0.434 + row * 0.144
        k.box(x, y, -4.124, 0.344, 0.136, 0.196, honey)
        k.box(x, y, -4.003, 0.097, 0.029, 0.049, brass)
      }
    }
  }
  k.at(-0.04, 0, -3.011, 0, () => counter(k, 2.316, blue, honey))
  k.box(0, 1.476, -4.242, 2.327, 1.994, 0.065, blue)
  k.sign(0, 1.949, -4.201, 1.963, 0.291, 'NEAL’S YARD', blue, cream, 0, { border: false })
  k.sign(0, 1.675, -4.201, 1.272, 0.152, 'REMEDIES', blue, cream, 0, { border: false, tracking: 0.12 })
  k.cyl(-0.546, 0.406, -1.563, 0.385, 0.385, 0.812, honey, 12)
  k.cyl(-0.546, 0.838, -1.563, 0.513, 0.513, 0.052, '#eee0bd', 16)
  for (let i = 0; i < 4; i++) toiletries(k, -0.821 + 0.185 * i, 0.864, -1.364, i, true)
  k.cyl(-0.52, 0.941, -1.683, 0.119, 0.083, 0.154, blue, 8)
  spray(k, -0.52, 1.147, -1.681, 0.261, '#d8bcda')
}

export function bathShop(k: Kit, w: number) {
  lining(k, w - 0.343, 2.687, 5.221, '#f0e2cf', '#c4ac90')
  k.at(-0.566, 0, -0.307, 0, () => bottleStand(k, 1.443, false))
  k.at(-1.09, 0, -2.202, Math.PI / 2, () => bottleStand(k, 2.613, false))
  k.at(0, 0, -4.977, 0, () => shelves(k, 2.271, walnut, ['#c66e39', black, '#97443c', '#bf9547']))
  k.at(-0.105, 0, -3.891, 0, () => counter(k, 1.832, walnut, cream))
  // Brass tap over the raised tester bowl.
  k.box(-0.492, 0.455, -1.883, 0.714, 0.91, 1.315, walnut)
  k.box(-0.492, 0.949, -1.883, 0.763, 0.078, 1.372, cream)
  k.cyl(-0.462, 1.056, -1.761, 0.227, 0.151, 0.136, '#fff8ea', 12)
  k.cyl(-0.462, 1.127, -1.761, 0.201, 0.201, 0.008, '#c7bdaa', 12)
  k.cyl(-0.751, 1.141, -1.761, 0.018, 0.018, 0.305, brass, 8)
  k.box(-0.674, 1.294, -1.761, 0.198, 0.034, 0.035, brass)
  for (let j = 0; j < 3; j++) toiletries(k, -0.685 + j * 0.199, 0.988, -2.174, j, false)
  for (let j = 0; j < 3; j++) {
    const x = 1.095,
      y = 0.869 + 0.414 * j
    k.box(x, y, -2.311, 0.468, 0.047, 1.842, walnut)
    for (let i = 0; i < 4; i++) {
      const z = -1.658 - i * 0.432
      k.box(x, y + 0.15, z, 0.285, 0.252, 0.308, (i + j) % 2 ? '#652537' : black)
      k.box(x, y + 0.151, z, 0.289, 0.258, 0.044, '#d6b676')
    }
  }
}

// A low glass case leaves a clear view across the gallery between displays.
function showcase(k: Kit, width: number) {
  k.box(0, 0.369, 0, width, 0.738, 0.537, blue)
  k.box(0, 0.753, 0, width, 0.03, 0.551, brass)
  for (const s of sides) {
    k.box(s * (width / 2 - 0.013), 0.953, 0, 0.026, 0.369, 0.54, brass)
    k.box(0, 0.953, s * 0.263, width - 0.043, 0.369, 0.011, 'plateGlass:#bbcbc7')
  }
  k.box(0, 1.154, 0, width, 0.032, 0.553, 'plateGlass:#b6c4ca')
  k.box(0, 1.137, 0.256, width, 0.031, 0.036, brass)
  k.box(0, 1.126, -0.228, width - 0.048, 0.024, 0.028, light)
  for (let j = -2; j <= 2; j++) {
    const x = (j * width) / 5
    k.box(x, 0.818, -0.005, width / 5 - 0.053, 0.055, 0.368, cream, 0.26)
    for (const s of sides) {
      k.box(x + s * 0.072, 0.906, -0.114, 0.054, 0.097, 0.025, brass, 0.26)
      k.ball(x + s * 0.072, 0.912, -0.087, 0.024, 0.029, 0.018, j % 2 ? '#8d3140' : blue)
    }
  }
}

export function jeweller(k: Kit, w: number) {
  lining(k, w - 0.343, 2.687, 5.49, '#ede2cb', '#9b8b7a')
  k.at(0, 0, -4.053, 0, () => showcase(k, 2.297))
  for (const s of sides) {
    k.at(s * 1.662, 0, -2.264, -s * 0.309, () => showcase(k, 1.32))
    k.at(s * 2.498, 0, -2.212, (-s * Math.PI) / 2, () => {
      k.box(0, 1.519, 0, 1.915, 1.306, 0.116, brass)
      k.box(0, 1.519, 0.069, 1.846, 1.229, 0.024, 'glass:#889395')
    })
  }
  for (const x of [-1.638, 0, 1.638]) {
    k.box(x, 1.531, -5.349, 1.282, 1.613, 0.191, brass)
    k.box(x, 1.531, -5.238, 1.21, 1.536, 0.054, blue)
    k.box(x, 1.187, -5.057, 1.177, 0.053, 0.337, cream)
    k.box(x, 2.152, -5.091, 1.158, 0.038, 0.22, light)
    for (const s of sides) {
      const u = x + s * 0.278
      k.cyl(u, 1.414, -5.051, 0.173, 0.084, 0.402, cream, 8)
      for (const d of sides) k.rod(u + d * 0.112, 1.592, -4.917, u, 1.391, -4.901, 0.009, brass, 5)
      k.ball(u, 1.378, -4.893, 0.029, 0.038, 0.022, brass)
    }
  }
}

// Keep open space above each frame tray so the fitting desk and mirror
// are visible through the window. The metal hinges sit behind the lenses.
function frames(k: Kit, w: number, rows: number) {
  const count = Math.floor(w / 0.348)
  for (const s of sides) k.box(s * (w / 2 - 0.037), 1.046, -0.092, 0.023, 2.092, 0.024, brass)
  for (let i = 0; i < rows; i++) {
    const y = 0.743 + i * 0.317
    k.box(0, y, 0, w, 0.036, 0.245, cream)
    k.box(0, y - 0.021, 0.096, w - 0.072, 0.019, 0.034, brass)
    for (let j = 0; j < count; j++) {
      const x = ((j + 0.5) / count - 0.5) * w
      const n = i * 3 + j
      const rim = [black, '#845132', '#32333a', '#794131', '#ac8044'][n % 5]
      const lens = n % 3 ? '#adbdbe' : '#403937'
      const segments = n % 2 ? 8 : 10
      for (const s of sides) {
        const u = x + s * 0.049
        k.cyl(u, y + 0.059, 0.079, 0.042, 0.042, 0.011, rim, segments, Math.PI / 2)
        k.cyl(u, y + 0.059, 0.087, 0.034, 0.034, 0.008, lens, segments, Math.PI / 2)
        k.box(x + s * 0.089, y + 0.046, 0.006, 0.006, 0.008, 0.151, rim, -0.311)
      }
      k.box(x, y + 0.071, 0.079, 0.029, 0.009, 0.012, rim)
    }
  }
}

export function optical(k: Kit, w: number) {
  const mint = '#46765b'
  lining(k, w - 0.343, 2.687, 5.366, '#e3dcc4', 'weatheredOak:#b98b62')
  k.at(0.666, 0, -0.243, 0, () => frames(k, w - 1.925, 3))
  k.at(1.712, 0, -2.515, -Math.PI / 2, () => frames(k, 2.413, 5))
  k.at(-0.859, 0, -5.128, 0, () => frames(k, 1.642, 5))
  k.box(0.933, 1.354, -5.259, 1.299, 2.446, 0.083, mint)
  k.cyl(0.933, 1.701, -5.195, 0.532, 0.532, 0.052, brass, 20, Math.PI / 2)
  k.cyl(0.933, 1.701, -5.16, 0.492, 0.492, 0.03, 'glass:#99acaf', 20, Math.PI / 2)
  k.at(0.148, 0, -3.421, 0, () => counter(k, 1.907, mint, cream))
  for (const s of sides) {
    const x = 0.068 + s * 0.517
    k.cyl(x, 0.242, -2.495, 0.152, 0.195, 0.484, honey, 8)
    k.cyl(x, 0.514, -2.495, 0.239, 0.239, 0.093, '#be704c', 10)
    k.box(x, 0.679, -2.253, 0.428, 0.358, 0.049, '#be704c', 0.115)
    k.box(x, 2.388, -3.427, 0.014, 0.596, 0.014, brass)
    k.ball(x, 1.997, -3.427, 0.153, 0.153, 0.153, light)
  }
}

function menu(k: Kit, x: number) {
  k.box(x, 1.993, -3.629, 1.178, 0.769, 0.074, black)
  panel(k, x, 1.993, -3.59, 1.123, 0.712, '!#ffefce')
  for (let i = 0; i < 4; i++) {
    const y = 1.783 + i * 0.136
    panel(k, x + 0.168, y, -3.586, 0.319, 0.027, '#4f3730')
    panel(k, x + 0.437, y, -3.586, 0.096, 0.027, '#b56e35')
  }
  for (const [i, colour] of ['#c78231', '#5c3420', '#d4a137', '#5a8034', '#f1ae41'].entries())
    k.ball(x - 0.275, 1.832 + 0.053 * i, -3.561, 0.206, i === 4 ? 0.106 : 0.039, 0.046, colour)
}

export function restaurant(k: Kit) {
  lining(k, 7.337, 2.687, 3.762, '#eee5d7', '#9f9284')
  k.box(0, 1.342, -3.698, 7.189, 2.683, 0.037, '#453932')
  for (let i = -2; i <= 2; i++) menu(k, i * 1.245)
  k.at(0, 0, -2.723, 0, () => counter(k, 5.682, honey, '#ddd4c1'))
  for (const s of sides) {
    // Order screens flank the path through the paired doors.
    k.at(s * 1.464, 0, -1.413, -s * 0.297, () => {
      k.box(0, 0.034, 0, 0.483, 0.068, 0.529, black)
      k.box(0, 0.438, 0, 0.174, 0.756, 0.132, '#968c7d')
      k.box(0, 1.357, 0, 0.563, 1.173, 0.163, cream)
      k.box(0, 1.467, 0.086, 0.499, 0.852, 0.029, black)
      panel(k, 0, 1.467, 0.102, 0.45, 0.797, '!#ede8d7')
      panel(k, 0, 1.767, 0.105, 0.45, 0.185, '#f5b52c')
      for (const y of [1.576, 1.394, 1.213])
        for (const d of sides) panel(k, d * 0.103, y, 0.105, 0.162, 0.131, d > 0 ? '#a63f2a' : '#416e59')
      k.box(0.135, 0.958, 0.129, 0.128, 0.144, 0.126, black)
    })
    const x = s * 2.476
    k.box(x, 1.066, -0.304, 2.238, 0.073, 0.505, honey)
    for (const j of [-1, 0, 1]) {
      const u = x + j * 0.686
      if (j) k.box(u, 0.515, -0.281, 0.048, 1.03, 0.317, black)
      k.cyl(u, 0.369, -0.867, 0.042, 0.042, 0.738, black, 8)
      k.cyl(u, 0.767, -0.867, 0.174, 0.174, 0.07, '#902c21', 8)
    }
    k.box(x, 1.116, -0.311, 0.427, 0.025, 0.279, '#51403b')
    k.cyl(x + 0.124, 1.221, -0.302, 0.063, 0.046, 0.187, '#be4634', 8)
    k.cyl(x + 0.124, 1.319, -0.302, 0.066, 0.066, 0.017, cream, 8)
  }
}
