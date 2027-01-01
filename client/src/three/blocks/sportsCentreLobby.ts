import type { Kit } from '../kit'
import { bead, bistro, cup } from '../regional/shopProps'
import { graphite, silver } from '../regional/babbageParts'
import { panel } from '../regional/westCambridgeLabs'

// North entrance on Philippa Fawcett Drive. Seven shortened timber
// fins over two pairs, silver stiles and a single tall glazed screen.
// https://commons.wikimedia.org/wiki/File:Sports_Centre_Exterior_2.jpg
// https://www.accessable.co.uk/university-of-cambridge/west-cambridge-site/access-guides/university-of-cambridge-sports-centre
const ash = '#cea376',
  silverFrame = 'metal:#b6bfc2',
  plate = 'plateGlass:#b3ccc8',
  black = 'enamel:#303338',
  cream = 'matte:#efe7d5',
  lamp = 'light:#fff3ce',
  blue = '#214869'
const moduleWidth = 0.873,
  door = moduleWidth * 2

function pairing(k: Kit, auto: boolean) {
  const x = auto ? door : -door,
    w = auto ? 0.74 : 0.792
  k.at(x, 0, 0.041, 0, () => {
    // 1.48 m clear between the jambs of the sliding pair.
    for (const s of [-1, 1]) {
      k.box(s * (w + 0.038), 1.081, 0.013, 0.076, 2.16, 0.126, silverFrame)
      k.box(s * 0.028, 1.068, 0.009, 0.049, 2.124, 0.068, silver)
      for (const y of [0.064, 2.085]) k.box((s * w) / 2, y, 0.014, w, 0.105, 0.073, silverFrame)
      if (!auto) {
        const u = s * 0.097
        k.rod(u, 0.719, 0.13, u, 1.278, 0.13, 0.017, graphite, 8)
        for (const y of [0.719, 1.278]) k.rod(u, y, 0.042, u, y, 0.13, 0.017, graphite, 8)
      }
      for (const y of [0.886, 1.443])
        for (let j = 0; j < 4; j++) k.box((s * (j + 0.5) * w) / 4, y, 0.011, 0.084, 0.025, 0.012, '#d9dfdd')
    }
    k.box(0, 2.166, 0.023, 2 * moduleWidth, auto ? 0.148 : 0.074, 0.134, silver)
    k.box(0, 0.008, 0.041, 2 * moduleWidth, 0.015, 0.256, 'metal:#969488')
    if (auto) {
      k.box(0, 2.175, 0.097, 0.241, 0.072, 0.061, graphite)
      k.box(0, 1.232, 0.047, 0.409, 0.184, 0.016, blue)
      k.sign(0, 1.231, 0.057, 0.362, 0.124, 'Welcome', 'transparent', '#faf9ea', 0, { border: false })
    } else
      k.sign(0, 2.429, 0.016, 1.61, 0.198, 'University of Cambridge', 'transparent', '#f8f8ea', 0, {
        border: false,
      })
  })
}

// The hearing loop counter is at the left of the entrance. Leave
// the sports facilities behind the two security lanes out of view.
function reception(k: Kit) {
  k.at(-2.472, 0, -4.629, 0.093, () => {
    k.box(0, 0.354, 0, 3.645, 0.708, 0.748, ash)
    k.box(0, 0.731, 0.029, 3.771, 0.058, 0.947, cream)
    k.box(0, 0.368, 0.383, 3.513, 0.403, 0.029, blue)
    k.sign(0, 0.39, 0.401, 1.633, 0.215, 'Reception', 'transparent', '#e7ecea', 0, { border: false })
    k.box(1.31, 0.485, 0.406, 0.202, 0.201, 0.027, '#3074a6')
    k.cyl(1.31, 0.486, 0.425, 0.056, 0.056, 0.021, cream, 10, Math.PI / 2)
    for (const x of [-0.864, 0.211]) {
      k.box(x, 0.891, -0.141, 0.122, 0.254, 0.086, black)
      k.box(x, 1.112, -0.092, 0.59, 0.359, 0.06, black, -0.123)
    }
    // Screen height 1.14–1.44 metres.
    k.box(1.538, 1.023, 0.139, 0.053, 0.541, 0.063, silver)
    k.box(1.538, 1.29, 0.166, 0.45, 0.35, 0.072, black, -0.164)
    k.box(1.538, 1.294, 0.209, 0.391, 0.305, 0.021, '#7194a5', -0.164)
  })
  // 1.20 m and 57 cm between successive pedestals.
  for (const x of [-0.644, 0.694, 1.402]) {
    k.box(x, 0.469, -6.169, 0.138, 0.938, 0.793, silver)
    k.box(x, 0.949, -6.169, 0.137, 0.032, 0.794, black)
    k.box(x, 0.98, -5.861, 0.082, 0.021, 0.086, '#499e75')
  }
  for (const [x, w] of [
    [0.025, 1.163],
    [1.048, 0.533],
  ]) {
    k.box(x, 0.511, -6.181, w, 0.699, 0.021, 'glass:#66898a')
    k.box(x, 0.842, -6.181, w, 0.044, 0.024, silver)
  }
}

// March 2024 refit. See the undated counter view by Giulio Orlandi,
// https://grub.cam/west-cambridge/blue-and-brew and Layrd Design's
// https://www.layrddesign.co.uk/projects/cambridge-university-sports-cafe
const moss = '#55705b'
function casework(k: Kit, side: number) {
  const steel = side > 0 ? 'metal:#999589' : black
  k.at(side * 1.127, 0, 0, 0, () => {
    k.box(0, 0.371, -0.318, 0.856, 0.496, 0.625, ash)
    k.box(0, 0.63, -0.322, 0.854, 0.056, 0.643, silver)
    k.box(0, 0.757, -0.337, 0.723, 0.219, 0.592, steel)
    k.box(0, 1.082, -0.566, 0.716, 0.452, 0.087, black)
    // Two cases face the queue. Leave their fronts open to the
    // outer shop glass, so no stacked transparent layers are needed.
    for (const s of [-1, 1]) k.box(s * 0.35, 1.071, -0.299, 0.033, 0.492, 0.51, steel)
    k.box(0, 1.317, -0.304, 0.73, 0.041, 0.533, black)
    k.box(0, 1.295, -0.077, 0.641, 0.017, 0.045, lamp)
    for (let i = 0; i < 3; i++) {
      const y = 0.859 + i * 0.148
      k.box(0, y, -0.311, 0.706, 0.023, 0.537, silver)
      for (let j = -1; j < 2; j++) {
        k.box(
          j * 0.202,
          y + 0.055,
          -0.179,
          0.155,
          0.084,
          0.232,
          j === i - 1 ? '#e3c491' : side > 0 ? '#985c34' : '#56372d'
        )
        k.box(j * 0.202, y + 0.018, -0.043, 0.112, 0.053, 0.013, black)
      }
    }
  })
}
function pot(k: Kit, x: number, z: number) {
  cup(k, x, 0.248, z, 0.226, 0.163, 0.496, '#af6951', 8)
  for (let i = -2; i <= 2; i++) {
    const h = 1.257 - Math.abs(i) * 0.123
    k.rod(x, 0.48, z, x + i * 0.143, h, z + Math.sin(3.47 * i) * 0.272, 0.027, moss, 6)
    bead(k, x + i * 0.142, h, z + Math.sin(3.47 * i) * 0.272, 0.139, 0.271, 0.135, i % 2 ? moss : '#77985c')
  }
}
function cafe(k: Kit) {
  k.at(9.539, 0, -5.73, 0, () => {
    k.box(0, 0.067, -0.331, 3.811, 0.134, 0.568, silver)
    k.box(0, 0.481, -0.313, 1.402, 0.717, 0.628, ash)
    k.box(0, 0.862, -0.309, 1.401, 0.076, 0.702, cream)
    const lettering = { border: false, font: 'sans-serif', height: 1.08 }
    k.sign(-0.366, 0.518, 0.005, 0.47, 0.311, 'BLUE', 'transparent', '#95bd9e', 0, lettering)
    k.sign(0.257, 0.518, 0.005, 0.762, 0.311, '& BREW', 'transparent', '#b26b29', 0, lettering)
    for (const s of [-1, 1]) {
      casework(k, s)
      k.box(s * 1.739, 0.484, -0.31, 0.367, 0.721, 0.621, ash)
      k.box(s * 1.739, 0.864, -0.333, 0.367, 0.072, 0.731, cream)
    }
    cup(k, -0.512, 0.944, -0.182, 0.133, 0.078, 0.09, '#917255', 8)
    for (let i = -1; i <= 1; i++)
      bead(k, -0.509 + i * 0.067, 1.012, -0.163, 0.054, 0.057, 0.055, i ? '#b05631' : '#ebbc4d')
    k.box(0.219, 0.934, -0.253, 0.117, 0.068, 0.148, black, 0.177)
    cup(k, 0.478, 0.921, -0.152, 0.157, 0.129, 0.042, black, 10)
    for (const dx of [-0.061, 0.053]) cup(k, 0.478 + dx, 0.961, -0.152, 0.051, 0.052, 0.039, '#dfae6d')
    for (const x of [1.511, 1.834]) {
      k.box(x, 1.081, -0.415, 0.242, 0.368, 0.027, black, -0.19)
      k.box(x, 1.082, -0.398, 0.199, 0.315, 0.012, cream, -0.19)
    }
    k.box(-0.474, 0.459, -1.626, 3.466, 0.918, 0.543, ash)
    k.box(-0.476, 0.925, -1.611, 3.523, 0.042, 0.642, silver)
    k.box(-0.237, 1.152, -1.566, 0.791, 0.398, 0.427, black)
    k.box(-0.237, 1.156, -1.336, 0.741, 0.14, 0.044, silver)
    for (const x of [-0.532, -0.279, -0.118, 0.03]) cup(k, x, 1.407, -1.578, 0.048, 0.036, 0.112, cream)
    for (const x of [-1.62, 0.828]) {
      k.box(x, 1.691, -1.884, 0.772, 1.344, 0.139, silver)
      panel(k, x, 1.687, -1.811, 0.678, 1.219, 'glass:#aed1bb')
    }
    k.box(-0.374, 1.98, -1.881, 1.724, 0.702, 0.082, cream)
    for (let i = 0; i < 5; i++) {
      const x = -1.074 + i * 0.342
      for (let row = 0; row < 6; row++)
        k.box(x, 2.158 - row * 0.079, -1.832, 0.217 + (row % 3) * 0.035, 0.019, 0.013, '#64594c')
    }
    for (let i = 0; i < 15; i++) k.box(2.052 + i * 0.102, 1.356, -1.893, 0.061, 2.711, 0.092, moss)
    k.box(0.184, 3.15, -0.136, 5.665, 0.82, 3.622, cream)
    for (const x of [-0.3, 1.83]) {
      cup(k, x, 2.706, -0.423, 0.25, 0.25, 0.069, '#d4cdb7', 12)
      cup(k, x, 2.658, -0.423, 0.23, 0.216, 0.037, lamp, 12)
      cup(k, x, 2.638, -0.423, 0.168, 0.164, 0.014, '#e1d8c1', 12)
    }
  })
  for (const x of [4.821, 7.279, 11.643, 14.156]) k.at(x, 0, -1.632, 0.063, () => bistro(k, ash, moss))
  for (const x of [13.219, 15.925]) k.at(x, 0, -4.267, 1.533, () => bistro(k, cream, '#ac825c'))
  pot(k, 5.957, -1.03)
  pot(k, 11.982, -4.774)
  k.box(16.882, 0.515, -2.092, 0.687, 1.03, 3.444, ash)
  for (let i = 0; i < 3; i++) {
    const z = -0.906 - i * 1.15
    k.cyl(16.074, 0.363, z, 0.046, 0.046, 0.727, graphite, 6)
    cup(k, 16.074, 0.746, z, 0.192, 0.181, 0.041, moss, 8)
  }
}

// The court photograph places the high casements in a single blue
// ribbon. Their frames alternate with the fine curtain wall uprights.
function glazing(k: Kit) {
  const a = -12,
    b = 20,
    l = moduleWidth * a,
    r = moduleWidth * b,
    w = r - l,
    x = (l + r) / 2
  const dark = -5 * moduleWidth
  panel(k, x, 5.428, -0.038, w, 3.432, 'glass:#577780')
  panel(k, (l + dark) / 2, 1.862, -0.035, dark - l, 3.682, 'glass:#526b75')
  panel(k, (r + dark) / 2, 1.862, 0, r - dark, 3.682, plate)
  for (let i = a; i <= b; i++) {
    const u = i * moduleWidth
    if (i < -3 || i > 3) k.box(u, 3.601, 0.022, 0.054, 7.153, 0.094, silverFrame)
    else k.box(u, 4.668, 0.023, 0.054, 4.998, 0.094, silverFrame)
    if (i === 0 || Math.abs(i) === 3) k.box(u, 1.086, 0.021, 0.053, 2.164, 0.094, silverFrame)
    if (i === a || (i - a) % 3 !== 1) continue
    const mid = u - 0.5 * moduleWidth
    k.box(mid, 5.668, 0.066, moduleWidth - 0.086, 0.065, 0.107, silver)
    for (const s of [-1, 1]) k.box(mid + s * 0.401, 6.367, 0.048, 0.041, 1.46, 0.089, silver)
    if (i < -3 || i > 4) k.box(mid, 0.861, 0.038, moduleWidth - 0.033, 0.055, 0.095, silverFrame)
  }
  for (const y of [3.685, 4.066, 5.437, 7.114]) k.box(x, y, 0.023, w, 0.059, 0.106, silver)
  k.box(0, 2.164, 0.012, 6 * moduleWidth, 0.069, 0.104, silver)
  for (const [a, b] of [
    [l, -3 * moduleWidth],
    [3 * moduleWidth, r],
  ])
    k.box((a + b) / 2, 0.081, 0.021, b - a, 0.131, 0.103, silverFrame)
  pairing(k, true)
  pairing(k, false)
}

function hall(k: Kit) {
  const left = -5 * moduleWidth,
    right = 20 * moduleWidth,
    x = (left + right) / 2,
    w = right - left
  // Set the floor above the rising ground along the west wall. The
  // entrance mat slopes gently down to the sliding leaves.
  const edge = 3 * moduleWidth
  const floor = (a: number, b: number, z: number, back: number) => {
    const tint = 'flags:#aaa091'
    k.box((a + b) / 2, -0.117, (z + back) / 2, b - a, 0.228, z - back, '#8a8176')
    const point = (x: number, d: number): [number, number, number] => [x, 0, d]
    const tile = (x: number, d: number): [number, number] => [x * 1.28, -d * 1.64]
    k.tri(point(a, z), point(b, z), point(b, back), tint, [tile(a, z), tile(b, z), tile(b, back)])
    k.tri(point(a, z), point(b, back), point(a, back), tint, [tile(a, z), tile(b, back), tile(a, back)])
  }
  floor(left, -edge, 0.014, -2.04)
  floor(edge, right, 0.014, -2.04)
  floor(left, right, -2.04, -7.704)
  k.box(0, -0.128, -1.013, edge * 2, 0.138, 2.096, 'grate:#63696d', 0.056)
  k.box(0, -0.158, -1.013, edge * 2, 0.138, 2.092, '#696763', 0.056)
  k.box(x, 3.691, -3.897, w, 0.158, 7.686, '#ece4cf')
  for (const u of [left, right]) k.box(u, 1.777, -3.869, 0.126, 3.725, 7.667, cream)
  k.box(x, 1.844, -7.73, w, 3.707, 0.124, cream)

  for (const u of [-3.464, 0.33, 3.532]) {
    k.box(u, 3.563, -3.769, 0.062, 0.114, 7.506, silver)
    for (const z of [-1.872, -5.362]) k.box(u, 3.492, z, 0.117, 0.043, 1.096, lamp)
  }
  // The gym's glass partition faces the route past reception.
  // https://www.cutc.org.uk/about-the-club/find-us
  k.at(left + 0.068, 0, -2.083, Math.PI / 2, () => {
    panel(k, 0, 1.53, 0, 3.565, 2.607, 'glass:#42636c')
    for (const u of [-1.794, -0.604, 0.604, 1.794]) k.box(u, 1.53, 0.014, 0.053, 2.634, 0.052, silver)
  })
  reception(k)
  cafe(k)
}

export function sportsCentreLobby(
  k: Kit,
  left: number,
  right: number,
  sill: number,
  foot: number,
  ground: (x: number) => number,
  roof: (x: number) => number
) {
  const l = -12 * moduleWidth,
    r = 20 * moduleWidth,
    red = 'enamel:#9f3d34'
  const wall = (a: number, b: number) => {
    panel(k, (a + b) / 2, (foot + 7.5) / 2, -0.041, b - a, 7.5 - foot, red)
    k.box((a + b) / 2, (foot + 0.21) / 2, 0.011, b - a, 0.21 - foot, 0.052, 'stone:#8c8a82')
  }
  wall(left, l)
  wall(r, right)
  panel(k, (l + r) / 2, (foot + sill) / 2, -0.076, r - l, sill - foot, graphite)
  panel(k, (l + r) / 2, (sill + 7.12 + 7.5) / 2, -0.04, r - l, 7.5 - sill - 7.12, red)
  k.at(0, sill, 0, 0, () => {
    k.at(0, 0.119, 0, 0, () => hall(k))
    glazing(k)
  })
  for (let i = Math.ceil(left / moduleWidth); i * moduleWidth < right; i++) {
    const x = i * moduleWidth,
      head = roof(x) - 0.084,
      short = Math.abs(i) < 4,
      low = short ? sill + 2.73 : ground(x) + 0.15
    k.box(x, (head + low) / 2, 0.253, 0.132, head - low, 0.354, i % 4 ? '#cfab8a' : '#be9875')
    k.box(x, low - 0.044, 0.245, 0.136, short ? 0.087 : 0.224, 0.337, silver)
    k.box(x, head - 0.384, 0.054, 0.095, 0.073, 0.169, silver)
  }
}
