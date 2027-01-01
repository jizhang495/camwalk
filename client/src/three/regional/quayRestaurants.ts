import type { Kit } from '../kit'
import { counter, lining } from '../blocks/displayJoinery'
import { bead, bistro, cup } from './shopProps'

// East front of Quayside, either side of the route to Richmond Terrace.
// The November 2026 photograph supersedes Teri Aki and Thaikhun.
// https://www.cheffins.co.uk/about/news/view,cheffins-secures-new-restaurant-and-deli-occupiers-for-magdalene-and-sidney_1820.htm
const maroon = 'enamel:#67253b',
  ink = '#352724',
  oak = '#81533d',
  linen = '#ede6d5',
  pink = '#e6b3b7'
const type = { weight: 650, border: false, height: 0.87, pixelsPerMetre: 480 }
const serif = { ...type, font: 'Georgia, serif' }

function lantern(k: Kit, x: number, z: number) {
  k.cyl(x, 2.589, z, 0.007, 0.007, 0.539, ink, 6)
  cup(k, x, 2.134, z, 0.117, 0.117, 0.363, 'light:#fd4426', 9)
  for (const h of [1.95, 2.316]) cup(k, x, h, z, 0.082, 0.082, 0.035, ink, 8)
}

function blossom(k: Kit) {
  k.box(0, 0.212, 0, 0.723, 0.431, 0.72, maroon)
  k.box(0, 0.439, 0, 0.654, 0.063, 0.662, '#596433')
  k.rod(0, 0.422, 0, -0.118, 1.726, 0, 0.077, oak, 6)
  for (const s of [-1, 1]) {
    k.rod(-0.118, 1.72, 0, s * 0.764, 2.28, -0.043, 0.033, oak, 5)
    for (let i = 0; i < 22; i++) {
      const a = 2.37 * i
      bead(
        k,
        s * (0.066 + 0.052 * i) + 0.05 * Math.sin(a),
        2.287 + 0.137 * Math.cos(a),
        0.33 * Math.sin(a),
        0.258,
        0.179,
        0.222,
        i % 3 ? pink : '#f6e6dd'
      )
    }
  }
}

// https://cambridgefoodies.me.uk/2026/11/14/ryuki-teri-aki-is-back/
export function ryuki(k: Kit) {
  k.box(3.2, 3.055, 0.069, 5.54, 0.413, 0.304, maroon)
  for (const y of [2.84, 3.272]) k.box(3.2, y, 0.142, 5.581, 0.053, 0.225, 'metal:#939497')
  k.sign(2.567, 3.067, 0.231, 1.154, 0.281, 'Ryuki', 'transparent', '#fff7dc', 0, serif)
  k.sign(4.477, 3.048, 0.231, 1.388, 0.149, 'Sushi & Tea', 'transparent', '#fbecd3', 0, serif)
  k.at(3.196, 0.053, -0.425, 0, () => {
    lining(k, 5.611, 2.866, 5.284, linen, 'stone:#c3bcb0')
    for (const x of [-1.657, 0.368]) {
      k.at(x, 0, -0.979, 0, () => bistro(k, linen, '#cead8f'))
      k.at(x, 0, -2.429, 0, () => bistro(k, linen, '#cead8f'))
    }
    k.at(-1.344, 0, -3.363, 0, () => blossom(k))
    k.at(-0.091, 0, -4.457, 0, () => counter(k, 3.585, '#bc975d', ink))
    k.box(-0.091, 0.937, -4.164, 3.598, 0.043, 0.082, 'light:#f7bf6d')
    k.box(-0.091, 0.113, -4.162, 3.601, 0.068, 0.081, 'light:#da73af')
    for (const x of [-1.025, 0.843]) {
      k.box(x, 1.225, -4.438, 1.548, 0.34, 0.488, ink)
      k.box(x, 1.257, -4.182, 1.463, 0.175, 0.041, '#879189')
    }
    for (const x of [-1.452, -0.11, 1.176]) lantern(k, x, -3.36)
    lantern(k, -0.448, -0.647)
  })
}

export function hotpot(k: Kit) {
  k.box(0, 0.354, 0, 0.843, 0.714, 0.681, ink)
  k.box(0, 0.752, 0, 1.508, 0.085, 0.957, oak)
  k.box(0, 0.801, 0, 1.381, 0.014, 0.865, '#2e3330')
  for (const s of [-1, 1]) {
    const x = s * 0.364
    cup(k, x, 0.819, 0, 0.201, 0.201, 0.028, 'metal:#b4b1ab', 11)
    cup(k, x, 0.834, 0, 0.168, 0.17, 0.014, '#4b2314', 10)
    for (const v of [-1, 1]) {
      k.box(x, 0.199, v * 0.644, 0.342, 0.398, 0.363, oak)
      k.box(x, 0.438, v * 0.644, 0.398, 0.081, 0.382, linen)
      k.box(x, 0.671, v * 0.827, 0.407, 0.336, 0.046, '#bb9865')
      cup(k, x, 0.836, v * 0.313, 0.094, 0.075, 0.054, linen, 7)
    }
  }
}

// https://cambridgefoodies.me.uk/2026/09/02/tripot-quayside-sharing-hotpots-at-your-table/
export function tripots(k: Kit) {
  k.sign(11.711, 2.212, -0.334, 1.473, 0.364, 'VarsiTea', 'transparent', '#fffae5', 0, serif)
  k.sign(11.696, 2.544, -0.334, 0.729, 0.119, 'T E A', 'transparent', '#f0dfb7', 0, type)
  k.at(13.25, -0.067, -0.412, 0, () => {
    lining(k, 5.617, 2.925, 6.112, '#dccdb8', '#907254')
    k.at(-1.86, 0, -0.898, 0, () => counter(k, 1.478, '#c5b996', ink))
    for (let i = 0; i < 15; i++) k.box(-2.519 + i * 0.096, 0.481, -0.577, 0.027, 0.821, 0.064, '#e1d4af')
    for (const x of [-2.187, -1.843, -1.56]) cup(k, x, 1.153, -0.883, 0.054, 0.039, 0.159, '#e9dbbb', 6)
    k.at(1.684, 0, -1.202, 0, () => hotpot(k))
    for (const x of [-1.495, 1.183]) {
      k.at(x, 0, -3.417, 0, () => hotpot(k))
      k.box(x, 1.776, -6.013, 1.431, 1.083, 0.057, oak)
      k.box(x, 1.78, -5.975, 1.357, 0.968, 0.053, linen)
      for (const s of [-1, 1])
        k.box(x + s * 0.277, 1.79, -5.94, 0.461, 0.651, 0.046, s > 0 ? '#92654e' : '#583a2e', 0, 0, s * 0.156)
    }
    for (let i = 0; i < 21; i++) k.box(-2.632 + i * 0.257, 2.792, -3.027, 0.093, 0.148, 6.039, '#bd9265')
    for (const x of [-1.515, 1.647])
      for (const z of [-1.245, -3.484]) {
        k.cyl(x, 2.551, z, 0.008, 0.009, 0.381, ink, 6)
        cup(k, x, 2.31, z, 0.073, 0.251, 0.105, oak, 7)
        cup(k, x, 2.256, z, 0.166, 0.166, 0.026, 'light:#ffcc83', 7)
      }
  })
}
