import type { Kit } from '../kit'
import { counter, lining, shelves } from './displayJoinery'
import { mannequin } from './shopDisplays'

// Nos 50–55. One room across the doors and windows of each shop. Lining
// starts at the back edge of the existing stalls. Depths and stock are
// illustrative. The separate stair and offices over No. 52 stay private.
const cream = '#f6f1e6',
  ink = '#24252b',
  steel = 'metal:#b7bec0',
  brass = 'metal:#bb9564',
  oak = '#b88e5e'
const sides = [-1, 1]
const shades = ['#7c3742', '#c75a51', '#485879', '#edb477', '#477469', '#796295']

function chair(k: Kit, cloth: string, h: number) {
  k.cyl(0, 0.022, 0, 0.189, 0.211, 0.044, steel, 8)
  k.cyl(0, h / 2 - 0.026, 0, 0.05, 0.05, h - 0.092, steel, 8)
  k.box(0, h - 0.045, 0, 0.437, 0.09, 0.417, cloth)
  k.box(0, h + 0.153, -0.191, 0.438, 0.381, 0.078, cloth, -0.126)
}

function cabinet(k: Kit, i: number) {
  const rim = i % 2 ? 'light:#68acd5' : 'light:#d4659b'
  k.box(0, 0.945, 0, 0.832, 1.89, 0.565, ink)
  k.box(0, 1.812, 0.008, 0.768, 0.083, 0.594, 'light:#e3aa4a')
  k.box(0, 0.84, 0.344, 0.817, 0.163, 0.318, '#3a3444')
  k.box(0, 1.338, 0.288, 0.776, 0.768, 0.029, '#18213c')
  k.box(0, 1.626, 0.31, 0.526, 0.061, 0.021, rim)
  for (const s of sides) k.box(0.381 * s, 1.338, 0.301, 0.027, 0.768, 0.024, rim)
  for (let j = -1; j <= 1; j++) {
    const x = j * 0.201
    k.box(x, 1.279, 0.308, 0.163, 0.477, 0.014, cream)
    for (let t = -1; t <= 1; t++)
      k.box(x, 1.279 + t * 0.149, 0.319, 0.084, 0.084, 0.011, shades[(i + j + t + 6) % 6], 0, 0, 0.785)
    k.cyl(x, 0.935, 0.414, 0.041, 0.041, 0.029, j ? rim : cream, 7)
  }
  k.at(0, 0, 0.812, Math.PI, () => chair(k, '#613958', 0.62))
}

// Static reels, individual seats, navy partitions and a refreshments counter.
// https://www.admiralslots.co.uk/venues/cambridge-burleigh-street/
export function admiral(k: Kit) {
  lining(k, 7.133, 2.664, 5.521, '#444660', '#524151')
  k.at(-2.839, 0, -1.292, Math.PI / 2, () => counter(k, 1.919, '#292b41', '#bfab87'))
  // A small coffee machine and stacked cups at the refreshments counter.
  k.box(-2.84, 1.177, -0.787, 0.459, 0.474, 0.419, steel)
  k.box(-2.84, 1.121, -0.569, 0.34, 0.297, 0.029, ink)
  k.box(-2.84, 0.97, -0.518, 0.363, 0.043, 0.127, steel)
  k.cyl(-2.84, 1.048, -0.509, 0.055, 0.04, 0.112, cream, 8)
  for (const x of [-2.948, -2.737]) {
    k.cyl(x, 1.503, -0.775, 0.064, 0.043, 0.178, cream, 7)
    k.cyl(x, 1.586, -0.775, 0.067, 0.067, 0.015, '#aeb4b8', 7)
  }
  for (let i = 0; i < 3; i++) {
    k.at(-1.717 + i * 0.901, 0, -2.217, 0, () => cabinet(k, i))
    k.at(3.152, 0, -1.547 - i * 0.92, -Math.PI / 2, () => cabinet(k, i + 3))
  }
  for (let i = 0; i < 4; i++) k.at(-2.08 + i * 0.913, 0, -5.162, 0, () => cabinet(k, i + 1))
  k.at(2.278, 0, -5.206, 0, () => shelves(k, 1.768, ink, ['#a5444b', '#518e9b', cream], 3))
  k.box(-0.817, 2.143, -2.217, 2.721, 0.071, 0.633, '#39344e')
  for (const x of [-1.832, 0.181]) k.box(x, 2.417, -2.217, 0.029, 0.494, 0.028, steel)
  k.box(-0.817, 2.102, -1.906, 2.647, 0.031, 0.029, 'light:#8cc9ff')
}

function plush(k: Kit, fur: string) {
  k.ball(0, 0.159, 0, 0.137, 0.15, 0.114, fur)
  k.ball(0, 0.344, 0, 0.158, 0.144, 0.133, fur)
  k.ball(0, 0.298, 0.108, 0.071, 0.051, 0.051, cream)
  k.ball(0, 0.312, 0.154, 0.025, 0.018, 0.016, ink)
  for (const s of sides) {
    k.ball(0.111 * s, 0.441, 0, 0.054, 0.061, 0.036, fur)
    k.ball(0.056 * s, 0.362, 0.119, 0.015, 0.018, 0.014, ink)
    k.ball(0.101 * s, 0.065, 0.078, 0.072, 0.066, 0.086, fur)
  }
}

// Phone accessories, soft toys and perfume bottles. The entrance to
// No. 51 was shuttered in the 2024 photograph.
// https://wanderlog.com/place/details/20943372/big-dog-land-cambridge
export function bigDogLand(k: Kit) {
  lining(k, 4.582, 2.664, 4.883, '#ededeb', '#c3c3bb')
  k.at(-0.364, 0, -4.601, 0, () => shelves(k, 3.482, '#606770', shades, 4))
  k.at(-0.718, 0, -3.449, 0, () => counter(k, 2.927, '#585d62', cream))
  k.box(-1.37, 0.364, -0.439, 1.494, 0.728, 0.671, '#66989c')
  // Face-out blister packs of phone accessories on the right wall.
  k.at(2.197, 0, -2.505, -Math.PI / 2, () => {
    k.box(0, 1.45, 0, 2.554, 1.583, 0.107, '#59656f')
    for (let j = 0; j < 3; j++) {
      const y = 0.979 + j * 0.473
      k.box(0, y + 0.123, 0.066, 2.413, 0.047, 0.044, cream)
      for (let i = 0; i < 7; i++) {
        const x = (i - 3) * 0.342
        k.box(x, y, 0.121, 0.208, 0.313, 0.071, shades[(i + 2 * j) % 6])
        k.box(x, y + 0.012, 0.158, 0.139, 0.18, 0.012, cream)
      }
    }
  })
  const toys = ['#e7b477', '#de99a1', '#9dc7bc']
  toys.forEach((colour, i) => k.at(-1.866 + i * 0.5, 0.728, -0.371, 0.154 - i * 0.154, () => plush(k, colour)))
  k.box(0.266, 0.379, -0.529, 1.446, 0.758, 0.629, '#4b5361')
  for (let j = 0; j < 3; j++) {
    const y = 0.781 + j * 0.326,
      z = -0.393 - j * 0.161
    k.box(0.266, y - 0.021, z, 1.394, 0.042, 0.255, cream)
    for (let i = 0; i < 6; i++) {
      const x = -0.289 + i * 0.222
      if (j === 0) {
        k.box(x, y + 0.062, z, 0.089, 0.124, 0.062, shades[i])
        k.cyl(x, y + 0.152, z, 0.025, 0.025, 0.056, brass, 6)
      } else {
        k.box(x, y + 0.102, z, 0.111, 0.205, 0.017, shades[(i + j) % 6], -0.147)
        k.box(x - 0.023, y + 0.17, z + 0.002, 0.043, 0.042, 0.01, ink, -0.147)
      }
    }
  }
  for (const s of sides) k.box(0.266 + 0.661 * s, 1.083, -0.549, 0.025, 0.653, 0.51, steel)
}

// Full-height garment rails and bookcases behind the window dressings.
function coats(k: Kit, w: number, count: number) {
  for (const s of sides) {
    k.box(s * (w / 2 - 0.025), 0.926, 0, 0.038, 1.852, 0.038, steel)
    k.box(s * (w / 2 - 0.025), 0.028, 0, 0.055, 0.056, 0.552, steel)
  }
  k.box(0, 1.844, 0, w, 0.034, 0.033, steel)
  for (let i = 0; i < count; i++) {
    const x = (w - 0.125) * ((i + 0.5) / count - 0.5),
      colour = shades[i % shades.length],
      h = 0.772 + (i % 4) * 0.102
    k.box(x, 1.776, 0, 0.015, 0.138, 0.018, steel)
    k.box(x, 1.716 - h / 2, 0, 0.125, h, 0.385, colour, 0, 0.112)
    k.box(x, 1.441, 0.196, 0.125, 0.48, 0.094, colour, -0.126)
  }
}

function dressed(k: Kit, x: number, colour: string, dress: boolean, base: number) {
  k.box(x, base / 2, -0.332, 0.794, base, 0.601, cream)
  k.at(0, 0, -0.554, 0, () => mannequin(k, x, colour, dress, base))
}

// A pair of deep displays around the recessed entrance at Burleigh House.
// https://charityretail.org.uk/shops/CS-13371
export function cancerResearch(k: Kit) {
  lining(k, 9.896, 2.664, 5.27, '#f2ede8', '#c5ae94')
  dressed(k, -4.132, '#b74561', true, 0.394)
  dressed(k, -2.452, '#314458', false, 0.477)
  dressed(k, 2.34, '#347a7b', true, 0.433)
  k.at(-3.322, 0, -2.338, 0, () => coats(k, 2.46, 12))
  k.at(-0.93, 0, -4.812, 0, () => coats(k, 2.617, 14))
  k.at(-3.609, 0, -4.949, 0, () => shelves(k, 2.291, cream, shades))
  k.at(3.207, 0, -2.292, 0, () => counter(k, 2.853, '#38387f', oak))
  // Bags below the left window rail.
  k.box(-3.291, 0.338, -0.389, 0.749, 0.676, 0.534, '#7b584a')
  for (const side of sides) {
    const x = -3.291 + 0.184 * side
    k.box(x, 0.797, -0.387, 0.303, 0.242, 0.129, side > 0 ? '#a54548' : '#4b525c')
    k.box(x, 0.802, -0.317, 0.075, 0.051, 0.012, brass)
    for (const h of sides) k.box(x + h * 0.081, 0.961, -0.39, 0.019, 0.103, 0.022, ink)
    k.box(x, 1.012, -0.39, 0.181, 0.019, 0.022, ink)
  }
  // Shoe display at the right and folded knitwear behind the till.
  k.box(4.01, 0.276, -0.472, 1.33, 0.552, 0.615, '#38387f')
  for (const s of sides) k.box(4.01 + s * 0.634, 0.886, -0.47, 0.04, 0.667, 0.366, steel)
  for (let j = 0; j < 3; j++) {
    const y = 0.592 + 0.314 * j
    k.box(4.01, y - 0.025, -0.461, 1.324, 0.05, 0.472, cream)
    for (let i = 0; i < 4; i++) {
      const x = 3.524 + 0.318 * i,
        colour = shades[2 * j + Math.floor(i / 2)]
      k.box(x, y + 0.044, -0.46, 0.104, 0.088, 0.248, colour, 0, 0.56)
      k.box(x - 0.041, y + 0.115, -0.523, 0.109, 0.079, 0.106, colour, 0, 0.56)
    }
  }
  k.at(2.52, 0, -4.946, 0, () => shelves(k, 3.861, oak, shades, 3))
}

function pedicure(k: Kit) {
  const rose = '#986f68'
  chair(k, rose, 0.618)
  k.box(0, 0.969, -0.216, 0.493, 0.321, 0.111, rose, -0.126)
  k.box(0, 1.037, -0.142, 0.333, 0.102, 0.061, cream)
  for (const s of sides) k.box(0.26 * s, 0.641, 0, 0.092, 0.392, 0.435, rose)
  k.box(0, 0.114, 0.593, 0.533, 0.228, 0.521, cream)
  k.cyl(0, 0.274, 0.593, 0.257, 0.191, 0.147, cream, 10)
  k.cyl(0, 0.35, 0.593, 0.208, 0.217, 0.017, 'glass:#a6bbbd', 10)
  k.box(0.181, 0.374, 0.437, 0.04, 0.138, 0.047, steel)
}

// The circular polish shelves, pale desks and paired foot baths follow
// the salon gallery. https://www.cambridgenailsspa.co.uk/
export function cambridgeNails(k: Kit) {
  lining(k, 4.7, 2.664, 4.427, '#efece6', '#d0c7bd')
  for (const z of [-1.623, -2.911]) k.at(-1.941, 0, z, 1.077, () => pedicure(k))
  k.at(-0.54, 0, -3.509, 0, () => counter(k, 1.602, '#b89080', cream))
  for (const z of [-1.15, -3.123]) {
    k.at(1.435, 0, z, 0, () => {
      k.box(0, 0.732, 0, 1.189, 0.065, 0.596, '#fffdf6')
      for (const s of sides) {
        k.box(s * 0.447, 0.352, 0, 0.185, 0.705, 0.542, '#e4d7d0')
        k.at(0, 0, s * 0.579, s > 0 ? Math.PI : 0, () => chair(k, '#9a7973', 0.463))
      }
      k.box(0.432, 0.941, 0, 0.021, 0.353, 0.042, brass)
      k.box(0.231, 1.118, 0, 0.434, 0.038, 0.075, 'light:#ffead4')
      k.box(-0.163, 0.826, 0, 0.314, 0.123, 0.197, '#dcc4c2')
    })
  }
  // Two smaller polish racks behind the desk.
  k.box(-0.54, 1.671, -4.326, 1.502, 0.903, 0.081, '#ca9d90')
  for (const x of [-0.933, -0.145]) {
    k.cyl(x, 1.668, -4.263, 0.349, 0.349, 0.054, brass, 16, Math.PI / 2)
    k.cyl(x, 1.668, -4.229, 0.318, 0.318, 0.02, cream, 16, Math.PI / 2)
    for (const y of [1.483, 1.735]) {
      k.box(x, y, -4.157, 0.506, 0.02, 0.128, brass)
      for (let i = 0; i < 5; i++) k.box(x + (i - 2) * 0.093, y + 0.076, -4.146, 0.061, 0.131, 0.054, shades[i])
    }
  }
  // A freestanding circular display just inside the left window.
  k.box(-1.387, 0.362, -0.484, 1.208, 0.724, 0.476, '#cfa897')
  k.cyl(-1.387, 1.332, -0.482, 0.61, 0.61, 0.068, brass, 20, Math.PI / 2)
  k.cyl(-1.387, 1.332, -0.442, 0.568, 0.568, 0.029, cream, 20, Math.PI / 2)
  for (let j = -2; j <= 2; j++) {
    const span = 2 * Math.sqrt(0.519 ** 2 - (j * 0.176) ** 2)
    const y = 1.263 + j * 0.176
    k.box(-1.387, y - 0.012, -0.36, span, 0.024, 0.134, brass)
    const n = Math.floor(span / 0.113)
    for (let i = 0; i < n; i++) {
      const x = -1.387 + (i - (n - 1) / 2) * 0.113
      k.cyl(x, y + 0.036, -0.354, 0.036, 0.036, 0.072, shades[(i + j + 2) % 6], 6)
      k.cyl(x, y + 0.105, -0.354, 0.021, 0.021, 0.066, ink, 6)
    }
  }
}

// The branch photograph shows pennants spanning the window to the left
// of the door. https://www.arhc.org.uk/shops/detail/burleigh-street-cambridge/
export function arthurRank(k: Kit) {
  lining(k, 5.516, 2.664, 5.176, '#edeada', '#b4a995')
  dressed(k, -1.71, '#628679', true, 0.387)
  k.at(0.144, 0, -0.475, 0, () => coats(k, 1.479, 7))
  const cord = (i: number) => 2.316 - 0.22 * Math.sin((Math.PI * i) / 9)
  for (let i = 0; i < 10; i++) {
    const x = -2.438 + i * 0.349
    const y = cord(i)
    if (i) k.rod(x - 0.349, cord(i - 1), 0.178, x, y, 0.178, 0.006, cream, 5)
    k.tri([x - 0.141, y, 0.178], [x, y - 0.18, 0.178], [x + 0.141, y, 0.178], i % 2 ? '#aed166' : '#f3ebce')
  }
  k.at(-2.203, 0, -2.136, Math.PI / 2, () => counter(k, 1.852, '#3d6b50', oak))
  k.at(0.351, 0, -2.692, -Math.PI / 2, () => coats(k, 2.166, 11))
  k.at(1.572, 0, -4.871, 0, () => shelves(k, 1.966, oak, shades, 4))
  k.at(-1.037, 0, -4.877, 0, () => {
    shelves(k, 2.812, oak, [], 5)
    for (let row = 0; row < 5; row++) {
      for (let i = 0; i < 20; i++) {
        const h = 0.183 + 0.034 * ((i + row * 2) % 5)
        k.box(
          (i - 9.5) * 0.135,
          0.144 + row * 0.3912 + h / 2,
          0.043,
          0.128,
          h,
          0.214,
          shades[(i * 5 + row) % 6]
        )
      }
    }
  })
}

// No. 56 retains the 2021 board. Show the flooring business of that
// period with contrasting sample planks and a place to compare finishes.
export function barham(k: Kit) {
  const timber = ['#c9955e', '#e0c194', '#9e6847', '#ad8d70', '#795342', '#e5d8ba']
  lining(k, 4.94, 2.578, 5.838, '#ebe1cd', '#bb9567')
  function samples(count: number, pitch: number, height: number) {
    const width = count * pitch
    k.box(0, 0.178, 0, width + 0.07, 0.356, 0.395, ink)
    k.box(0, height + 0.189, -0.124, width + 0.07, 0.083, 0.143, ink)
    for (let i = 0; i < count; i++) {
      const x = (i - (count - 1) / 2) * pitch
      const tint = timber[i % timber.length]
      k.box(x, 0.314 + height / 2, 0, pitch - 0.009, height, 0.071, tint, -0.192)
      k.box(x, 0.502, height * 0.096 + 0.014, pitch * 0.62, 0.046, 0.013, cream, -0.192)
    }
  }
  k.at(-0.713, 0, -5.449, 0, () => samples(12, 0.24, 1.864))
  k.at(-1.093, 0, -0.416, 0, () => samples(9, 0.236, 0.923))
  k.at(1.868, 0, -0.505, -0.17, () => samples(4, 0.188, 1.528))
  k.at(-2.032, 0, -3.209, Math.PI / 2, () => samples(8, 0.32, 1.472))
  k.box(0.254, 0.777, -3.542, 1.85, 0.076, 0.859, oak)
  for (const s of sides) {
    k.box(0.254 + s * 0.708, 0.371, -3.542, 0.089, 0.742, 0.701, ink)
    k.at(0.254, 0, -3.542 + s * 0.735, s > 0 ? Math.PI : 0, () => chair(k, '#45516a', 0.453))
  }
  for (let i = 0; i < 4; i++)
    k.box(0.317 * i - 0.235, 0.836, -3.497, 0.266, 0.042, 0.538, timber[i], 0, i * 0.074)
}
