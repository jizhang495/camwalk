import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { chair, table } from './girtonReading'
import { bottles } from './millTownRooms'
import { both, flat, quad, white } from './unionWork'

// Only the rooms visible from Round Church Street. Richard Fraser's photographs
// for bb+c show the canted bay, triple windows, bar and landing. Widths and
// furniture positions are estimated from those alignments.
// https://www.bbcarchitects.co.uk/project/cambridge-union-society/
const cream = '#f5ecda',
  ash = '#be8656',
  walnut = '#703c2a',
  steel = 'metal:#424046',
  brass = 'metal:#c6a260',
  green = '#8bada1',
  glass = 'plateGlass:#9cbdc2'

function plant(k: Kit, x: number, z: number) {
  k.cyl(x, 0.23, z, 0.249, 0.168, 0.46, '#98826b', 9)
  leafyShrub(k, [x, 0.406, z], 0.795, 1.295, foliage('#66843f'), { seed: 97, sides: 5, cards: 14 })
}

/** The fluted yellow counter has a metal top, a brass foot rail, hand
 * pulls near the entrance and the longer bank of taps toward the bay. */
function counter(k: Kit) {
  const yellow = '#edbf19'
  k.box(9.43, 0.501, -5.321, 6.822, 1.002, 0.722, yellow)
  k.box(9.43, 0.054, -5.319, 6.836, 0.108, 0.749, ash)
  k.box(9.43, 1.054, -5.314, 6.908, 0.103, 0.821, 'metal:#bab5a8')
  k.box(12.492, 0.495, -6.22, 0.69, 0.993, 1.101, yellow)
  k.box(12.492, 1.054, -6.211, 0.783, 0.103, 1.065, 'metal:#bab5a8')
  for (let i = 0; i < 98; i++) {
    const x = 6.057 + i * 0.0696
    flat(k, x - 0.005, x + 0.005, 0.11, 1, -4.958, '#c59714')
  }
  k.rod(6.249, 0.236, -4.785, 12.585, 0.236, -4.785, 0.019, brass, 6)
  for (let i = 0; i < 5; i++) {
    const x = 6.302 + 1.552 * i
    k.rod(x, 0.236, -4.785, x, 0.092, -4.952, 0.015, brass, 5)
  }
  for (const x of [7.3, 7.581, 7.862]) {
    k.box(x, 1.145, -5.296, 0.233, 0.08, 0.21, walnut)
    k.cyl(x, 1.359, -5.293, 0.033, 0.047, 0.355, ash, 7)
  }
  k.cyl(11.192, 1.328, -5.281, 0.055, 0.055, 0.458, brass, 8)
  k.rod(10.718, 1.557, -5.281, 11.666, 1.557, -5.281, 0.068, brass, 9)
  for (let i = 0; i < 5; i++) {
    const x = 10.83 + i * 0.185
    k.cyl(x, 1.675, -5.269, 0.075, 0.075, 0.048, brass, 9, Math.PI / 2)
    k.cyl(x, 1.675, -5.24, 0.062, 0.062, 0.011, [steel, green, ash, walnut, cream][i], 9, Math.PI / 2)
    k.rod(x, 1.557, -5.28, x, 1.436, -5.377, 0.014, steel, 5)
  }
  k.box(8.473, 1.44, -7.224, 5.12, 2.88, 0.073, walnut)
  k.box(8.473, 0.51, -7.046, 5.104, 1.02, 0.36, ash)
  for (const y of [1.032, 1.687, 2.292]) {
    k.box(8.473, y, -7.043, 5.108, 0.053, 0.397, ash)
    for (const x of [6.885, 8.473, 10.061]) bottles(k, x, y + 0.03, -6.985, 9)
  }
  for (const x of [5.956, 7.681, 9.264, 10.99]) k.box(x, 1.911, -7.064, 0.062, 1.912, 0.361, walnut)
  for (const x of [7.2, 9.635, 12.05]) {
    k.cyl(x, 3.354, -5.35, 0.009, 0.009, 1.58, brass, 5)
    k.cyl(x, 2.653, -5.35, 0.068, 0.108, 0.145, steel, 9)
    k.cyl(x, 2.438, -5.35, 0.104, 0.342, 0.302, steel, 12)
    k.cyl(x, 2.281, -5.35, 0.312, 0.306, 0.019, 'light:#ffebc6', 12)
  }
  plant(k, 11.654, -6.768)
}

/** Sashes are out at Z=0. The long banquette faces the street. */
function dining(k: Kit) {
  const leather = '#9f5e42',
    blue = '#1c5672'
  for (const [x, w] of [
    [2.43, 1.72],
    [5.48, 1.57],
    [9.323, 2.54],
    [13.24, 1.358],
    [16.173, 1.35],
    [19.342, 1.25],
  ]) {
    k.at(x, 0, -1.467, 0, () => table(k, w, 0.91, ash, steel))
    const n = w > 2 ? 3 : 2
    for (const s of both)
      for (let i = 0; i < n; i++) {
        const u = x + w * ((i + 0.5) / n - 0.5)
        k.at(u, 0, -1.467 + s * 0.723, s > 0 ? Math.PI : 0, () =>
          chair(k, x > 10 ? ash : s > 0 ? blue : '#827269', walnut)
        )
        k.box(u, 0.747, -1.467 + s * 0.281, 0.26, 0.012, 0.201, cream)
      }
  }
  // Central banquette, slim pedestal tables and separate chairs on the aisle.
  k.box(16.851, 0.214, -4.532, 4.895, 0.428, 0.578, ash)
  k.box(16.851, 0.471, -4.532, 4.905, 0.125, 0.59, leather)
  k.box(16.851, 0.779, -4.829, 4.894, 0.741, 0.138, leather, -0.075)
  for (const s of both) k.box(16.851 + 2.428 * s, 0.511, -4.514, 0.078, 0.378, 0.668, ash)
  for (let i = 0; i < 27; i++) k.box(14.54 + i * 0.178, 0.831, -4.761, 0.169, 0.572, 0.043, '#a96b4b', -0.075)
  for (const x of [15.147, 16.85, 18.554]) {
    k.cyl(x, 0.022, -3.773, 0.239, 0.26, 0.044, steel, 10)
    k.cyl(x, 0.361, -3.773, 0.039, 0.05, 0.672, steel, 7)
    k.box(x, 0.728, -3.773, 0.92, 0.052, 0.697, '#ddd2ba')
    k.at(x, 0, -3.122, Math.PI, () => chair(k, '#45444b', ash))
  }
  // Rust chairs at the bay. Pale globe lights change height over the tables.
  k.at(22.53, 0, -3.801, 0, () => table(k, 0.986, 2.338, ash, steel))
  for (const s of both)
    for (const t of [-1, 0, 1]) {
      k.at(22.53 + s * 0.789, 0, -3.8 + t * 0.718, (-s * Math.PI) / 2, () => chair(k, leather, walnut))
    }
  for (const [x, z] of [
    [22.738, -0.786],
    [23.255, -6.751],
    [16.181, -6.702],
  ])
    plant(k, x, z)
  for (const [x, z, y, r] of [
    [8.531, -2.976, 2.832, 0.223],
    [12.738, -2.828, 2.682, 0.288],
    [16.366, -3.65, 2.584, 0.29],
    [18.937, -3.65, 2.653, 0.246],
    [21.922, -4.734, 2.715, 0.164],
    [22.564, -3.793, 2.663, 0.153],
    [21.926, -2.842, 2.521, 0.163],
  ]) {
    k.cyl(x, (y + 4.125) / 2, z, 0.008, 0.008, 4.125 - y, brass, 5)
    k.ball(x, y, z, r, r, r, 'light:#fff6e1')
  }
}

export function orator(k: Kit, bays: number[]) {
  // Relative to garden datum. Raised above the road, below the tall sashes.
  k.at(0, 0.194, 0, 0, () => {
    k.box(12.001, -0.07, -3.81, 23.734, 0.14, 7.32, ash)
    k.box(12.001, 4.201, -3.81, 23.734, 0.148, 7.32, cream)
    // Broad timber boards with a little variation across the light.
    for (let i = 0; i < 47; i++) {
      const z = -0.18 - i * 0.154
      const tint = ['#986342', '#ad754b', '#9d6340', '#b47c54', '#a77352'][(i * 2 + Math.floor(i / 4)) % 5]
      quad(
        k,
        [0.18, 0.006, z],
        [23.863, 0.006, z],
        [23.863, 0.006, z - 0.153],
        [0.18, 0.006, z - 0.153],
        'weatheredOak:' + tint,
        [
          [0, 0],
          [0, 23.683],
          [0.153, 23.683],
          [0.153, 0],
        ]
      )
    }
    k.box(0.245, 2.08, -3.796, 0.126, 4.16, 7.267, cream)
    k.box(12.033, 2.08, -7.352, 23.781, 4.16, 0.19, cream)
    k.box(12.033, 3.813, -7.225, 23.781, 0.146, 0.078, white)
    k.box(12.033, 0.298, -0.169, 23.781, 0.598, 0.127, green)
    k.box(12.033, 4.017, -0.169, 23.781, 0.231, 0.127, cream)
    let l = 0.275
    for (const [i, x] of bays.entries()) {
      const r = x - 1.243
      k.box((r + l) / 2, 2.08, -0.194, r - l, 4.16, 0.13, cream)
      k.box((r + l) / 2, 1.538, -0.301, r - l, 3.076, 0.098, green)
      for (let u = l + 0.08; u < r; u += 0.207) k.box(u, 1.526, -0.366, 0.047, 3.052, 0.033, '#799c92')
      if (i) {
        k.box((r + l) / 2, 1.89, -0.404, 0.526, 0.66, 0.062, walnut)
        k.box((r + l) / 2, 1.89, -0.442, 0.444, 0.58, 0.021, i % 2 ? '#9ca391' : '#b2a283')
      }
      l = x + 1.243
      k.box(x, 3.855 - (i % 3) * 0.121, -0.301, 2.484, 0.224 + (i % 3) * 0.242, 0.027, '#c4b9a7')
    }
    k.box(23.502, 2.08, -0.161, 1.115, 4.16, 0.11, green)
    for (const z of [-0.801, -6.759]) k.box(23.842, 2.031, z, 0.129, 4.05, 1.228, green)
    for (const s of both) {
      for (let j = 0; j < 5; j++)
        k.box(
          23.669,
          2.018,
          -3.821 + s * (2.125 + j * 0.084),
          0.102 + (j % 2) * 0.064,
          4.036,
          0.091,
          j % 2 ? '#75737a' : '#9a979d'
        )
    }
    counter(k)
    dining(k)
  })
}

/** Sightline through the closed entrance to the stair and upper landing.
 * The entrance, masonry fins and risers are on the line of the glazed link. */
export function oratorStair(k: Kit, sill: number) {
  k.at(0, sill, 0, 0, () => {
    const red = '#974640',
      rise = 0.177
    k.box(2.531, -0.062, -3.975, 4.79, 0.124, 7.62, '#d6c9b6')
    k.box(2.481, 5.962, -7.738, 4.73, 12.041, 0.148, cream)
    k.box(0.153, 5.969, -5.073, 0.091, 12.054, 5.264, cream)
    // Close the return between the lift and the stone entrance pier.
    k.box(4.859, 5.969, -3.989, 0.091, 12.054, 7.432, cream)
    k.box(4.447, 1.605, -0.39, 0.937, 3.21, 0.089, cream)
    k.box(4.801, 0.082, -1.447, 0.061, 0.164, 2.073, walnut)
    // Tint the brick wall and pick out the rising LED strip behind the handrail.
    k.box(0.253, 0.946, -4.348, 0.135, 1.89, 3.94, 'brick:#bc8564')
    for (let i = 0; i < 9; i++) {
      const z = -1.391 - i * 0.291,
        y = (i + 1) * rise
      k.box(1.334, y / 2, z, 1.929, y, 0.295, walnut)
      k.box(1.334, y - 0.021, z + 0.007, 1.967, 0.043, 0.305, red)
    }
    k.box(1.327, 1.514, -5.243, 1.973, 0.158, 2.762, red)
    for (const x of [0.425, 2.257]) {
      for (const i of [0, 4, 8])
        k.rod(
          x,
          (i + 1) * rise,
          -1.391 - i * 0.291,
          x,
          (i + 1) * rise + 0.911,
          -1.391 - i * 0.291,
          0.017,
          brass,
          6
        )
      k.rod(x, 1.087, -1.391, x, 2.504, -3.719, 0.041, ash, 7)
    }
    k.rod(0.309, 2.243, -1.42, 0.309, 3.881, -4.1, 0.023, 'light:#ffe3b1', 6)
    // Lift stack immediately beside the stair on both levels.
    k.box(3.581, 5.744, -3.816, 2.495, 11.59, 2.636, cream)
    for (const y of [0, 5.668]) {
      k.box(3.68, y + 1.137, -2.451, 1.266, 2.273, 0.122, 'metal:#6b6a63')
      for (const s of both) k.box(3.68 + s * 0.281, y + 1.048, -2.366, 0.552, 2.1, 0.055, 'metal:#b4aba1')
      k.box(2.731, y + 1.069, -2.468, 0.101, 0.271, 0.089, steel)
      k.box(3.68, y + 2.18, -2.382, 0.22, 0.107, 0.03, steel)
      k.box(3.68, y + 2.429, -2.451, 1.313, 0.045, 0.159, 'light:#ffffdc')
    }
    // Intermediate flights are glimpsed through the upper glazing.
    k.box(1.328, 3.639, -6.404, 1.967, 0.158, 1.21, cream)
    for (let i = 0; i < 11; i++) {
      const x = 1.334,
        y = (22 + i) * rise,
        z = -5.655 + i * 0.291
      k.box(x, y - 0.103, z, 1.935, 0.203, 0.298, cream)
      k.box(x, y - 0.018, z + 0.014, 1.948, 0.034, 0.314, red)
    }
    k.box(2.532, 5.558, -1.12, 4.513, 0.179, 3.211, cream)
    k.box(2.532, 5.662, -1.12, 4.516, 0.035, 3.207, red)
    k.rod(2.286, 4.803, -5.655, 2.286, 6.573, -2.745, 0.035, ash, 7)
    // Glass guard, polished oak handrail and shallow display case.
    quad(k, [2.287, 5.673, -2.74], [2.287, 3.9, -5.65], [2.287, 4.803, -5.65], [2.287, 6.577, -2.74], glass)
    for (const d of [2.765, 4.192, 5.622])
      k.box(2.286, 6.134 - (d - 2.765) * 0.608, -d, 0.022, 0.931, 0.027, steel)
    for (const x of [1.45, 2.71])
      for (const z of [-0.281, 0.151]) k.box(x, 6.086, z, 0.049, 0.81, 0.049, walnut)
    k.box(2.08, 6.486, -0.068, 1.441, 0.083, 0.648, ash)
    k.box(2.08, 6.601, -0.072, 1.404, 0.034, 0.591, 'glass:#8c9a9d', -0.19)
    for (const x of [1.39, 2.77]) k.box(x, 6.604, -0.073, 0.027, 0.044, 0.594, ash, -0.19)
    for (let i = 0; i < 6; i++) k.box(0.48 + i * 0.775, 11.966, -1.222, 0.088, 0.229, 3.341, white)
    k.box(2.45, 12.147, -2.951, 4.416, 0.16, 6.893, white)
  })
}
