import type { Kit } from './kit'
import { bakes, espresso } from './blocks/botolphCoffee'
import { counter, lining, shelves } from './blocks/displayJoinery'

// Ground-floor survey e01/e02. Retain the July 2024 tenants in the survey.
// Columns, glazing and returns follow the building photos. Display contents,
// joinery dimensions and the interiors are illustrative.
// https://panterhudspith.com/project/christs-lane/
// https://www.geograph.org.uk/photo/7481429
// https://www.geograph.org.uk/photo/7662590
const pale = 'portland:#e9d9c3'
const bronze = 'metal:#806446'
const aluminium = 'metal:#b9b9b5'
const gasket = '#24292c'
const chalk = '#f4f2eb'
const blue = '#144886'
const green = '#213a33'
const sans = { border: false, font: 'Arial, sans-serif', tracking: 0.027, height: 0.74 }

// A single pane of glazing runs behind each set of frames. The two
// centre leaves sit back from the show windows, with a flush metal threshold.
function glazing(k: Kit, w: number, bays: number, room: string, frame: string, automatic = false, floor = 0) {
  const step = w / bays
  // Keep the heads of the shopfronts under the common beam. Carry the
  // plinths another 20 cm down at the two long downhill display bays.
  const bury = floor === 0 ? 0 : 0.2
  const foot = floor - bury
  k.box(0, 1.4 + floor / 2, 0.072, w - 0.074, 2.716 - floor, 0.04, room)
  k.box(0, 2.754, 0.185, w, 0.138, 0.266, frame)
  k.box(0, 2.656, 0.198, w, 0.054, 0.202, gasket)
  k.box(0, 2.237 + floor, 0.146, w, 0.071, 0.138, frame)
  k.box(0, 3.135, 0.149, w, 0.632, 0.245, frame)
  k.box(0, 3.467, 0.184, w, 0.058, 0.365, frame)
  k.box(0, 3.423, 0.304, w, 0.037, 0.024, gasket)
  for (let i = 0; i <= bays; i++) {
    const u = step * (i - bays / 2)
    if (!u) continue
    const edge = i === 0 || i === bays
    k.box(u, 1.365 + foot / 2, 0.197, edge ? 0.144 : 0.076, 2.73 - foot, 0.226, frame)
    k.box(u, 1.365 + foot / 2, 0.31, edge ? 0.108 : 0.046, 2.73 - foot, 0.013, frame)
  }
  for (const side of [-1, 1]) {
    const x = (side * (step + w / 2)) / 2
    const wide = w / 2 - step
    k.box(x, 0.118 + floor - bury / 2, 0.178, wide, 0.236 + bury, 0.214, frame)
    k.box(x, 0.244 + floor, 0.214, wide, 0.049, 0.192, aluminium, 0.111)
    k.box(x, 0.048 + floor - bury / 2, 0.161, wide, 0.096 + bury, 0.261, 'stone:#807a70')
    k.box(side * (step - 0.073), 1.097 + floor, 0.125, 0.055, 2.201, 0.065, frame)
    k.box(side * 0.029, 1.097 + floor, 0.124, 0.05, 2.201, 0.066, frame)
    k.box(side * step * 0.5, 0.154 + floor, 0.121, step - 0.1, 0.169, 0.051, frame)
    if (!automatic) {
      const u = side * 0.134
      k.rod(u, 0.754 + floor, 0.224, u, 1.532 + floor, 0.224, 0.019, aluminium)
      for (const y of [0.805, 1.481]) k.rod(u, y + floor, 0.097, u, y + floor, 0.224, 0.016, aluminium)
    }
  }
  k.box(0, 0.041 + floor - bury / 2, 0.19, 2 * step - 0.083, 0.081 + bury, 0.369, aluminium)
  k.box(0, 2.18 + floor, 0.132, 2 * step - 0.07, 0.107, 0.139, frame)
  if (automatic) k.box(0, 2.183 + floor, 0.202, 0.176, 0.065, 0.074, gasket)
}

// Keep clear views through the sliding doors and the panes nearest the
// columns. Shallow racks vary in height and leave the shop visible behind.
function groceries(k: Kit, step: number, bay: number) {
  const shelf = 'metal:#85867e'
  const packets = ['#8a5839', '#96975b', '#a14534', '#dfc78a', '#8f7143', '#455f62']
  const depth = 0.174
  const width = step - 0.17
  const levels = bay === 1 ? 2 : 3
  for (const s of [-1, 1]) k.box((s * width) / 2, 0.68, depth, 0.027, 0.843, 0.134, shelf)
  for (let j = 0; j < levels; j++) {
    const y = 0.306 + j * 0.32
    k.box(0, y, depth, width, 0.043, 0.153, shelf)
    k.box(0, y, 0.254, width, 0.04, 0.017, '#353936')
    const bottles = bay === 2 && j > 0
    const count = bottles ? 10 : 7 + j
    const pitch = (width - 0.048) / count
    for (let i = 0; i < count; i++) {
      const x = (i + 0.5 - count / 2) * pitch
      const batch = Math.floor(i / 3) + bay * 2 + j
      const tint = packets[batch % packets.length]
      const height = 0.152 + 0.024 * (batch % 4)
      if (bottles) {
        k.cyl(x, y + 0.117, depth, 0.039, 0.039, 0.194, tint, 8)
        k.cyl(x, y + 0.239, depth, 0.018, 0.018, 0.055, tint, 8)
        k.cyl(x, y + 0.114, depth, 0.04, 0.04, 0.081, '#cbb88b', 8)
      } else {
        k.box(x, y + 0.021 + height / 2, depth, pitch * 0.89, height, 0.112, tint)
        k.box(x, y + 0.024 + height * 0.62, 0.232, pitch * 0.61, 0.031, 0.009, '#dacfb6')
      }
      if (i % 3 === 1) k.box(x, y, 0.267, 0.103, 0.034, 0.01, '#ede0c5')
    }
  }
}

function express(k: Kit, w: number, floor: number) {
  glazing(k, w, 8, 'plateGlass:#afc1c2', '#304252', true, floor)
  // Red wordmark, slanted blue bars and the smaller Express lettering.
  k.box(0, 3.128, 0.277, w - 0.124, 0.593, 0.021, chalk)
  k.sign(-0.843, 3.19, 0.293, 1.933, 0.395, 'TESCO', 'transparent', '#cc292e', 0, {
    ...sans,
    font: 'Georgia,serif',
    height: 1.055,
    weight: 900,
    tracking: 0.084,
  })
  for (let i = -2; i <= 2; i++) k.box(-0.843 + i * 0.331, 2.971, 0.297, 0.272, 0.052, 0.024, blue, 0, 0, 0.044)
  k.sign(0.849, 3.114, 0.294, 1.405, 0.443, 'express', 'transparent', blue, 0, sans)
  const step = w / 8
  for (const i of [1, 2, 5, 6])
    k.at((i - 3.5) * step, floor, -0.476, 0, () => {
      groceries(k, step, i === 5 ? 2 : i - 1)
      k.box(0, 0.174, 0.174, step - 0.166, 0.222, 0.205, gasket)
    })
  k.at(0, floor + 0.064, 0.045, 0, () => {
    const stock = ['#987945', '#c64c33', '#c6ab69', '#538287', '#d9bd8b', '#749443', '#f7ead4']
    const room = w - 0.345
    lining(k, room, 2.729 - floor, 5.997, '#e5e0cf', 'honedStone:#aaa79d')
    const pitch = (room - 0.138) / 4
    for (const [i, category] of ['Bakery', 'Groceries', 'Snacks', 'Drinks'].entries()) {
      const x = (i - 1.5) * pitch
      k.at(x, 0, -5.721, 0, () => shelves(k, pitch - 0.077, aluminium, stock, 4))
      k.box(x, 2.267, -5.684, pitch - 0.077, 0.268, 0.239, blue)
      k.sign(x, 2.267, -5.551, 1.274, 0.244, category, 'transparent', chalk, 0, sans)
      k.box(x, 2.103, -5.477, pitch - 0.119, 0.036, 0.079, '!#fff4ce')
    }
    // One short drinks chiller on the return beyond the fruit crates.
    k.at(room / 2 - 0.328, 0, -4.062, -Math.PI / 2, () => {
      shelves(k, 2.391, gasket, ['#ab3b2f', '#d59b31', '#4a876b', '#96bace'], 4)
      k.box(0, 2.207, 0, 2.411, 0.221, 0.477, blue)
      k.box(0, 2.09, 0.214, 2.325, 0.034, 0.05, '!#fefad6')
      k.box(0, 1.101, 0.25, 2.377, 1.932, 0.023, 'plateGlass:#b6d1d4')
      for (const u of [-1.18, 0, 1.18]) k.box(u, 1.101, 0.266, 0.054, 1.983, 0.055, aluminium)
      for (const s of [-1, 1]) k.box(s * 0.094, 1.125, 0.291, 0.028, 0.691, 0.05, gasket)
    })
    // Fixed wall signs above head height of the low window merchandise.
    for (const s of [-1, 1]) {
      k.at(s * (room / 2 - 0.088), 0, -1.477, (-s * Math.PI) / 2, () => {
        k.box(0, 1.554, 0, 1.919, 1.055, 0.11, blue)
        k.box(0, 1.554, 0.061, 1.754, 0.883, 0.028, chalk)
        k.sign(
          0,
          1.636,
          0.081,
          1.516,
          0.317,
          s < 0 ? 'Self checkout' : 'Fresh produce',
          'transparent',
          blue,
          0,
          sans
        )
        k.box(0, 1.374, 0.083, 1.5, 0.048, 0.015, '#c22e39')
      })
    }
    k.at(-3.519, 0, -3.466, 0.236, () => counter(k, 3.12, '#374c60', '#b7b7ad'))
    // Two small self-service tills and stacked produce crates on the
    // right of the sliding pair. Keep the centre aisle open to the back.
    for (const x of [-4.39, -3.663]) {
      k.box(x, 1.074, -3.387, 0.106, 0.285, 0.104, gasket)
      k.box(x, 1.346, -3.338, 0.411, 0.409, 0.101, aluminium, -0.279)
      k.box(x, 1.346, -3.281, 0.36, 0.311, 0.014, '#578fa8', -0.279)
      k.box(x, 1.704, -3.425, 0.036, 0.454, 0.036, aluminium)
      k.box(x, 1.953, -3.425, 0.061, 0.13, 0.061, '!#8bd292')
    }
    for (const [i, colour] of ['#a74b32', '#b4b349', '#dc943e'].entries()) {
      const u = 2.144 + i * 1.067
      k.box(u, 0.36, -2.097, 1.056, 0.72, 1.364, '#4c4234')
      k.box(u, 0.869, -2.328, 1.056, 0.298, 0.623, '#4c4234')
      for (const [j, y] of [0.831, 1.125].entries()) {
        const z = -1.697 - j * 0.631
        k.box(u, y, z, 1.039, 0.264, 0.649, '#8e6745', -0.188)
        k.box(u, y - 0.086, z + 0.336, 0.261, 0.097, 0.018, '#f3ecbd')
        for (let n = -2; n <= 2; n++) k.ball(u + n * 0.191, y + 0.154, z, 0.102, 0.095, 0.152, colour)
      }
    }
  })
  for (let i = -8; i <= 8; i++) k.box((i * step) / 9, 1.085 + floor, 0.114, 0.062, 0.035, 0.016, chalk)
  k.sign(0.546, 1.431 + floor, 0.127, 0.521, 0.245, 'Hello', blue, chalk, 0, sans)
}

// The July 2024 café bends round Metro Bank. In the café frame the
// bank's nearest rear corner is at (-1.44, -1.60). The short splayed
// return leaves room for a window seat, then the counter along the left.
function laneCoffee(k: Kit, h: number) {
  const walnut = '#6e4935',
    oak = '#b68757',
    floor = 'honedStone:#94836d'
  const x = -1.674,
    left = -4.678,
    deep = -6.897
  const bay: [number, number][] = [
    [x, 0],
    [4.327, 0],
    [4.327, -0.079],
    [x, -1.426],
  ]
  k.convexGround(bay, 0, floor)
  k.convexGround([...bay].reverse(), h, walnut)
  const w = x - left
  k.box((x + left) / 2, -0.04, deep / 2, w, 0.08, -deep, floor)
  k.box((x + left) / 2, h + 0.02, deep / 2, w, 0.04, -deep, walnut)
  k.box((x + left) / 2, h / 2, deep, w, h, 0.085, green)
  k.box(left, h / 2, deep / 2, 0.081, h, -deep, walnut)
  k.box(x, h / 2, (deep - 1.426) / 2, 0.084, h, -deep - 1.426, walnut)
  k.at((x + 4.327) / 2, 0, -0.7525, -Math.atan2(1.347, 4.327 - x), () => {
    k.box(0, h / 2, 0, 6.191, h, 0.066, walnut)
    // Oak slats behind the shallower end window and a lit coffee display.
    for (let i = 0; i < 17; i++) k.box(0.57 + i * 0.141, h / 2, 0.051, 0.076, h, 0.041, oak)
    k.box(0.946, 1.418, 0.117, 0.87, 1.277, 0.053, gasket)
    k.box(0.946, 1.418, 0.155, 0.78, 1.192, 0.031, '#a4c4c6')
    k.cyl(0.946, 1.341, 0.182, 0.158, 0.116, 0.385, chalk, 8)
    k.cyl(0.946, 1.348, 0.185, 0.152, 0.136, 0.136, green, 8)
    k.cyl(0.946, 1.557, 0.18, 0.164, 0.164, 0.051, gasket, 8)
    for (const y of [0.554, 1.009, 1.464, 1.919]) {
      k.box(-0.081, y, 0.158, 0.954, 0.042, 0.226, oak)
      for (let i = 0; i < 4; i++) {
        const u = -0.421 + i * 0.225
        k.box(u, y + 0.158, 0.148, 0.164, 0.275, 0.162, i < 2 ? green : '#6e342d')
        k.box(u, y + 0.151, 0.235, 0.119, 0.109, 0.016, '#ebcea0')
      }
    }
  })
  // Raise the two copper shades over a long counter and stools on the window.
  k.box(-3.52, 0.855, -0.286, 1.998, 0.07, 0.461, oak)
  for (const u of [-4.078, -2.967]) {
    k.rod(u, h, -0.307, u, 2.034, -0.307, 0.01, gasket)
    k.cyl(u, 1.973, -0.307, 0.054, 0.149, 0.154, bronze, 10)
    k.ball(u, 1.887, -0.307, 0.082, 0.051, 0.082, '!#f2cb94')
    k.box(u, 0.425, -0.286, 0.07, 0.846, 0.338, walnut)
    k.cyl(u, 0.342, -0.854, 0.047, 0.095, 0.684, gasket, 8)
    k.cyl(u, 0.699, -0.854, 0.216, 0.216, 0.077, green, 10)
  }
  for (const z of [-2.185, -3.941, -5.774]) k.cyl(-3.116, h - 0.034, z, 0.105, 0.105, 0.06, '!#ffe1ab', 10)
  k.at(-3.516, 0, -3.059, Math.PI / 2, () => {
    k.box(0, 0.45, 0, 1.563, 0.9, 0.612, oak)
    k.at(0, 0.899, 0, 0, () => bakes(k))
  })
  k.at(-3.283, 0, -4.24, 0, () => {
    counter(k, 2.473, oak, '#eddac2')
    k.at(-0.583, 0.94, 0, 0, () => espresso(k, gasket))
  })
  for (const u of [-4.023, -3.192, -2.361]) {
    k.box(u, 1.836, -6.796, 0.792, 0.939, 0.09, gasket)
    for (let i = 0; i < 6; i++) k.box(u, 2.095 - i * 0.106, -6.746, i % 2 ? 0.508 : 0.623, 0.026, 0.011, chalk)
  }
}

function oriel(k: Kit, x: number, w: number, n: number) {
  k.box(x, 5.9, 0.339, w, 3.56, 0.712, pale)
  k.box(x, 5.89, 0.697, w - 0.19, 3.276, 0.045, 'glass:#647677')
  for (let i = 0; i <= n; i++) {
    const u = x + (w - 0.176) * (i / n - 0.5)
    k.box(u, 5.9, 0.739, 0.129, 3.32, 0.193, bronze)
    k.box(u, 5.9, 0.836, 0.049, 3.32, 0.039, bronze)
  }
  for (const y of [4.295, 7.568]) k.box(x, y, 0.773, w, 0.089, 0.16, bronze)
  k.box(x, 4.127, 0.367, w + 0.069, 0.113, 0.85, pale)
}

export function christsLane(k: Kit, w: number, h: number, level: (u: number, depth: number) => number) {
  const bury = k.scope === 'district' ? 0.08 : 0
  const foot = Math.min(0, level(-w / 2, 0.05), level(w / 2, 0.05)) - bury
  const main = w > 16
  const base = main ? 2.694 : foot
  k.box(0, (h + base) / 2, 0.019, w + 0.015, h - base, 0.054, 'portland:#f9e6cd')
  if (main) {
    const joint = w * 0.045
    const frontage = joint + w / 2
    const cafe = w - frontage
    const left = joint - frontage / 2,
      right = joint + cafe / 2
    k.at(left, 0, 0, 0, () => express(k, frontage, level(left, 0.375)))
    k.at(right, 0, 0, 0, () => {
      const floor = level(right, 0.375)
      glazing(k, cafe, 6, 'plateGlass:#afc2b9', green, false, floor)
      k.at(0, floor + 0.064, 0.045, 0, () => laneCoffee(k, 2.716 - floor))
      k.sign(0, 3.132, 0.278, 3.698, 0.456, 'STARBUCKS', 'transparent', chalk, 0, {
        ...sans,
        tracking: 0.112,
        weight: 900,
        raised: true,
      })
    })
    for (let i = 1; i <= 4; i++) k.box(w * (i / 5 - 0.5), 5.95, 0.052, 0.36, 3.22, 0.023, 'glass:#70685c')
    for (const x of [-w / 2 + 0.36, joint, w / 2 - 0.45]) {
      const base = level(x, 0.207) - bury
      k.box(x, 1.972 + base / 2, 0.207, 0.531, 3.93 - base, 0.436, pale)
    }
    oriel(k, w / 2 - 2.25, 4.26, 2)
  } else {
    glazing(k, w - 0.12, 6, 'cafeWindow:#8799a7', '#233554')
    k.sign(0, 3.133, 0.282, 3.392, 0.485, 'METRO BANK', 'transparent', chalk, 0, sans)
    for (const y of [0.946, 1.047]) k.box(0, y, 0.104, w - 0.324, 0.055, 0.013, '#c9d1db')
    oriel(k, -0.83, w * 0.791, 4)
  }
  // The overhead stone beam rests on the two full-height cylindrical piers.
  k.box(0, 3.832, 0.457, w, 0.671, 0.969, pale)
  k.box(0, 3.54, 0.872, w, 0.096, 0.244, bronze)
  k.box(0, h - 0.092, 0.091, w, 0.17, 0.19, pale)
  for (const x of main ? [-w * 0.406, w * 0.397] : [-w * 0.421, w * 0.44]) {
    const base = level(x, 0.713)
    k.cyl(x, 1.779 + base / 2, 0.713, 0.279, 0.279, 3.538 - base, pale, 20)
    k.cyl(x, 0.115 + base - bury / 2, 0.713, 0.286, 0.286, 0.23 + bury, 'stone:#a69a8e', 20)
    k.cyl(x, 3.457, 0.713, 0.291, 0.291, 0.072, bronze, 20)
  }
}

// The Cambridge Building Society, between KFC and the carriage entrance.
// All local dimensions use [0, span] to keep the shared passage unobstructed.
export function bankDisplay(k: Kit, span: number) {
  k.at(span / 2, 0, 0, 0, () => glazing(k, span - 0.143, 6, 'plateGlass:#919fa8', '#dddcd5'))
  const navy = '#23304d'
  k.box(span / 2, 3.122, 0.274, span - 0.126, 0.565, 0.024, chalk)
  k.sign(2.362, 3.155, 0.296, 3.427, 0.391, 'THE CAMBRIDGE', 'transparent', navy, 0, {
    ...sans,
    weight: 600,
    tracking: 0.058,
  })
  for (const s of [0.395, span - 0.428]) {
    for (const [i, c] of ['#c59232', '#ae4274', '#314373'].entries())
      k.box(s - 0.117 + 0.11 * i, 3.15, 0.298, 0.097, 0.194 + i * 0.048, 0.03, c)
  }
  for (const s of [-1, 1])
    k.box(2.362 + 0.263 * s, 2.99, 0.301, 0.513, 0.025, 0.021, s < 0 ? '#c78328' : '#365287')
  for (const s of [-1, 1]) {
    const x = span * (0.5 + s / 3)
    k.box(x, 0.51, 0.107, span / 3 - 0.138, 0.497, 0.024, '#a7b3b7')
    k.box(x, 0.785, 0.106, span / 3 - 0.138, 0.026, 0.022, '#d9dfdf')
    const poster = x - (s * span) / 12
    for (const dx of [-0.245, 0.245]) k.box(poster + dx, 2.312, 0.119, 0.008, 0.737, 0.012, aluminium)
    k.box(poster, 1.572, 0.136, 0.639, 0.887, 0.073, navy)
    k.box(poster, 1.572, 0.182, 0.605, 0.849, 0.026, chalk)
    k.box(poster, 1.687, 0.205, 0.57, 0.576, 0.018, s < 0 ? '#687f9e' : '#bb9552')
    for (let j = 0; j < 3; j++) k.box(poster, 1.219 + 0.053 * j, 0.206, 0.433, 0.018, 0.014, navy)
  }
  for (const y of [0.938, 1.052]) k.box(span / 2, y, 0.108, span - 0.241, 0.037, 0.017, '#d6d9d7')
}
