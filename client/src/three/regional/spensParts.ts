import type { Kit } from '../kit'
import type { Coat } from './homeFinish'
import { glass, hole, pierced } from './wychfieldParts'

// Spens Avenue. The two projecting levels have different divisions.
// https://www.nparchitects.co.uk/portfolios/design-four-detached-family-houses/
// https://news.velfac.co.uk/commercial/commercial/spens-avenue-cambridge
const dark = '#31373a',
  rail = 'metal:#93948c',
  paint = '#dad6ca'
const pane = 'glass:#455258',
  clear = 'plateGlass:#8d9b9e'

/** A clear barrier outside the first-floor slider and above the setback. */
function glassRail(k: Kit, x: number, y: number, z: number, w: number) {
  k.box(x, y + 0.52, z, w, 1.042, 0.023, 'plateGlass:#8eaaa7')
  k.box(x, y + 1.04, z, w + 0.094, 0.049, 0.05, rail)
  for (const end of [x - w * 0.5, x + w * 0.5]) {
    k.box(end, y + 0.491, z, 0.035, 0.99, 0.036, rail)
    for (const h of [0.105, 0.962]) k.box(end, y + h, z * 0.46, 0.052, 0.066, z + 0.051, rail)
  }
}

// The western end has a first-floor sitting room opening onto the
// playing-field view. Model only the furnishings visible from the garden.
function sitting(k: Kit) {
  k.box(7.262, 2.794, -8.43, 4.794, 0.178, 5.964, '#ad957c')
  k.box(7.262, 5.371, -8.43, 4.794, 0.125, 5.964, paint)
  k.box(7.269, 4.076, -5.447, 4.808, 2.449, 0.145, '#c7c3b5')
  for (const x of [4.956, 9.593]) k.box(x, 4.074, -8.432, 0.088, 2.456, 5.958, paint)
  // Dark screen and stove opposite the pale sofa and framed mirror.
  k.box(9.456, 3.66, -8.043, 0.143, 0.418, 2.241, '#2e2e2d')
  k.box(9.379, 3.541, -8.043, 0.033, 0.069, 2.154, '#9d6441')
  k.box(9.456, 4.539, -8.045, 0.137, 0.896, 1.574, '#303034')
  k.box(5.053, 4.472, -8.512, 0.068, 1.149, 2.723, dark)
  k.box(5.099, 4.472, -8.512, 0.029, 1.067, 2.631, pane)
  k.box(5.681, 3.115, -8.384, 1.07, 0.469, 2.708, '#dfd9cb')
  k.box(5.284, 3.553, -8.382, 0.229, 0.445, 2.622, '#e4dfd4')
  k.box(7.018, 3.115, -10.667, 2.044, 0.469, 0.935, '#dfd9cb')
  k.box(7.017, 3.553, -10.987, 1.996, 0.445, 0.196, '#e4dfd4')
  k.box(7.262, 2.9, -8.493, 2.778, 0.041, 2.948, '#dfd9cb')
  k.box(7.26, 3.283, -8.493, 0.787, 0.076, 1.783, '#373432')
  for (const x of [6.903, 7.618]) for (const z of [-9.32, -7.668]) k.box(x, 3.078, z, 0.036, 0.354, 0.036, dark)
  k.cyl(5.597, 3.654, -10.66, 0.021, 0.026, 1.555, '#494744', 6)
  k.cyl(5.597, 4.552, -10.66, 0.298, 0.321, 0.283, '#4a4943', 10)
}

// The dining table stands by the larger doors in the four-bedroom house.
// The terrace in that plot has a darker set with chairs on both sides.
export function diningSet(k: Kit, outside: boolean) {
  const finish = outside ? '#4a4a48' : '#bc8f62'
  const seat = outside ? '#555451' : '#ded6c1'
  k.box(0, 0.759, 0, 1.956, 0.079, 0.888, finish)
  for (const x of [-0.862, 0.862])
    for (const z of [-0.36, 0.36]) k.box(x, 0.349, z, 0.084, 0.741, 0.084, finish)
  for (const sign of outside ? [1, -1] : [-1])
    for (const x of [-0.632, 0, 0.632]) {
      k.box(x, 0.461, sign * 0.681, 0.498, 0.069, 0.467, seat)
      k.box(x, 0.686, sign * 0.874, 0.485, 0.474, 0.072, seat)
      for (const off of [-0.196, 0.196]) k.box(x + off, 0.192, sign * 0.692, 0.044, 0.476, 0.412, finish)
    }
}

// The published plans put the kitchens behind the lower doors. The
// table in one house and the stools in the other are visible through
// the glass. Some portable furniture in the brochures may be staging.
// https://alto-live.s3.amazonaws.com/y8NNX3Sxxyr-jDfHgAdfX2ng9KQ/IPFz5lqyQdSHuClSFK3aOEcTHio/Brochure/%5B0%5D/fAJAe1vVr0WzV1xwAXlREg.pdf#page=8
function kitchen(k: Kit, dining: boolean) {
  for (const [x, z, w, d] of [
    [4.88, -6.618, 9.379, 6.352],
    [7.254, -10.604, 4.629, 1.614],
  ]) {
    k.box(x, 0.021, z, w, 0.161, d, 'flags:#aaa49a')
    k.box(x, 2.592, z, w, 0.137, d, paint)
  }
  k.box(4.886, 1.314, -3.409, 9.344, 2.519, 0.12, paint)
  for (const [x, z, d] of [
    [0.244, -6.624, 6.358],
    [9.58, -7.435, 8.001],
    [4.922, -10.603, 1.591],
  ])
    k.box(x, 1.306, z, 0.134, 2.46, d, paint)
  k.box(5.295, 1.236, -3.501, 1.796, 2.313, 0.068, dark)
  for (const x of [4.886, 5.705]) k.box(x, 1.262, -3.546, 0.766, 2.147, 0.034, pane)
  for (let i = 0; i < 6; i++) {
    const z = -8.572 + i * 0.685
    k.box(0.623, 1.204, z, 0.639, 2.221, 0.676, '#cbc3b4')
    if (i === 1 || i === 2) {
      k.box(0.966, 1.249, z, 0.054, 0.482, 0.577, '#272b30')
      k.box(0.998, 1.419, z, 0.038, 0.045, 0.489, rail)
    }
  }
  if (dining) {
    k.box(2.145, 0.515, -8.11, 2.244, 0.816, 0.931, '#b5afa1')
    k.box(2.145, 0.971, -8.146, 2.322, 0.094, 1.091, '#eae5d9')
    k.box(5.918, 0.358, -7.536, 1.011, 0.513, 2.694, '#9a6246')
    k.box(5.515, 0.824, -7.536, 0.232, 0.453, 2.692, '#8a583f')
    k.box(9.468, 0.636, -7.237, 0.13, 0.384, 2.138, '#332f2b')
    k.box(9.468, 1.689, -7.237, 0.122, 0.831, 1.451, '#232527')
    k.at(7.261, 0.1, -9.976, 0, () => diningSet(k, false))
    return
  }
  k.box(2.687, 0.542, -7.28, 1.1, 0.874, 2.996, '#beb9a9')
  k.box(2.813, 1.013, -7.279, 1.459, 0.089, 3.084, '#ece6d8')
  for (const z of [-8.017, -7.274, -6.53]) {
    k.cyl(3.723, 0.459, z, 0.027, 0.053, 0.741, rail, 6)
    k.box(3.719, 0.86, z, 0.45, 0.092, 0.482, '#b46845')
    k.box(3.925, 1.048, z, 0.073, 0.385, 0.489, '#c77649')
  }
  k.box(6.767, 0.482, -8.681, 2.48, 0.542, 0.96, '#d5d1c7')
  k.box(6.767, 0.793, -8.299, 2.45, 0.491, 0.248, '#e3ded2')
  k.box(7.117, 0.823, -5.655, 2.14, 0.095, 0.946, '#bfa17b')
  for (const x of [6.277, 7.941])
    for (const z of [-5.995, -5.31]) k.box(x, 0.448, z, 0.065, 0.69, 0.072, '#a48764')
  for (const x of [6.457, 7.114, 7.766]) {
    k.box(x, 0.54, -6.39, 0.484, 0.083, 0.426, '#d8d5ca')
    k.box(x, 0.743, -6.559, 0.473, 0.484, 0.076, '#e8e4d7')
    for (const off of [-0.169, 0.169]) k.box(x + off, 0.296, -6.391, 0.054, 0.41, 0.293, '#a18466')
  }
}

export function rear(k: Kit, brick: Coat, room: 'sitting' | 'kitchen' | 'dining' | undefined) {
  const lower = room === 'kitchen' || room === 'dining'
  k.at(0, 0, -11.5, Math.PI, () => {
    const doors = hole(-7.271, 3.93, 0.109, 2.173)
    const upstairs = hole(-7.271, 3.93, 2.938, 2.244)
    pierced(k, [-9.8, -4.75], [-0.9, 5.65], [doors, upstairs], brick.tint, 0.105, brick.gain)
    glass(k, doors, -0.098, { frame: dark, lights: 3, bar: 0.103, tint: lower ? clear : pane })
    glass(k, upstairs, -0.098, { frame: dark, lights: 4, bar: 0.089, tint: room === 'sitting' ? clear : pane })
    glassRail(k, -7.27, 2.87, 0.137, 4.21)
    glassRail(k, -7.27, 5.674, 0.071, 4.685)
    for (const x of [-9.644, -4.909]) {
      k.box(x, 6.103, -0.776, 0.305, 0.897, 1.542, brick.tint)
      k.box(x, 6.566, -0.776, 0.342, 0.055, 1.596, 'metal:#777573')
      k.box(x, 2.054, 0.044, 0.104, 0.269, 0.091, dark)
      k.box(x, 2.043, 0.093, 0.075, 0.187, 0.012, '#d9d9cd')
    }
    glass(k, hole(-7.27, 3.257, 5.756, 2.018), -1.483, { frame: dark, lights: 3, bar: 0.076, tint: pane })
  })
  k.at(0, 0, -9.9, Math.PI, () => {
    const doors = hole(-2.46, 2.457, 0.1, 2.093),
      window = hole(-2.37, 1.829, 3.599, 1.126)
    pierced(k, [-4.75, 0], [-0.9, 5.15], [doors, window], brick.tint, 0.105, brick.gain)
    glass(k, doors, -0.098, { frame: dark, lights: 3, bar: 0.083, tint: lower ? clear : pane })
    glass(k, window, -0.098, { frame: dark, lights: 2, bar: 0.07, tint: pane })
    for (const x of [-4.632, -0.746]) {
      k.box(x, 2.029, 0.042, 0.087, 0.264, 0.085, dark)
      k.box(x, 2.019, 0.087, 0.058, 0.209, 0.022, '#dad8c9')
    }
    k.cyl(-0.149, 2.435, 0.049, 0.053, 0.053, 5.248, 'matte:#4a3e38', 6)
  })
  if (lower) kitchen(k, room === 'dining')
  if (room === 'sitting') sitting(k)
}
