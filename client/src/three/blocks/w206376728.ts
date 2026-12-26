import type { Kit } from '../kit'
import { yawOf } from '../roadPlan'
import { panel, stroke, trim, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'
import { door, fan, gutter, hip, light, pitch, range, shutters, stack } from './westRoadVillas'

// No. 1 West Road. In the 2007 view the porch had a flat lintel. Use the
// later arch and green door in the March 2022 garden view.
// https://www.cambridge2000.com/cambridge2000/html/2007/P60120435e.html
// https://commons.wikimedia.org/wiki/File:K_Block,_Gonville_%26_Caius,_West_Road,_Cambridge.jpg
const brick = 'stock:#d4c19d',
  coal = '#2b2d33',
  ochre = 'stone:#d0b083'
const lead = 'metal:#899297',
  copper = 'metal:#79a997'
const turn = Math.PI / 2

function dormer(k: Kit, x: number, pair: boolean) {
  const w = pair ? 2.88 : 1.49
  k.box(x, 8.072, -2.97, w, 1.905, 3.1, lead)
  k.box(x, 9.03, -2.95, w + 0.19, 0.118, 3.27, gutter)
  k.at(x, 0, -1.414, 0, () => {
    k.box(0, 8.33, 0, w, 1.36, 0.062, trim)
    for (const dx of pair ? [-0.68, 0.68] : [0]) light(k, dx, 7.78, 8.91, 1.195, 4, 3, 0)
  })
}

// A full-height polygonal bay each side of the verandah, below its own
// shallow lead-ribbed cap. Keep the fronts within the mapped garden line.
function cant(k: Kit, x: number) {
  const peak: Point = [x, 8.14, -1.84]
  const front = (u: number, z: number, v: number, q: number) => {
    const width = Math.hypot(u - v, z - q)
    k.at(x + (u + v) / 2, 0, (z + q) / 2, Math.atan2(z - q, v - u), () => {
      panel(k, 0, 3.12, 0, width, 7.76, brick)
      k.box(0, 6.926, 0, width + 0.065, 0.15, 0.246, gutter)
      k.box(0, 4.239, 0, width + 0.032, 0.08, 0.179, 'stone:#c5b79b')
      light(k, 0, 0.458, 2.94, 1.11, 3, 5, 3)
      light(k, 0, 4.34, 6.31, 1.09, 3, 4, 2)
      for (const [a, b] of [
        [0.45, 2.939],
        [4.331, 6.322],
      ])
        shutters(k, 0, a, b, 0.61, 0.414, coal)
    })
    const a: Point = [x + u, 7, z],
      b: Point = [x + v, 7, q]
    k.tri(a, b, peak, pitch)
    k.tri(a, [a[0] + 0.055, a[1] + 0.043, a[2] + 0.025], peak, lead)
    k.tri(b, peak, [b[0] - 0.055, b[1] + 0.043, b[2] + 0.025], lead)
  }
  front(-2.85, -1.1, -1.08, 0.039)
  front(-1.08, 0.039, 1.08, 0.039)
  front(1.08, 0.039, 2.85, -1.1)
  k.tri([x + 2.85, 7, -1.1], [x, 7, -3.85], peak, pitch)
  k.tri([x, 7, -3.85], [x - 2.85, 7, -1.1], peak, pitch)
}

// Tall sashes flank a blocked light. The two-stage canopy
// projects over the steps and slender diamond-braced iron standards.
function verandah(k: Kit) {
  for (const dx of [-4.885, -1.693, 1.693, 4.885]) {
    light(k, dx, 4.32, 6.29, 1.285, 3, 4, 2)
    shutters(k, dx, 4.311, 6.31, 0.708, 0.566, coal)
  }
  for (const dx of [-5.739, -3.909, -1.24, 2.98, 5.439]) light(k, dx, 0.38, 3.073, 1.29, 3, 5, 3)
  panel(k, 0.875, 1.632, 0.011, 1.36, 2.855, '#968165')
  panel(k, 0.875, 1.619, 0.029, 1.185, 2.738, 'stock:#ddcca9')
  k.box(0, 4.235, 0.049, 13.6, 0.077, 0.185, 'stone:#c5b79b')
  // Raised stone flags below the standards. The nosing is 14 cm beyond
  // the mapped line. Return the darker base course down to the falling lawn.
  k.box(0, -0.186, 0.496, 13.758, 0.925, 1.214, 'stone:#93836c')
  k.box(0, 0.312, 0.552, 13.842, 0.097, 1.376, 'stone:#dbceb3')
  for (let i = -6; i <= 6; i++) panel(k, i * 1.035, 0.314, 1.248, 0.018, 0.091, '#93836c')
  // Low slatted bench against the blocked opening in the 2022 photograph.
  k.at(0.875, 0.36, 0.438, 0, () => {
    const oak = '#896140'
    k.box(0, 0.432, 0, 1.718, 0.067, 0.493, oak)
    k.box(0, 0.873, -0.193, 1.719, 0.094, 0.063, oak)
    for (const side of [-1, 1]) {
      k.box(side * 0.747, 0.461, -0.196, 0.064, 0.914, 0.064, oak)
      k.box(side * 0.747, 0.211, 0.201, 0.064, 0.423, 0.064, oak)
    }
    for (let i = -5; i <= 5; i++) panel(k, i * 0.127, 0.649, -0.18, 0.072, 0.406, oak)
  })
  k.box(0.76, 3.333, 0.682, 12.41, 0.084, 1.41, copper, 0.22)
  k.box(0.76, 3.644, 0.115, 12.41, 0.066, 0.39, copper, 0.96)
  k.box(0.76, 3.177, 1.368, 12.56, 0.105, 0.139, gutter)
  for (let i = 0; i <= 10; i++)
    k.box(-5.4 + i * 1.232, 3.392, 0.682, 0.037, 0.045, 1.418, 'metal:#669b87', 0.22)
  for (const x of [-5.227, -3.051, 0.028, 2.047, 4.243, 6.721]) {
    k.box(x, 0.479, 1.135, 0.285, 0.291, 0.209, gutter)
    k.box(x, 3.146, 1.226, 0.256, 0.128, 0.339, gutter)
    for (const side of [-1, 1]) {
      k.box(x + side * 0.093, 1.791, 1.135, 0.046, 2.78, 0.066, gutter)
      for (let i = 0; i < 6; i++) {
        const bottom = 0.582 + i * 0.42
        stroke(k, x + side * 0.094, bottom, x - side * 0.094, bottom + 0.42, 1.172, 0.028, gutter)
      }
    }
  }
}

function westWing(k: Kit) {
  range(k, -9.7, -7.19, -5.12, 0.85, 6.92, brick)
  const roof = 9.53
  for (const side of [-1, 1]) {
    k.at(-7.41, 0, side > 0 ? 0.85 : -7.19, side > 0 ? 0 : Math.PI, () => {
      k.tri([-2.29, 6.92, 0], [2.29, 6.92, 0], [0, roof, 0], brick)
    })
    k.box(-7.41 + side * 1.163, 8.197, -3.17, 3.566, 0.116, 8.37, pitch, 0, 0, -side * 0.851)
  }
  k.at(-7.41, 0, 0.85, 0, () => {
    for (const s of [-1, 1]) {
      const x = s * 1.053
      light(k, x, 0.161, 2.356, 1.765, 6, 5, 0)
      fan(k, x, 2.34, 0.849, trim)
      k.box(x, 1.275, 0.074, 0.063, 2.22, 0.069, trim)
      k.box(x, 3.247, 0.062, 0.14, 0.241, 0.114, ochre, 0, 0, s * 0.045)
      light(k, 1.49 * s, 4.426, 5.908, 0.7, 2, 4, 2)
    }
    light(k, 0, 4.426, 6.012, 1.214, 4, 4, 2)
    fan(k, 0, 6.003, 0.571, trim)
  })
  range(k, -5.12, -7.46, 0, -1.59, 6.85, brick)
  k.box(-2.56, 6.858, -4.524, 5.28, 0.159, 6.012, lead)
  k.at(-2.56, 0, -1.59, 0, () => {
    for (const x of [-1.662, 0, 1.662]) light(k, x, 4.379, 5.863, x === 0 ? 1.143 : 0.74, 2, 4, 2)
    k.box(0, 1.21, 0.016, 2.471, 2.591, 0.052, '#473c30')
    door(k, 0, 0.116, 1.181, '#29594d')
    fan(k, 0, 2.452, 1.204, ochre, false)
    for (const side of [-1, 1]) {
      k.box(side * 1.202, 1.328, 0.091, 0.227, 2.351, 0.148, ochre)
      k.box(side * 1.202, 2.435, 0.112, 0.421, 0.125, 0.183, ochre)
    }
    k.box(0, 3.661, 0.092, 0.175, 0.388, 0.138, ochre)
  })
  for (const x of [-5.062, -0.478]) stack(k, x, -1.968, 6.6, 10.097, 1, brick)
  stack(k, -4.833, -5.812, 6.52, 9.2, 1, brick)
}

function road(k: Kit) {
  range(k, 17.472, -13.834, 25.11, -11.82, 7, brick)
  range(k, -3.3, -13.89, 6.2, -7.46, 6.929, brick)
  range(k, -11.073, -16.96, -6.935, -7.19, 5.964, brick)
  hip(k, 17.31, -14.003, 25.23, -7.581, 7.006, 9.35)
  hip(k, -3.42, -14.051, 6.314, -7.23, 6.95, 9.22)
  hip(k, -11.25, -17.146, -6.775, -7.092, 6.001, 7.514)
  for (const [x, z, w, bays] of [
    [21.29, -13.834, 7.638, 3],
    [11.83, -11.82, 11.27, 4],
    [1.45, -13.89, 9.501, 3],
    [-9, -16.96, 4.138, 2],
  ]) {
    k.at(x, 0, z, Math.PI, () => {
      const smaller = x < 0
      for (let i = 0; i < bays; i++) {
        const u = ((i + 0.5 - bays / 2) * w) / bays
        if (i === 1 && bays === 4) door(k, u, 0.043, 1.238, '#2d4d44')
        else light(k, u, 0.808, smaller ? 2.59 : 3.028, smaller ? 0.943 : 1.249, 3, 4, 2)
        light(k, u, smaller ? 3.526 : 4.223, smaller ? 5.195 : 6.118, smaller ? 0.95 : 1.193, 3, 4, 2)
      }
      k.box(w / 2 - 0.212, 3.172, 0.041, 0.079, smaller ? 5.681 : 7.35, 0.085, gutter)
    })
  }
  k.at(25.11, 0, -1.1, turn, () => {
    for (const x of [2.33, 5.981, 10.87]) {
      light(k, x, 0.931, 2.9, 1.22, 3, 4, 2)
      light(k, x, 4.29, 6.19, 1.22, 3, 4, 2)
    }
  })
  k.at(-9.7, 0, -7.19, -turn, () => {
    for (const x of [1.293, 3.973, 6.534]) {
      light(k, x, 1.27, 3.005, 1.087, 3, 4, 2)
      light(k, x, 4.43, 5.931, 1.055, 3, 4, 2)
    }
  })
  k.at(-11.073, 0, -16.96, -turn, () => {
    for (const x of [1.641, 4.907, 8.129]) {
      light(k, x, 1.02, 2.63, 1.034, 2, 3, 2)
      light(k, x, 3.59, 5.183, 1.034, 2, 3, 2)
    }
  })
  k.at(-6.935, 0, -7.46, turn, () => {
    door(k, 1.47, 0.264, 0.973, '#43534f')
    for (const x of [4.55, 7.97]) light(k, x, 3.421, 5.156, 0.956, 2, 3, 2)
  })
}

export default {
  id: 'w206376728',
  name: 'K Block garden bays',
  view: [-406.821, 167.691, -410.389, 144.642, 4.264],
  wall: brick,
  roof: pitch,
  eaves: 7,
  roofRise: 3.1,
  mass(k, b) {
    const a = b.points[5]
    k.at(a[0], 0, a[1], yawOf(a, b.points[7]), () => {
      range(k, 0, -11.82, 25.11, -1.1, 7, brick)
      hip(k, -0.17, -11.99, 25.263, -0.9, 7, 10.1)
      for (const x of [2.85, 22.26]) cant(k, x)
      k.at(12.555, 0, -1.1, 0, () => verandah(k))
      for (const x of [7.26, 12.571, 17.303]) dormer(k, x, x !== 12.571)
      for (const x of [5.98, 19.131]) k.box(x, 3.356, -0.986, 0.102, 7.314, 0.096, gutter)
      stack(k, 12.411, -3.32, 8.59, 11.035, 5, brick)
      stack(k, 7.011, -7.409, 8.25, 10.162, 1, brick)
      stack(k, 21.483, -6.435, 8.37, 10.348, 2, brick)
      westWing(k)
      road(k)
    })
    return true
  },
} satisfies BuildingDetail
