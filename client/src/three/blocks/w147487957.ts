import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { brass, climber, cream, lead, shadow, sides, worn } from './christsCourts'
import type { BuildingDetail } from './types'

// The SCR appears just below the Hall oriel in the college view across
// Second Court. Its entrance sits behind the projecting service wing.
const stone = 'portland:#dcc7a6'
const oak = '#a97144'
const stained = '#725039'
const stock = 'stock:#cda984'
const coping = 'metal:#534d43'

function entrance(k: Kit) {
  // Single oak door with matching fixed panels, under a tiny triangular head.
  k.box(0, 1.217, 0.029, 1.984, 2.462, 0.131, stained)
  panel(k, 0, 1.092, 0.109, 1.785, 2.172, shadow)
  for (const x of [-0.646, 0, 0.646]) {
    const w = x === 0 ? 0.789 : 0.445
    panel(k, x, 1.061, 0.127, w, 2.096, oak)
    for (const [y, h] of [
      [0.504, 0.666],
      [1.553, 0.955],
    ]) {
      panel(k, x, y, 0.141, w - 0.11, h, stained)
      panel(k, x, y, 0.153, w - 0.153, h - 0.061, '#b98250')
      for (const s of sides) panel(k, x + (s * (w - 0.132)) / 6, y, 0.167, 0.013, h - 0.072, '#805737')
    }
  }
  panel(k, 0, 0.959, 0.173, 0.186, 0.092, '#ead8b3')
  k.box(0.352, 1.309, 0.176, 0.043, 0.326, 0.079, brass)
  k.box(0.915, 1.359, 0.136, 0.086, 0.173, 0.075, coping)
  k.tri([-0.871, 2.194, 0.126], [0.871, 2.194, 0.126], [0, 2.392, 0.126], shadow)
  for (const s of sides) k.box(s * 0.444, 2.298, 0.136, 0.946, 0.046, 0.069, lead, 0, 0, -s * 0.218)
  k.box(0, 2.48, 1.039, 2.154, 0.152, 2.513, cream)
  k.box(0, 2.585, 1.063, 2.188, 0.103, 2.544, lead)
  k.box(0, 2.655, 2.293, 2.217, 0.108, 0.122, coping)
  for (const s of sides) k.box(s * 1.031, 1.211, 0.134, 0.088, 2.481, 0.112, stained)
}

function services(k: Kit, w: number) {
  k.box(0, 1.627, -0.011, w, 3.294, 0.099, stone)
  // OSM service entrances CHRISTS015-A and B flank the obscured window.
  k.box(-0.458, 1.196, 0.047, 4.467, 2.479, 0.104, stained)
  for (const x of [-1.811, 0.85]) {
    panel(k, x, 1.088, 0.118, 1.125, 2.275, shadow)
    panel(k, x, 1.08, 0.137, 1.017, 2.166, '#805a41')
    for (let i = -3; i <= 3; i++) panel(k, x + 0.134 * i, 1.084, 0.153, 0.014, 2.156, '#664534')
    k.box(x + 0.377, 1.041, 0.174, 0.158, 0.035, 0.076, brass)
  }
  panel(k, -0.485, 1.638, 0.117, 1.415, 1.017, 'glass:#525a57')
  panel(k, -0.485, 0.513, 0.117, 1.412, 0.946, stone)
  k.box(-0.485, 1.083, 0.151, 1.498, 0.079, 0.142, stained)
  k.box(-0.978, 2.432, 0.374, 5.345, 0.142, 0.984, stained)
  k.box(-0.978, 2.533, 0.393, 5.395, 0.089, 1.024, lead)
  k.box(1.746, 1.712, 0.09, 0.201, 3.449, 0.236, stone)
}

function gardenWindow(k: Kit, x: number, full: boolean) {
  const low = full ? 0.142 : 0.723,
    h = 2.746 - low,
    y = low + h / 2
  k.box(x, y, 0.032, 1.692, h + 0.27, 0.171, worn)
  panel(k, x, y, 0.129, 1.473, h + 0.064, stained)
  panel(k, x, y, 0.145, 1.302, h - 0.138, 'glass:#586461')
  panel(k, x, y, 0.162, 0.079, h, oak)
  for (const s of sides) panel(k, x + 0.34 * s, y, 0.157, 0.031, h, stained)
  const panes = full ? 5 : 4
  for (let i = 1; i < panes; i++) panel(k, x, low + (h * i) / panes, 0.17, 1.369, 0.038, oak)
  k.box(x, low - 0.093, 0.077, 1.868, 0.161, 0.288, cream)
  k.box(x, 2.842, 0.085, 1.82, 0.143, 0.217, stone)
}

export default {
  id: 'w147487957',
  name: "Christ's College Senior Combination Room entrance",
  view: [366.333, -174.382, 356.572, -179.498, 2.023],
  wall: stock,
  roof: 'metal:#85837e',
  eaves: 3.28,
  roofRise: 0,
  facade(k, { w, x, z }) {
    if (w > 8.9 && w < 9.1) return true // Hall
    k.box(0, 3.301, 0, w + 0.119, 0.119, 0.289, coping)
    k.box(0, 0.158, 0.019, w, 0.397, 0.211, worn)
    if (w > 14) {
      for (const u of [-5.633, -1.163]) gardenWindow(k, u, true)
      for (const u of [2.215, 5.196]) gardenWindow(k, u, false)
      k.box(-3.376, 2.121, 0.041, 1.482, 4.242, 0.275, stock)
      k.box(-3.376, 3.757, -0.312, 1.482, 1.022, 0.784, stock)
      k.box(-3.376, 4.298, -0.297, 1.634, 0.137, 0.948, worn)
      for (const u of [-7.387, 6.854]) k.box(u, 1.578, 0.156, 0.118, 3.142, 0.139, lead)
      // Two shallow rooflights on the garden side of the parapet.
      for (const u of [0.724, 4.457]) {
        k.box(u, 3.372, -3.524, 1.291, 0.184, 1.342, lead)
        k.box(u, 3.509, -3.524, 1.119, 0.118, 1.174, 'glass:#8f9897')
      }
    } else if (w > 8) {
      k.at(-3.364, 0, 0, 0, () => entrance(k))
      for (const u of [-0.297, 2.794]) gardenWindow(k, u, false)
      climber(k, [
        [-1.973, 0.257],
        [-2.181, 0.979],
        [-1.97, 2.07],
        [-1.493, 2.518],
      ])
    } else if (w > 7) services(k, w)
    else if (x < 357 && z > -180) {
      k.box(0, 1.646, -0.011, w, 3.297, 0.149, stone)
      k.box(0, 0.153, 0.039, w, 0.348, 0.178, worn)
    } else {
      k.box(0, 3.129, 0.033, w, 0.235, 0.174, stone)
      k.box(-2.893, 1.613, 0.135, 0.118, 3.249, 0.146, lead)
    }
    return true
  },
} satisfies BuildingDetail
