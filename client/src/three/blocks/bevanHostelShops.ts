import type { Kit } from '../kit'
import { ivory } from '../GreenBend'
import { bistro, counter, lining, shelves } from './displayJoinery'
import { foldedTable, garments, pendant, taperedRoom } from './greenStreetFittings'

const brass = 'metal:#b19062'
const steel = 'metal:#aaa49d'
const oak = 'weatheredOak:#926440'
const leather = '#49352d'
const metal = 'metal:#393436'

// The window is nearly flush with the pavement. Stand the product display
// just inside it and leave a clear sightline through to the wash station.
function products(k: Kit) {
  k.box(0, 1.167, -0.171, 0.846, 2.334, 0.042, '#5e493c')
  for (const side of [-1, 1]) k.box(side * 0.421, 1.167, 0, 0.052, 2.334, 0.349, oak)
  k.box(0, 0.279, 0, 0.831, 0.558, 0.336, oak)
  k.box(0, 2.316, 0, 0.831, 0.036, 0.336, oak)
  for (let row = 0; row < 4; row++) {
    const y = 0.558 + row * 0.427
    k.box(0, y, 0, 0.839, 0.049, 0.335, oak)
    k.box(0, y - 0.029, 0.143, 0.772, 0.012, 0.015, 'light:#ffda9b')
    for (let i = 0; i < 6; i++) {
      const x = (i - 2.5) * 0.125
      const h = i < 3 ? 0.221 : 0.156
      const tint = ['#a06438', ivory, '#6c837c', '#c99886'][(row + (i < 3 ? 1 : 0)) % 4]
      k.cyl(x, y + 0.025 + h / 2, 0.074, 0.037, 0.041, h, tint, 8)
      k.cyl(x, y + h + 0.044, 0.074, 0.021, 0.021, 0.039, metal, 8)
      k.box(x, y + 0.024 + h / 2, 0.113, 0.052, 0.067, 0.008, tint === ivory ? '#ad8f73' : ivory)
    }
  }
}

function stylingChair(k: Kit) {
  k.cyl(0, 0.024, 0, 0.255, 0.313, 0.048, steel, 14)
  k.cyl(0, 0.247, 0, 0.063, 0.067, 0.41, steel, 8)
  k.box(0, 0.483, 0, 0.566, 0.134, 0.537, leather)
  k.box(0, 0.718, 0.241, 0.564, 0.427, 0.129, leather, 0.126)
  k.box(0, 0.708, 0.307, 0.478, 0.287, 0.021, '#694b37', 0.126)
  for (const s of [-1, 1]) {
    k.box(s * 0.291, 0.617, 0, 0.081, 0.221, 0.483, leather)
    k.box(s * 0.291, 0.734, 0, 0.088, 0.035, 0.476, brass)
    k.rod(s * 0.142, 0.449, -0.238, s * 0.142, 0.179, -0.433, 0.016, steel, 6)
  }
  k.box(0, 0.17, -0.428, 0.372, 0.023, 0.105, steel)
}

function station(k: Kit) {
  k.box(0, 1.179, -0.043, 1.291, 2.358, 0.097, '#d5bfa0')
  k.cyl(0, 1.58, 0.039, 0.466, 0.466, 0.08, brass, 32, Math.PI / 2)
  k.cyl(0, 1.58, 0.087, 0.441, 0.441, 0.023, 'glass:#b4b9b7', 32, Math.PI / 2)
  k.box(0, 0.968, 0.218, 1.221, 0.06, 0.44, oak)
  k.box(0, 0.861, 0.174, 1.143, 0.159, 0.362, '#583b29')
  for (const s of [-1, 1]) {
    k.box(s * 0.524, 1.579, 0.048, 0.031, 0.733, 0.049, 'light:#ffe4b1')
    k.box(s * 0.292, 0.872, 0.373, 0.18, 0.022, 0.034, brass)
  }
  for (const x of [-0.442, -0.319]) {
    k.cyl(x, 1.093, 0.207, 0.042, 0.044, 0.19, '#835634', 8)
    k.cyl(x, 1.211, 0.207, 0.02, 0.02, 0.047, metal, 6)
  }
  k.at(0, 0, 1.071, -0.193, () => stylingChair(k))
}

// Three reclining wash stations below the backlit arch and the salon name.
// https://cloudandcocambridge.co.uk/about-us
function washArea(k: Kit) {
  const glow = 'light:#ffe5b1'
  const inset = 'plaster:#cdb39d'
  const upholstery = '#836455'
  k.box(0, 0.521, -6.142, 3.382, 1.042, 0.038, inset)
  for (const side of [-1, 1]) {
    k.box(side * 1.683, 0.52, -6.109, 0.064, 1.04, 0.042, glow)
  }
  for (let i = 0; i < 20; i++) {
    const a = (i * Math.PI) / 20,
      b = ((i + 1) * Math.PI) / 20
    const x = 1.683 * Math.cos(a),
      y = 1.04 + 1.322 * Math.sin(a)
    const u = 1.683 * Math.cos(b),
      v = 1.04 + 1.322 * Math.sin(b)
    k.tri([0, 1.04, -6.123], [x, y, -6.123], [u, v, -6.123], inset)
    k.rod(x, y, -6.109, u, v, -6.109, 0.033, glow, 6)
  }
  k.sign(0, 1.731, -6.092, 2.018, 0.478, 'Cloud & Co', 'transparent', '#61412d', 0, {
    weight: 400,
    raised: true,
  })
  for (const x of [-1.064, 0, 1.064]) {
    k.box(x, 0.198, -4.856, 0.55, 0.396, 0.797, metal)
    k.box(x, 0.444, -4.799, 0.566, 0.148, 0.656, upholstery, -0.108)
    k.box(x, 0.718, -5.111, 0.563, 0.512, 0.139, upholstery, -0.403)
    k.box(x, 0.329, -4.371, 0.54, 0.133, 0.379, upholstery, 0.552)
    for (const side of [-1, 1]) {
      k.box(x + side * 0.31, 0.468, -4.823, 0.111, 0.463, 0.761, upholstery)
      k.box(x + side * 0.31, 0.693, -4.817, 0.121, 0.044, 0.765, '#a17f6c')
    }
    k.cyl(x, 0.415, -5.518, 0.18, 0.219, 0.83, metal, 8)
    k.cyl(x, 0.915, -5.518, 0.338, 0.186, 0.247, ivory, 14)
    k.cyl(x, 1.043, -5.518, 0.293, 0.287, 0.013, '#aaa499', 14)
    k.box(x, 1.024, -5.199, 0.206, 0.051, 0.067, metal)
    k.rod(x, 1.04, -5.804, x, 1.198, -5.804, 0.019, steel)
    k.rod(x, 1.198, -5.804, x, 1.198, -5.673, 0.019, steel)
  }
}

export function cloudSalon(k: Kit) {
  // Leave the right return clear for the lane-facing display.
  const wall = 'plaster:#deccb9'
  const floor = 'weatheredOak:#af8a66'
  k.box(0, -0.022, -3.649, 5.243, 0.044, 5.167, floor)
  k.box(-0.487, -0.022, -0.533, 4.269, 0.044, 1.066, floor)
  k.tri([1.647, 0, 0], [2.622, 0, -1.066], [1.647, 0, -1.066], floor)
  k.box(-0.048, 2.53, -3.124, 5.259, 0.055, 6.248, ivory)
  k.box(2.633, 2.53, -1.981, 0.164, 0.055, 3.962, ivory)
  k.box(-2.576, 1.25, -3.121, 0.094, 2.5, 6.242, wall)
  k.box(0, 1.25, -6.219, 5.211, 2.5, 0.057, wall)
  k.box(2.478, 1.25, -5.171, 0.08, 2.5, 2.122, wall)
  k.at(1.435, 0, -0.734, 0.982, () => products(k))
  // Stand the mirrors across from the windows. Chairs face away from the glass.
  for (const z of [-1.213, -2.81]) {
    k.at(-0.782, 0, z, 1.24, () => station(k))
  }
  for (const x of [-1.294, 1.294]) {
    k.box(x, 2.482, -3.218, 0.039, 0.042, 4.814, metal)
    for (const z of [-1.188, -2.738, -4.918]) {
      k.cyl(x, 2.388, z, 0.048, 0.048, 0.148, metal, 8)
      k.cyl(x, 2.307, z, 0.041, 0.041, 0.014, 'light:#ffeacf', 8)
    }
  }
  k.at(1.827, 0, -3.568, 0.824, () => counter(k, 1.084, oak, ivory))
  k.at(-2.16, 0, -4.793, Math.PI / 2, () => products(k))
  washArea(k)
}

export function vintageShop(k: Kit) {
  lining(k, 5.243, 2.481, 5.967, 'plaster:#d2b595', 'weatheredOak:#835738')
  const denim = ['#394058', '#707990', '#446078', '#56463c', '#929898']
  const suede = ['#b97c4b', '#922924', '#626e50', '#e5cd9f', '#493228']
  k.at(-2.189, 0, -2.964, Math.PI / 2, () => garments(k, suede))
  k.at(2.151, 0, -2.436, -Math.PI / 2, () => garments(k, denim))
  k.at(0.391, 0, -2.239, 0.218, () => foldedTable(k, denim))
  k.at(-0.881, 0, -5.49, 0, () => garments(k, denim))
  k.at(1.295, 0, -4.524, -0.21, () => counter(k, 1.673, oak, '#524035'))
  for (const x of [-1.524, 1.549]) pendant(k, x, -1.101, 2.481, 1.912, '#a96835')
}

export function chocolateShop(k: Kit) {
  const cocoa = '#4c3027'
  const blue = '#a2c7d0'
  taperedRoom(k, [-5.271, 5.247], [-4.655, 5.247], 5.99, 2.533, 'plaster:#ecd7b4', 'weatheredOak:#ad8766')
  for (const z of [-1.37, -3.1]) {
    for (const x of [-3.432, 2.303, 4.176]) {
      k.at(x, 0, z, x > 4 ? 1.17 : -0.29, () => bistro(k, cocoa, blue))
    }
  }
  for (const x of [-3.375, -0.959, 1.144, 3.541]) pendant(k, x, -2.121, 2.533, 1.887, cocoa)
  k.at(-0.655, 0, -4.093, 0, () => counter(k, 4.774, blue, cocoa))
  k.at(-2.713, 0, -5.779, 0, () => shelves(k, 2.872, cocoa, [blue, ivory, '#b9755e', '#9f5b41'], 5))
  k.sign(0.462, 1.748, -5.936, 2.713, 0.556, 'CAFÉ au CHOCOLAT', cocoa, blue, 0, { height: 0.5 })
  // Coffee machine with portafilters and a stack of cups at the bar.
  k.box(1.243, 1.21, -4.117, 0.597, 0.256, 0.423, steel)
  k.box(1.243, 1.07, -4.239, 0.586, 0.26, 0.176, metal)
  for (const x of [1.101, 1.371]) {
    k.rod(x, 1.087, -3.994, x, 1.087, -3.825, 0.015, metal, 6)
    for (let i = 0; i < 3; i++) k.cyl(x, 1.381 + i * 0.034, -4.149, 0.052, 0.041, 0.086, ivory, 8)
  }
  // Glazed counter trays of individual chocolates.
  k.box(-1.669, 1.207, -4.096, 2.395, 0.532, 0.564, 'plateGlass:#becac2')
  for (const x of [-2.849, -0.489]) k.box(x, 1.207, -3.824, 0.033, 0.534, 0.038, brass)
  for (const y of [0.955, 1.205]) {
    k.box(-1.669, y, -4.096, 2.395, 0.029, 0.537, ivory)
    for (let i = 0; i < 13; i++) {
      const x = -2.741 + i * 0.178
      k.cyl(x, y + 0.061, -3.999, 0.062, 0.077, 0.09, [cocoa, '#996047', '#c2996a'][i % 3], 8)
      k.ball(x, y + 0.104, -3.999, 0.036, 0.019, 0.026, i % 3 ? ivory : '#b63930')
    }
  }
}
