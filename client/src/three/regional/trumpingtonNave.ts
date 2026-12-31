import { terrain, type Kit } from '../kit'
import { archLine, foil, light, plate, ribbon, tileSlope, type Pt } from './bodleyMasonry'
import {
  aisle,
  aisleCount,
  arcade,
  banks,
  chapel,
  east,
  half,
  nave,
  stride,
  tower,
  transept,
} from './trumpingtonChurchPlan'
import { eastward, edge, face, honey, iron, lancet, northward, oak, rect } from './trumpingtonStone'

// REACH Ely 2019, pp. 4–7, and the parish's 2026 cross-aisle photograph.
// The box pews face the altar in four groups across the nave. The centre
// and cross passages lead to the east end and outer aisles. The later
// servery, toilets and new entrance are still in the project plan.
const timber = 'weatheredOak:#855934'
const rail = 'weatheredOak:#a37853'
const dark = 'weatheredOak:#463024'
const red = '#912f34'
const brass = 'metal:#d7ab58'
const vault = 'render:#bac9df'
const piers = [transept, 17.61, nave]

function row(k: Kit, xs: number[], high: number, spring: number, apex: number) {
  for (let i = 1; i < xs.length; i++) {
    const l = xs[i - 1],
      r = xs[i],
      x = (l + r) / 2
    const head = lancet(x, r - l - 0.59, 0, spring, apex)
    const outside: Pt[] = [[l, spring], [l, high], [r, high], [r, spring], ...archLine(head)]
    for (const z of [0.246, -0.246]) {
      plate(k, outside, [], z, honey)
      ribbon(k, archLine(head, 0.166), 0.133, z - 0.062, z + 0.062, edge)
    }
    ribbon(k, archLine(head, 0.056), 0.12, -0.362, 0.362, face)
  }
  for (const x of xs) {
    k.cyl(x, spring / 2 - 0.24, 0, 0.274, 0.295, spring + 0.472, face, 8, 0, 0.393)
    for (const s of [-1, 1])
      for (const v of [-1, 1])
        k.cyl(x + 0.197 * s, spring / 2 - 0.24, 0.197 * v, 0.102, 0.115, spring + 0.479, face, 7)
    k.cyl(x, spring - 0.068, 0, 0.413, 0.319, 0.197, edge, 8)
    k.cyl(x, spring + 0.036, 0, 0.428, 0.421, 0.057, face, 8)
    terrain(k, () => k.cyl(x, 0.163, 0, 0.312, 0.402, 0.278, edge, 8))
  }
}

function highRoof(k: Kit) {
  const trusses = [tower + 0.78, ...arcade.slice(1, -1), nave - 0.846]
  for (const s of [-1, 1]) {
    k.at(0, 0, 3.367 * s, 0, () => row(k, arcade, 8.709, 5.918, 8.066))
    k.at(0, 0, 7.19 * s, 0, () => row(k, piers, 7.228, 4.373, 6.71))
    tileSlope(k, [tower, 10.75, s * half], [nave, 10.75, s * half], [nave, 15.78, 0], [tower, 15.78, 0], dark)
    tileSlope(
      k,
      [tower, 7.091, s * aisle],
      [nave, 7.091, s * aisle],
      [nave, 8.626, s * 3.57],
      [tower, 8.626, s * 3.57],
      oak
    )
    tileSlope(
      k,
      [transept, 5.927, s * chapel],
      [nave, 5.927, s * chapel],
      [nave, 7.091, s * aisle],
      [transept, 7.091, s * aisle],
      oak
    )
    for (const x of trusses) {
      k.rod(x, 10.567, s * 3.52, x, 15.49, 0, 0.144, timber, 4)
      k.rod(x, 9.688, s * 3.03, x, 12.971, s * 1.696, 0.139, oak, 5)
      k.rod(x, 7.057, s * aisle, x, 8.546, s * 3.413, 0.122, dark, 4)
    }
    for (let i = 1; i < 30; i++) {
      const x = tower + ((nave - tower) * i) / 30
      k.rod(x, 10.723, 3.62 * s, x, 15.711, 0, 0.071, timber, 4)
      k.rod(x, 7.048, s * aisle, x, 8.564, s * 3.57, 0.062, timber, 4)
    }
  }
  for (const x of trusses) k.box(x, 13.987, 0, 0.19, 0.228, 2.249, timber)
}

// Chancel ceiling photographed by Andrew Roberts, 7 May 2026. The
// diagonal red and gilt ribs run through the central foliate bosses.
function ceiling(k: Kit) {
  const profile: Pt[] = [
    [-3.112, 7.021],
    [-2.617, 7.781],
    [-1.818, 8.907],
    [-0.641, 9.717],
    [0, 9.717],
    [0.641, 9.717],
    [1.818, 8.907],
    [2.617, 7.781],
    [3.112, 7.021],
  ]
  // At the outer springing there is less than 10 cm between the
  // vault and the tiles. A short cornice closes the top of the splay.
  for (const s of [-1, 1]) k.box((nave + east) / 2, 6.691, s * 3.176, east - nave - 0.052, 0.683, 0.167, face)
  const bays = [nave, 26.219, 30.224, east - 0.473]
  for (let i = 1; i < profile.length; i++) {
    const [a, h] = profile[i - 1],
      [b, H] = profile[i]
    tileSlope(k, [nave, h, a], [east, h, a], [east, H, b], [nave, H, b], vault)
    const rib = (x: number, X: number) => {
      k.rod(x, h - 0.031, a, X, H - 0.031, b, 0.057, red, 4)
      k.rod(x, h - 0.089, a, X, H - 0.089, b, 0.029, brass, 4)
    }
    for (let j = 1; j < bays.length; j++) {
      const left = bays[j - 1],
        right = bays[j],
        middle = (left + right) / 2
      const offset = (z: number) => (Math.abs(z) / 3.112) * (middle - left)
      rib(left, left)
      if (j === bays.length - 1) rib(right, right)
      for (const s of [-1, 1]) rib(middle + s * offset(a), middle + s * offset(b))
    }
  }
  k.box((nave + east) / 2, 9.672, 0, east - nave, 0.119, 0.127, red)
  k.box((nave + east) / 2, 9.61, 0, east - nave, 0.046, 0.061, brass)
  for (const [i, x] of bays.entries()) {
    k.cyl(x, 9.59, 0, 0.181, 0.138, 0.183, brass, 8)
    for (const s of [-1, 1]) k.cyl(x, 6.979, s * 3.011, 0.148, 0.084, 0.201, brass, 8)
    if (i) {
      const centre = (x + bays[i - 1]) / 2
      k.cyl(centre, 9.56, 0, 0.272, 0.177, 0.254, '#746536', 8)
      for (let j = 0; j < 7; j++)
        k.cyl(
          centre + 0.174 * Math.sin(j * 0.897),
          9.47,
          0.174 * Math.cos(j * 0.897),
          0.118,
          0.048,
          0.106,
          brass,
          6
        )
    }
  }
}

function gallery(k: Kit) {
  // Organ over the west entrance. The stair enclosure sits to one
  // side, leaving a clear route underneath the turned balustrade.
  k.box(1.92, 1.127, 2, 1.441, 2.823, 1.319, oak)
  k.box(1.273, 2.816, 0, 2.619, 0.27, 4.631, oak)
  for (const s of [-1, 1]) {
    k.box(2.37, 1.17, s * 1.316, 0.202, 3.083, 0.207, timber)
    k.rod(2.37, 2.064, s * 1.312, 2.37, 2.689, s * 0.692, 0.087, timber, 5)
  }
  for (const h of [3.021, 3.824]) k.box(2.539, h, 0, 0.129, 0.142, 4.358, rail)
  for (let i = -12; i <= 12; i++) k.cyl(2.539, 3.437, i * 0.172, 0.051, 0.067, 0.748, timber, 6)
  k.box(0.91, 4.249, 0, 1.18, 2.582, 2.708, timber)
  for (let i = -10; i <= 10; i++) {
    const h = 1.648 - 0.048 * Math.abs(i)
    k.cyl(1.673, 5.18 + h / 2, i * 0.123, 0.052, 0.053, h, 'metal:#a99d8b', 7)
    k.cyl(1.673, 5.034, i * 0.123, 0.052, 0.017, 0.292, 'metal:#afa78f', 7)
  }
  for (const s of [-1, 1]) k.box(1.62, 5.341, s * 1.329, 0.21, 3.371, 0.144, oak)
}

function floor(k: Kit) {
  const surface = (l: number, r: number, a: number, b: number, y: number, t: string) => {
    const uv = rect(l, r, a, b)
    for (const [p, q, u] of [
      [uv[0], uv[3], uv[2]],
      [uv[0], uv[2], uv[1]],
    ])
      k.tri([p[0], y, p[1]], [q[0], y, q[1]], [u[0], y, u[1]], t, [p, q, u])
  }
  surface(-tower - 0.06, tower, -2.812, 2.812, 0.043, 'flags:#b7b3a4')
  surface(tower, transept, -6.941, 6.941, 0.043, 'flags:#d0c3a3')
  surface(transept, nave, -11.079, 11.079, 0.043, 'flags:#d0c3a3')
  surface(nave, east - 0.187, -3.306, 3.306, 0.043, 'flags:#decfb0')
  surface(tower, nave, -0.733, 0.733, 0.058, 'herringbone:#d7c4a1')
  for (const s of [-1, 1]) surface(tower, nave, s * 0.734, s * 0.861, 0.059, iron)
  surface(13.674, 21.388, -10.747, -7.541, 0.058, '#9b4341')
  surface(13.674, 21.388, 7.538, 10.746, 0.058, '#364e7e')
  surface(nave, 30.841, -0.916, 0.916, 0.058, '#a86547')
  surface(nave + 0.042, 30.801, -0.824, 0.824, 0.065, '#785a48')
}

function pew(k: Kit, x: number, z: number, w: number) {
  k.box(x - 0.178, 0.577, z, 0.063, 0.966, w, timber)
  k.box(x - 0.179, 1.036, z, 0.096, 0.067, w + 0.029, rail)
  k.box(x + 0.009, 0.476, z, 0.44, 0.071, w, oak)
  k.box(x + 0.009, 0.536, z, 0.382, 0.078, w - 0.106, red)
  const side = z > 0 ? -1 : 1
  k.box(x, 0.497, z - (side * w) / 2, 0.519, 0.869, 0.077, oak)
  k.at(x, 0, z + (side * w) / 2, side > 0 ? 0 : northward, () => {
    k.box(0, 0.509, 0, 0.564, 0.973, 0.077, oak)
    k.box(0, 1.007, 0, 0.578, 0.067, 0.088, rail)
    // The backs and end panels have a small recessed trefoil.
    plate(k, light(0, 0.394, 0.212, 0.568, 0.829, 0.41), [], 0.041, dark)
    plate(k, light(0, 0.328, 0.242, 0.564, 0.769, 0.41), [], 0.046, timber)
  })
}

function furnishings(k: Kit) {
  for (const [x, n] of banks)
    for (const s of [-1, 1]) {
      for (let i = 0; i < n; i++) pew(k, x + i * stride, s * 1.903, 2.117)
      for (let i = 0; i < aisleCount(n, s); i++) pew(k, x + i * stride, s * 5.85, 1.634)
    }
  // Octagonal font, pulpit and lectern.
  k.cyl(4.759, 0.219, 5.82, 0.307, 0.453, 0.316, face, 8)
  k.cyl(4.759, 0.552, 5.82, 0.244, 0.265, 0.513, edge, 8)
  k.cyl(4.759, 0.928, 5.82, 0.451, 0.295, 0.396, face, 8)
  k.cyl(4.759, 1.131, 5.82, 0.312, 0.319, 0.027, edge, 8)
  k.cyl(20.75, 0.625, -2.26, 0.446, 0.327, 1.043, oak, 8)
  k.cyl(20.75, 1.49, -2.26, 0.683, 0.602, 0.945, timber, 8)
  k.cyl(20.75, 1.984, -2.26, 0.717, 0.697, 0.1, rail, 8)
  k.cyl(20.75, 1.086, -2.26, 0.65, 0.625, 0.087, dark, 8)
  for (let i = 0; i < 8; i++) {
    k.at(20.75, 0, -2.26, ((i + 0.5) * Math.PI) / 4, () => {
      plate(k, light(0, 0.409, 1.159, 1.587, 1.849), [], 0.632, dark)
      plate(k, light(0, 0.354, 1.222, 1.592, 1.766), [], 0.639, oak)
    })
  }
  k.box(20.269, 2.143, -2.26, 0.458, 0.079, 0.688, rail, 0, 0, 0.237)
  k.box(20.054, 1.887, -2.26, 0.029, 0.531, 0.491, '#394269')
  k.box(20.031, 1.898, -2.26, 0.023, 0.291, 0.029, brass)
  k.box(20.031, 1.962, -2.26, 0.028, 0.025, 0.209, brass)
  k.cyl(20.979, 0.727, 1.95, 0.167, 0.212, 1.269, timber, 8)
  k.box(20.979, 1.394, 1.95, 0.533, 0.091, 0.664, rail, 0, 0, 0.183)
  k.box(21.255, 1.083, 1.95, 0.019, 0.636, 0.581, '#46643e')
  // Canopied tomb and chairs beside the Pemberton chapel.
  k.box(19.78, 0.487, -7.19, 2.854, 0.87, 1.219, face)
  k.box(19.78, 0.963, -7.19, 2.986, 0.132, 1.319, edge)
  k.box(19.78, 1.054, -7.19, 2.673, 0.071, 0.831, brass)
  for (const s of [-1, 1]) {
    k.box(19.78 + s * 1.392, 1.973, -7.19, 0.197, 2.036, 0.86, face)
    for (const u of [1.97, 2.17, 2.34]) {
      k.rod(19.78 + s * 1.39, u + 0.714, -7.19, 19.78 + s * 0.49, u + 1.487, -7.19, 0.138, edge, 5)
      k.rod(19.78 + s * 0.49, u + 1.487, -7.19, 19.78, u + 2.322, -7.19, 0.138, face, 5)
    }
  }
  for (let j = 0; j < 7; j++) {
    const x = 14.5 + j * 0.58
    k.box(x, 0.331, -10.141, 0.45, 0.538, 0.409, oak)
    k.box(x, 0.814, -10.337, 0.459, 0.532, 0.061, timber)
  }
}

function sanctuary(k: Kit) {
  for (const s of [-1, 1]) {
    // The surviving ends of the rood screen have alternating scarlet
    // and blue fields enclosed by gilded cusps.
    k.at(22.11, 0, s * 1.63, -eastward, () => {
      k.box(0, 0.859, 0, 1.546, 1.622, 0.214, timber)
      for (let i = 0; i < 4; i++) {
        const u = (i - 1.5) * 0.372
        plate(k, light(u, 0.351, 0.23, 1.224, 1.529), [], 0.119, brass)
        plate(k, light(u, 0.307, 0.244, 1.216, 1.496), [], 0.134, i % 2 ? red : '#343747')
        for (const h of [0.493, 0.884, 1.279]) plate(k, foil(u, h, 0.046), [], 0.148, brass)
      }
      k.box(0, 1.663, 0, 1.639, 0.105, 0.287, rail)
    })
    k.box(25.8, 0.611, s * 2.078, 6.28, 1.132, 1.266, oak)
    k.box(25.8, 1.194, s * 2.617, 6.283, 0.503, 0.161, timber)
    k.box(25.8, 1.194, s * 1.697, 6.183, 0.064, 0.529, red)
    for (let i = 0; i < 7; i++) {
      const x = 22.721 + i * 1.026
      k.box(x, 1.134, s * 2.038, 0.093, 0.624, 1.093, rail)
      k.box(x, 0.709, s * 1.424, 0.088, 1.103, 0.096, timber)
    }
    k.box(31.47, 0.812, s * 1.87, 0.114, 0.079, 2.435, timber)
    for (let i = 0; i < 12; i++) k.cyl(31.47, 0.451, s * (0.709 + 0.209 * i), 0.022, 0.031, 0.706, iron, 5)
  }
  k.box(33.13, 0.612, 0, 1.172, 1.128, 3.064, oak)
  k.box(33.13, 1.213, 0, 1.24, 0.071, 3.131, '#ebe3d1')
  k.box(32.538, 0.655, 0, 0.047, 0.98, 3.019, '#32614b')
  k.box(32.496, 0.683, 0, 0.022, 0.531, 0.041, brass)
  k.box(32.496, 0.799, 0, 0.022, 0.053, 0.337, brass)
  k.box(33.64, 1.592, 0, 0.071, 0.713, 0.061, brass)
  k.box(33.64, 1.741, 0, 0.064, 0.069, 0.421, brass)
  for (const s of [-1, 1])
    for (const d of [0.84, 1.161]) {
      k.cyl(33.556, 1.403, s * d, 0.043, 0.071, 0.353, brass, 7)
      k.cyl(33.556, 1.754, s * d, 0.028, 0.03, 0.351, '#fff2d5', 6)
    }
}

export function trumpingtonInterior(k: Kit) {
  highRoof(k)
  ceiling(k)
  gallery(k)
  terrain(k, () => {
    floor(k)
    furnishings(k)
    sanctuary(k)
  })
}
