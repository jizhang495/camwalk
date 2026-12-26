import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { yawOf } from '../roadPlan'
import { panel } from '../wallPanel'
import { slateHip } from './greenYards'
import type { BuildingDetail } from './types'

const stock = 'stock:#d5c6a7'
const rubbed = 'brick:#b67a59'
const felt = 'plaster:#98958e'
const zinc = 'metal:#aaaea9'
const iron = 'enamel:#36383a'
const deck = 5.1

// Three closed pointed openings on the high west face, behind Market Hill.
// The brick borders are narrow rings round the heads, not triangular lintels.
function pointed(k: Kit, x: number) {
  const spring = 8.727
  const fill = 'plaster:#a29b90'
  panel(k, x, spring - 0.532, 0.027, 1.175, 1.066, fill)
  k.box(x, 7.654, 0.058, 1.34, 0.081, 0.144, 'stone:#baaf93')
  for (const s of [-1, 1]) {
    let u = x + s * 0.587
    let v = spring
    for (let i = 1; i <= 5; i++) {
      const t = i / 5
      const a = x + s * 0.587 * (1 - t * t)
      const b = spring + 0.702 * t * (1.35 - 0.35 * t)
      const base: [number, number, number] = [x, spring, 0.027]
      if (s === 1) k.tri(base, [u, v, 0.027], [a, b, 0.027], fill)
      else k.tri(base, [a, b, 0.027], [u, v, 0.027], fill)
      k.box(
        (u + a) / 2,
        (v + b) / 2,
        0.029,
        Math.hypot(u - a, v - b) + 0.054,
        0.117,
        0.09,
        rubbed,
        0,
        0,
        Math.atan2(b - v, a - u)
      )
      u = a
      v = b
    }
  }
}

function escape(k: Kit) {
  k.box(-2.253, 7.033, 0.572, 1.384, 0.118, 1.124, iron)
  k.box(-2.253, 7.993, 1.111, 1.39, 0.052, 0.053, iron)
  for (let i = 0; i <= 5; i++) k.box(-2.924 + i * 0.267, 7.532, 1.111, 0.035, 0.947, 0.035, iron)
  for (const z of [0.102, 1.075]) {
    k.box(-2.829, 6.097, z, 0.073, 1.998, 0.074, iron)
    k.rod(-1.586, 7.008, z, 1.549, deck, z, 0.073, iron, 6)
    k.rod(-1.586, 7.995, z, 1.549, 6.091, z, 0.029, iron, 6)
  }
  for (let i = 0; i < 11; i++) {
    const x = -1.437 + i * 0.283
    const y = 6.962 - i * 0.17
    k.box(x, y, 0.588, 0.293, 0.051, 1.05, iron)
    if (i % 2 === 0) k.box(x, y + 0.471, 1.075, 0.035, 0.952, 0.036, iron)
  }
}

// The Gault brick block stands above a broad, low flat deck. The pitched
// roof, chimneys, blocked lights and external stair show in the 2024 aerial.
function upperBlock(k: Kit) {
  k.box(0, 7.452, -3.13, 12.36, 4.796, 6.26, stock)
  k.box(0, 9.8, -3.13, 12.568, 0.131, 6.446, iron)
  k.at(0, 9.85, 0, 0, () => {
    slateHip(
      k,
      [
        [-6.284, 0.118],
        [6.284, 0.118],
        [6.284, -6.431],
        [-6.284, -6.431],
      ],
      [-3.075, -3.131],
      [3.075, -3.131],
      1.35,
      'slate:#958c7f'
    )
  })
  for (const [x, z, height] of [
    [-1.52, -5.93, 11.986],
    [-1.147, -0.283, 10.923],
    [4.706, -5.87, 11.186],
  ]) {
    k.box(x, (height + 9.65) / 2, z, 0.636, height - 9.65, 0.47, stock)
    k.box(x, height, z, 0.734, 0.166, 0.553, 'stock:#c6af88')
    for (const dx of height > 11.5 ? [-0.148, 0.148] : [0]) {
      k.cyl(x + dx, height + 0.359, z, 0.103, 0.12, 0.586, '#a85436', 8)
    }
  }
  for (const x of [0.13, 1.897, 3.67]) pointed(k, x)
  for (const x of [-4.467, -2.253]) {
    const h = x < -3 ? 1.662 : 2.241
    k.box(x, 9.222 - h / 2, 0.026, 1.073, h, 0.062, x < -3 ? 'plaster:#aa9c8a' : 'enamel:#dedbd2')
    k.box(x, 9.282, 0.029, 1.202, 0.154, 0.083, rubbed)
  }
  for (const x of [-4.467, -2.253, 2.594, 4.681]) {
    k.box(x, 5.966, 0.026, 1.106, 1.75, 0.056, '#897661')
    for (const dx of [-0.254, 0.254]) panel(k, x + dx, 5.961, 0.066, 0.465, 1.648, '#b49879')
    k.box(x, 6.93, 0.055, 1.34, 0.181, 0.128, 'stock:#bca786')
  }
  for (const x of [1.014, 5.698]) k.cyl(x, 7.435, 0.127, 0.061, 0.061, 4.706, iron, 8)
  escape(k)
}

function plant(k: Kit, x: number, y: number, z: number) {
  k.box(x, y + 0.474, z, 1.177, 0.924, 0.692, 'enamel:#c2c4bc')
  k.cyl(x, y + 0.474, z + 0.36, 0.341, 0.341, 0.045, 'metal:#4a5353', 12, Math.PI / 2)
  for (let i = -2; i <= 2; i++) k.box(x, y + 0.475 + i * 0.134, z + 0.393, 0.732, 0.031, 0.029, zinc)
}

function guard(k: Kit, x: number, y: number, z: number, length: number) {
  for (const dy of [0.533, 1.046]) k.box(x, y + dy, z, length, 0.042, 0.042, zinc)
  const n = Math.ceil(length / 1.74)
  for (let i = 0; i <= n; i++) k.box(x + (i / n - 0.5) * length, y + 0.525, z, 0.048, 1.058, 0.048, zinc)
}

// The service range steps down twice towards Petty Cury. Carry the higher
// deck right out to both kinks in the mapped boundary against Boots.
function eastDeck(k: Kit, points: Vec2[]) {
  const rim: Vec2[] = [
    points[0],
    points[1],
    [181.32, -167.757],
    [184.516, -154.816],
    [190.802, -156.368],
    ...points.slice(15),
  ]
  for (const [i, a] of rim.entries()) {
    const b = rim[(i + 1) % rim.length]
    const w = Math.hypot(b[0] - a[0], b[1] - a[1])
    k.tri([185.941, 7.04, -161.224], [a[0], 7.04, a[1]], [b[0], 7.04, b[1]], felt)
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
      k.box(0, 6.044, -0.099, w + 0.036, 2.022, 0.199, 'stock:#e0cfac')
      k.box(0, 7.057, -0.054, w + 0.09, 0.117, 0.258, zinc)
    })
  }
}

function grille(k: Kit, x: number, y: number, w: number) {
  k.box(x, y, 0.051, w + 0.109, 0.88, 0.117, iron)
  for (let i = -3; i <= 3; i++) k.box(x, y + i * 0.103, 0.123, w, 0.061, 0.088, 'metal:#868b81', 0.378)
  k.box(x, y + 0.476, 0.045, w + 0.376, 0.114, 0.155, 'stone:#c2b59d')
}

function serviceDoor(k: Kit, x: number, double: boolean) {
  const w = double ? 1.976 : 1.065
  const paint = double ? 'enamel:#50605c' : 'enamel:#575957'
  k.box(x, 1.161, 0.037, w + 0.247, 2.326, 0.132, '#3b3a35')
  for (const side of double ? [-1, 1] : [0]) {
    const u = x + (side * w) / 4
    const width = double ? w / 2 - 0.027 : w
    k.box(u, 1.125, 0.112, width, 2.217, 0.076, paint)
    panel(k, u, 0.155, 0.16, width - 0.079, 0.218, 'metal:#93928a')
    k.box(u - (side || 1) * 0.372, 1.016, 0.178, 0.066, 0.364, 0.046, zinc)
    for (const y of [0.356, 1.824])
      k.box(u + (side || 1) * (width / 2 - 0.026), y, 0.153, 0.083, 0.124, 0.048, iron)
  }
  k.box(x, 2.437, 0.063, w + 0.611, 0.214, 0.197, 'stone:#dcceb2')
  k.box(x, 2.768, 0.076, 0.457, 0.175, 0.171, iron)
  panel(k, x, 2.754, 0.168, 0.385, 0.104, '#eee6c9')
}

export default {
  id: 'w1211951055',
  name: 'Petty Cury service court',
  view: [193.243, -157.081, 191.528, -154.15, 2.295],
  wall: stock,
  eaves: deck,
  roof: felt,
  roofRise: 0,
  facade(k, { x, w, z }) {
    // Only the narrow eastern dogleg is clear of adjoining shops.
    if (x < 186 || z > -150) return true
    k.box(0, 0.232, 0.019, w, 0.501, 0.073, 'brick:#976951')
    k.box(0, 0.497, 0.027, w, 0.084, 0.106, 'stone:#aca18e')
    k.box(0, 4.994, 0.012, w, 0.178, 0.124, 'stone:#c4b695')
    if (w > 8) {
      serviceDoor(k, -0.249, true)
      grille(k, 2.816, 2.224, 1.327)
      grille(k, -3.058, 3.371, 1.819)
      k.box(-3.059, 1.27, 0.089, 1.392, 1.091, 0.172, 'metal:#85877e')
      for (const dx of [-0.335, 0.335]) panel(k, -3.059 + dx, 1.276, 0.183, 0.643, 1.01, 'enamel:#b9b6a7')
      k.box(-1.114, 5.085, 0.043, 6.905, 0.117, 0.191, zinc)
    } else if (z < -165) {
      serviceDoor(k, 0.852, false)
      grille(k, -1.208, 1.904, 1.114)
      grille(k, -1.208, 4.198, 1.114)
    } else if (w > 3) {
      grille(k, 0.172, 3.707, 1.53)
    } else {
      k.box(-0.329, 1.369, 0.071, 0.417, 0.544, 0.149, zinc)
      k.box(-0.329, 2.941, 0.081, 0.068, 2.598, 0.08, iron)
    }
    if (w > 4) {
      const dx = -w / 2 + 0.23
      k.cyl(dx, 2.518, 0.134, 0.056, 0.056, 5.048, iron, 8)
      for (const y of [0.324, 2.894, 4.767]) k.box(dx, y, 0.092, 0.164, 0.079, 0.186, iron)
    }
    return true
  },
  extra(k, { points }) {
    eastDeck(k, points)
    const origin = points[1]
    k.at(origin[0], 0, origin[1], yawOf(origin, points[2]), () => {
      k.at(23.48, 0, -7.55, Math.PI / 2, () => upperBlock(k))
      k.box(7.858, 5.696, -5.927, 6.136, 1.313, 11.79, 'plaster:#d8d3c3')
      k.box(7.858, 6.352, -5.927, 6.246, 0.123, 11.852, zinc)
      k.box(3.439, 7.581, -10.106, 1.713, 1.137, 5.652, 'plaster:#d4cec1')
      k.box(3.439, 8.181, -10.106, 1.84, 0.078, 5.739, zinc)
      for (const x of [25.77, 27.66, 29.55, 31.44]) plant(k, x, deck, -12.19)
      for (const x of [6.28, 8.27]) plant(k, x, 6.411, -7.643)
      guard(k, 29.067, deck, -10.822, 9.343)
      guard(k, 7.878, 6.413, -11.608, 5.891)
      guard(k, 1.693, 7.046, -13.045, 5.58)
    })
  },
} satisfies BuildingDetail
