import { counter, lining } from './displayJoinery'
import { adviceDesk, terminal } from './andrewDisplays'
import { bench } from './pettyCuryFittings'
import type { Kit } from '../kit'
import type { BuildingDetail } from './types'

// https://branches.halifax.co.uk/cambridgeshire/32/33-petty-cury
// https://www.acuitus.co.uk/uploads/92-3932/27.pdf?dt=20200902171738#page=1
// https://www.love-cambridge.com/wp-content/uploads/2025/12/Petty-Cury-scaled.jpg
// https://www.greatercambridgeplanning.org/media/4trlgflb/petty-cury.pdf#page=3
const plaster = 'plaster:#ede1c5'
const white = '#faf7ee'
const blue = '#172c69'
const iron = '#21212a'
const trim = '#b6aca0'
const lettering = { font: 'Arial, sans-serif', weight: 900, height: 1.02, border: false }

function windows(k: Kit, x: number, sash: boolean) {
  const y = sash ? 7.62 : 5.147
  const z = sash ? 0.547 : 0.108
  const w = sash ? 0.968 : 1.224
  const h = sash ? 1.568 : 1.204
  k.box(x, y, z, w, h, 0.062, 'glass:#56616a')
  for (const s of [-1, 1]) {
    k.box(x + (s * w) / 2, y, z + 0.043, 0.072, h, 0.1, white)
    k.box(x, y + (s * h) / 2, z + 0.043, w + 0.067, 0.065, 0.1, white)
  }
  k.box(x, y - h / 2 - 0.067, z + 0.051, w + 0.189, 0.081, 0.217, trim)
  if (sash) {
    for (const s of [-1, 1]) k.box(x + (s * w) / 6, y, z + 0.046, 0.027, h, 0.044, white)
    for (const f of [-1, 0, 1]) k.box(x, y + (f * h) / 4, z + 0.061, w, f ? 0.027 : 0.072, 0.048, white)
  } else k.box(x, y, z + 0.053, 0.086, h, 0.09, white)
}

function logo(k: Kit, y: number, z: number, scale: number, side = 1) {
  const yaw = side < 0 ? Math.PI : 0
  k.sign(0, y, z, 1.177 * scale, 0.291 * scale, 'HALIFAX', blue, white, yaw, lettering)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const dy = (0.171 + 0.038 * i) * scale
      for (const d of [-1, 1]) k.box(d * dy, y + s * dy, z, 0.436 * scale, 0.026 * scale, 0.011, '#bad5ff')
    }
  }
}

function cashpoint(k: Kit) {
  k.box(3.728, 1.498, 0.145, 1.204, 2.165, 0.136, blue)
  k.sign(3.728, 2.293, 0.224, 1.03, 0.16, 'Cash machine', blue, white, 0, lettering)
  k.box(3.728, 1.364, 0.225, 0.954, 1.196, 0.162, 'metal:#797e89')
  k.box(3.64, 1.57, 0.313, 0.552, 0.409, 0.036, iron)
  k.box(3.64, 1.57, 0.339, 0.45, 0.31, 0.027, '!#74bbed')
  k.box(4.019, 1.518, 0.339, 0.125, 0.052, 0.081, '!#60a894')
  k.box(3.71, 1.196, 0.331, 0.53, 0.086, 0.055, iron)
  k.box(3.703, 1.018, 0.367, 0.676, 0.082, 0.272, 'metal:#aaaeb9', 0.182)
}

function bankingHall(k: Kit) {
  lining(k, 7.956, 2.695, 6.94, '#f0e8d6', '#bda882')
  k.box(0, 1.347, -6.834, 7.879, 2.694, 0.09, blue)
  logo(k, 1.898, -6.773, 1.516)
  k.at(-1.714, 0, -3.437, 0.158, () => adviceDesk(k, '#efd39f', '#2675a2'))
  k.at(-3.54, 0, -1.534, Math.PI / 2, () => bench(k, '#3155a0'))
  k.at(1.304, 0, -5.214, 0, () => counter(k, 3.926, '#e8ded0', '#7899bf'))
  k.at(3.68, 0, -2.837, -Math.PI / 2, () => terminal(k, '#b9c9d0', blue))
  // Timber writing station behind the hanging poster.
  k.box(1.692, 0.984, -1.83, 1.446, 0.047, 0.68, '#c69158')
  for (const x of [1.034, 2.35]) k.box(x, 0.481, -1.83, 0.062, 0.962, 0.608, '#986d4f')
  for (const x of [1.366, 1.658, 1.943]) {
    k.box(x, 1.038, -1.737, 0.214, 0.064, 0.29, white)
    k.box(x, 1.074, -1.817, 0.169, 0.012, 0.046, blue)
  }
  // Set the cash machine into its own pale solid bay.
  k.box(3.098, 1.348, -0.309, 1.655, 2.696, 0.566, '#9fbbb9')
  k.box(3.098, 2.63, -0.011, 1.553, 0.062, 0.075, white)
}

export default {
  id: 'w1211951057',
  shopOpenings: [{ from: [180.05, -128.61], to: [189.55, -131.02], span: [0.155, 0.974], head: 2.783 }],
  name: '32–33 Petty Cury · Halifax',
  view: [181.6, -124.21, 184.8, -129.81, 3.08],
  wall: plaster,
  roof: 'slate:#906352',
  facade(k, { w, z }) {
    if (z < -132) return false
    // The 5.3 m survey eaves belong to the rear extension. Bridge the front
    // slope up to the timber jetty without raising the rest of the roof.
    k.box(0, 4.982, -0.526, w, 2.829, 1.175, plaster)
    k.box(0, 7.527, -0.369, w, 2.45, 1.779, plaster)
    for (const [y, depth] of [
      [6.29, 0.48],
      [6.385, 0.576],
      [8.723, 0.627],
    ])
      k.box(0, y, depth / 2, w, 0.087, depth, y > 8 ? iron : '#d6c9b4')
    for (const x of [-3.671, -1.982, 1.947, 3.645]) windows(k, x, false)
    for (const x of [-3.181, -0.98, 1.111, 3.244]) windows(k, x, true)
    for (const x of [-3.694, -0.067, 3.54]) k.box(x, 6.216, 0.243, 0.082, 0.11, 0.449, '#c3b098')

    k.at(0.642, 0.093, 0.019, 0, () => bankingHall(k))
    k.box(0.642, 1.418, 0.062, 7.98, 2.829, 0.008, 'plateGlass:#aab9be')
    k.box(-2.68, 0.188, 0.078, 1.337, 0.376, 0.176, iron)
    k.box(2.361, 0.188, 0.078, 4.526, 0.376, 0.176, iron)
    k.box(-0.89, 0.055, 0.078, 1.95, 0.11, 0.244, trim)
    for (const x of [-4.692, -3.387, -2.01, 0.22, 2.85, 4.692]) {
      k.box(x, 1.448, 0.142, 0.294, 2.896, 0.307, white)
      for (const y of [0.39, 2.55]) k.box(x, y, 0.174, 0.37, 0.106, 0.329, '#d9d4c8')
      k.box(x, 0.184, 0.178, 0.36, 0.374, 0.352, trim)
    }
    // Narrow outer door, central wrought-iron gates and a glazed cashpoint bay.
    k.box(-4.053, 1.36, 0.102, 1.035, 2.69, 0.072, 'glass:#4c5058')
    for (const y of [0.107, 0.412, 2.277]) k.box(-4.053, y, 0.161, 1.057, 0.136, 0.092, white)
    k.rod(-3.72, 0.846, 0.267, -3.72, 1.521, 0.267, 0.022, 'metal:#ddd6cc')
    k.box(-0.89, 1.38, 0.091, 0.051, 2.76, 0.075, iron)
    k.box(-0.89, 2.481, 0.091, 1.948, 0.073, 0.076, iron)
    for (let i = -7; i <= 7; i++) {
      const top = 2.025 + 0.057 * Math.abs(i)
      k.box(-0.89 + i * 0.129, top / 2, 0.196, 0.028, top, 0.032, iron)
      k.cyl(-0.89 + i * 0.129, top + 0.042, 0.196, 0, 0.047, 0.119, iron, 4)
    }
    for (const y of [0.188, 1.744]) k.box(-0.89, y, 0.211, 1.956, 0.067, 0.055, iron)
    for (const x of [0.93, 2.01]) k.rod(x, 2.724, -0.167, x, 2.367, -0.167, 0.009, trim)
    k.box(1.47, 1.491, -0.167, 1.327, 1.776, 0.049, '#305fa0')
    k.sign(1.47, 2.012, -0.13, 1.224, 0.207, 'HALIFAX', '#305fa0', white, 0, lettering)
    for (const x of [1.175, 1.475, 1.775])
      k.box(x, 1.223, -0.118, 0.327, 0.448, 0.027, x === 1.475 ? white : '#95c7df', 0, 0, 0.19)
    cashpoint(k)
    k.box(0, 3.253, 0.13, w, 0.95, 0.281, '#626466')
    k.box(0, 3.128, 0.26, w, 0.726, 0.159, blue)
    for (const y of [2.741, 3.512]) k.box(0, y, 0.234, w, 0.067, 0.362, white)
    logo(k, 3.126, 0.353, 1)
    k.sign(4.47, 3.126, 0.353, 0.562, 0.171, '32–33', blue, white, 0, lettering)
    k.at(-4.25, 0, 0.766, Math.PI / 2, () => {
      k.box(0, 5.092, 0, 1.553, 0.099, 0.146, iron)
      k.box(0, 4.702, 0, 1.067, 0.722, 0.12, blue)
      for (const s of [-1, 1]) logo(k, 4.702, s * 0.071, 0.812, s)
    })
    return true
  },
} satisfies BuildingDetail
