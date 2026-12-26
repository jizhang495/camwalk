import type { Kit } from '../kit'
import { yawOf } from '../roadPlan'
import { panel, stroke, trim, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'
import { door, gutter, hip, light, pitch, range, shutters, stack } from './westRoadVillas'

// Newnham Cottage. Historic England 1068629 distinguishes the original
// garden front from the two later north ranges and the covered way.
// https://www.cambridge2000.com/cambridge2000/html/0004/P4070621.html
// https://commons.wikimedia.org/wiki/File:Newnham_Cottage,_Gonville_%26_Caius,_Queen%27s_Road,_Cambridge.jpg
// https://commons.wikimedia.org/wiki/File:Newnham_Cottage,_Queen%27s_Road,_Cambridge.jpg
const stock = 'stock:#d6c9aa',
  older = 'stock:#bcb096',
  blue = '#436586'
const iron = 'metal:#3f4142'
const turn = Math.PI / 2

// The glass half-cone fans out over five iron standards. Keep the feet of
// the standards in the depth of the recessed bow on the south face.
function verandah(k: Kit) {
  const peak: Point = [0, 4.018, -0.91]
  const rim = (n: number): Point => [
    4.501 * Math.sin((n * Math.PI) / 16),
    2.736,
    -1.249 + 1.439 * Math.cos((n * Math.PI) / 16),
  ]
  for (let i = -8; i <= 8; i++) {
    const [x, y, z] = rim(i)
    if (i < 8) {
      const [u, b, q] = rim(i + 1)
      k.tri([x, y, z], [u, b, q], peak, 'glass:#aaa794')
      k.at((x + u) / 2, y, (z + q) / 2, Math.atan2(z - q, u - x), () => {
        const w = Math.hypot(x - u, z - q)
        k.box(0, -0.031, 0, w + 0.024, 0.073, 0.075, iron)
        k.box(0, -0.205, 0, w + 0.024, 0.034, 0.042, iron)
        stroke(k, -w / 2, -0.21, w / 2, -0.055, 0.018, 0.024, iron)
        stroke(k, -w / 2, -0.055, w / 2, -0.21, 0.018, 0.024, iron)
      })
    }
    const run = Math.hypot(x, z - peak[2])
    k.at(x / 2, (y + peak[1]) / 2, (z + peak[2]) / 2, Math.atan2(x, z - peak[2]), () => {
      k.box(0, 0, 0, 0.032, 0.039, Math.hypot(run, peak[1] - y), iron, Math.atan2(peak[1] - y, run))
    })
    if (i % 4 !== 0) continue
    k.at(x, 0, z, (i * Math.PI) / 20, () => {
      for (const sign of [-1, 1]) {
        k.box(0.126 * sign, 1.367, 0, 0.033, 2.674, 0.041, iron)
        stroke(k, 0.124 * sign, 2.113, 0.499 * sign, 2.519, 0, 0.044, iron)
      }
      for (let n = 0; n < 7; n++) {
        const y = 0.168 + n * 0.326
        for (const sign of [-1, 1]) {
          stroke(k, 0, y, 0.122 * sign, y + 0.163, 0.012, 0.032, iron)
          stroke(k, 0.122 * sign, y + 0.163, 0, y + 0.326, 0.012, 0.032, iron)
        }
      }
    })
  }
}

function garden(k: Kit) {
  for (const x of [3.079, 18.721]) {
    range(k, x - 3.079, -1.42, x + 3.079, 0, 5.7, stock)
    light(k, x, 0.234, 2.738, 1.423, 2, 3, 2)
    shutters(k, x, 0.23, 2.754, 0.757, 0.661, blue)
    light(k, x, 4.114, 5.249, 1.409, 2, 1, 0)
    shutters(k, x, 4.106, 5.258, 0.749, 0.674, blue)
  }
  // Three French windows in a shallow bow. Above, a pair of shorter sashes.
  const bow = (x: number, z: number, u: number, v: number, upper: boolean) => {
    const w = Math.hypot(x - u, z - v)
    k.at((x + u) / 2, 0, (z + v) / 2, Math.atan2(z - v, u - x), () => {
      panel(k, 0, 2.47, 0, w, 6.46, stock)
      light(k, 0, 0.214, 2.742, 1.312, 2, 3, 2)
      if (upper) {
        light(k, 0, 4.107, 5.237, 1.335, 2, 1, 0)
        shutters(k, 0, 4.104, 5.245, 0.716, 0.611, blue)
      }
    })
  }
  bow(6.158, -1.419, 9.333, -0.86, true)
  bow(9.333, -0.86, 12.467, -0.86, false)
  bow(12.467, -0.86, 15.642, -1.419, true)
  // The stone threshold carries the ironwork and the three French windows.
  k.box(10.9, -0.183, -0.603, 9.497, 0.792, 1.653, 'stone:#c2b196')
  k.at(10.9, 0, 0, 0, () => verandah(k))
  for (const x of [6.207, 15.593]) k.box(x, 2.751, -0.061, 0.082, 5.617, 0.082, gutter)
  hip(k, -0.215, -8.294, 22.006, 0.217, 5.7, 7.8)
  stack(k, 0.563, -3.263, 5.626, 8.082, 2, stock)
  stack(k, 7.511, -5.369, 7.025, 7.976, 2, stock)
  stack(k, 15.941, -5.47, 7.034, 8.022, 3, stock)
}

function pointed(k: Kit, x: number) {
  const h = 1.969,
    r = 0.488
  light(k, x, 0.706, h, r * 2, 2, 2, 1)
  const top: Point = [x, h + 0.594, 0.059]
  for (const side of [-1, 1]) {
    const a: Point = [x + side * r, h, 0.059],
      b: Point = [x + side * r * 0.703, h + 0.35, 0.059]
    const centre: Point = [x, h, 0.059]
    if (side === 1) {
      k.tri(centre, a, b, 'glass:#3b4756')
      k.tri(centre, b, top, 'glass:#3b4756')
    } else {
      k.tri(a, centre, b, 'glass:#3b4756')
      k.tri(b, centre, top, 'glass:#3b4756')
    }
    stroke(k, a[0], h, b[0], b[1], 0.072, 0.087, trim)
    stroke(k, b[0], b[1], x, top[1], 0.072, 0.087, trim)
    stroke(k, x, h, b[0], b[1], 0.077, 0.043, trim)
  }
}

function west(k: Kit) {
  range(k, -2.105, -8.989, 0, -4.524, 5.443, older)
  hip(k, -2.27, -9.14, 2.691, -4.36, 5.45, 6.539)
  stack(k, -0.798, -6.923, 5.926, 7.39, 1, stock)
  k.at(-1.057, 0, -4.524, 0, () => {
    pointed(k, 0)
    light(k, 0, 3.997, 5.041, 1.035, 2, 1, 0)
    shutters(k, 0, 3.99, 5.045, 0.546, 0.415, blue)
  })
  k.at(-2.105, 0, -8.989, -turn, () => {
    pointed(k, 3.201)
    door(k, 1.152, 0.415, 0.91, '#414d54')
    for (const x of [1.125, 3.223]) light(k, x, 3.926, 4.98, 1.03, 2, 1, 0)
  })
  range(k, -1.069, -12.188, 9.303, -8.12, 5.493, older)
  range(k, -0.731, -21.62, 5.941, -12.188, 5.446, older)
  range(k, -1.749, -15.974, -0.731, -12.188, 3.219, older)
  range(k, 9.303, -9.627, 11.542, -8.12, 4.515, stock)
  hip(k, -1.253, -12.366, 9.433, -7.886, 5.501, 6.64)
  hip(k, -0.885, -21.827, 6.116, -11.389, 5.487, 7.193)
  hip(k, -1.902, -16.077, -0.267, -12.032, 3.223, 3.872)
  stack(k, 1.361, -13.815, 6.09, 7.883, 2, older)
  k.at(5.941, 0, -21.62, Math.PI, () => {
    for (const x of [1.204, 3.341, 5.482]) {
      light(k, x, 3.667, 4.973, 1.051, 2, 2, 1)
      if (x === 3.341) door(k, x, 0.176, 0.932, '#514d42')
      else light(k, x, 0.983, 2.507, 1.101, 2, 3, 2)
    }
  })
  k.at(-0.731, 0, -21.62, -turn, () => {
    for (const x of [1.421, 4.329, 7.968]) light(k, x, 3.781, 5.143, 1.135, 2, 2, 1)
    light(k, 2.301, 1.267, 2.686, 1.451, 3, 3, 2)
  })
  k.at(-1.749, 0, -15.974, -turn, () => light(k, 1.886, 1.305, 2.652, 1.815, 3, 3, 2))
  k.at(5.941, 0, -12.188, turn, () => {
    for (const x of [1.475, 4.948, 7.966]) light(k, x, 3.622, 4.996, 1.068, 2, 2, 1)
    light(k, 5.161, 1.258, 2.577, 1.254, 2, 3, 2)
  })
  k.at(9.303, 0, -12.188, Math.PI, () => light(k, 1.579, 1.369, 2.609, 1.407, 3, 2, 1))
  // The college plan takes the entrance into the recess between the two
  // north wings. The short canopy stops well above the walking line.
  k.at(10.421, 0, -9.627, Math.PI, () => {
    door(k, 0, 0.069, 1.169, '#425150')
    light(k, 0, 2.411, 2.997, 1.247, 3, 1, 0)
    k.box(0, 3.151, 0.329, 2.115, 0.109, 0.848, 'metal:#7b8784', 0.235)
    k.box(0, 4.505, -0.706, 2.262, 0.104, 1.67, gutter)
  })
}

function east(k: Kit) {
  // The white iron balcony and passage are partly hidden from Queen's
  // Road. The upper room steps back behind the parapet.
  range(k, 21.8, -8.12, 24.767, -4.05, 2.821, 'paintedStock:#d9d6c9')
  range(k, 21.8, -7.844, 23.429, -4.15, 5.264, older)
  hip(k, 20.822, -8.016, 23.618, -3.997, 5.301, 6.107)
  k.box(23.284, 2.838, -6.085, 3.083, 0.112, 4.186, gutter)
  k.at(22.613, 0, -4.15, 0, () => {
    light(k, 0, 3.914, 4.92, 0.934, 2, 1, 0)
    shutters(k, 0, 3.898, 4.931, 0.513, 0.264, blue)
  })
  k.at(23.429, 0, -6.191, turn, () => light(k, 0, 3.029, 4.879, 1.128, 2, 2, 1))
  k.at(24.767, 0, -4.05, turn, () => {
    light(k, 3.131, 1.113, 2.059, 1.176, 2, 2, 1)
    k.box(2.046, 3.38, 0, 4.177, 0.055, 0.075, trim)
    for (let n = 0; n <= 21; n++) k.box(n * 0.194, 3.143, 0, 0.023, 0.546, 0.032, trim)
  })
  for (const side of [-1, 1]) {
    const z = side > 0 ? -4.05 : -8.12
    k.box(23.667, 3.38, z, 2.222, 0.055, 0.075, trim)
    for (let n = 0; n < 11; n++) k.box(22.644 + n * 0.194, 3.143, z, 0.025, 0.546, 0.032, trim)
  }
  k.at(24.767, 0, -8.12, Math.PI, () => door(k, 2.086, -0.264, 1.067, '#435957'))
  range(k, 11.543, -11.135, 20.006, -8.12, 5.575, stock)
  hip(k, 11.379, -11.314, 20.194, -6.399, 5.61, 6.98)
  k.at(20.006, 0, -8.12, turn, () => {
    light(k, 1.601, 3.891, 5.04, 1.206, 2, 1, 0)
    light(k, 1.858, 0.928, 2.397, 1.121, 2, 3, 2)
    k.box(2.872, 2.525, 0.084, 0.083, 5.94, 0.083, gutter)
  })
  // Lower cross wing, three distinct openings in the garden drive side.
  range(k, 11.692, -19.319, 20.028, -11.135, 3.338, older)
  for (const side of [-1, 1]) {
    k.at(15.86, 0, side > 0 ? -11.135 : -19.319, side > 0 ? 0 : Math.PI, () => {
      k.tri([-4.168, 3.338, 0], [4.168, 3.338, 0], [0, 5.427, 0], older)
    })
    k.box(15.86 + side * 2.139, 4.338, -15.227, 4.829, 0.132, 8.53, pitch, 0, 0, -side * 0.467)
  }
  k.box(15.86, 5.461, -15.227, 0.146, 0.097, 8.579, gutter)
  k.at(20.028, 0, -11.135, turn, () => {
    light(k, 1.835, 1.266, 2.713, 1.77, 3, 3, 2)
    light(k, 3.909, 0.754, 2.098, 0.489, 1, 1, 0)
    light(k, 6.124, 0.832, 1.981, 1.191, 2, 3, 2)
  })
  k.at(20.028, 0, -19.319, Math.PI, () => {
    light(k, 1.996, 0.911, 2.293, 1.44, 3, 3, 2)
    light(k, 6.331, 1.081, 2.531, 1.187, 2, 3, 2)
  })
  k.at(11.692, 0, -19.319, -turn, () => {
    door(k, 5.855, -0.123, 1.107, '#3a4c4e')
    light(k, 2.655, 1.281, 2.562, 1.719, 3, 2, 1)
  })
  stack(k, 18.561, -15.235, 3.681, 6.263, 1, older)
}

export default {
  id: 'w137040684',
  name: 'Newnham Cottage verandah',
  view: [-382.353, 227.985, -385.36, 210.076, 2.921],
  wall: stock,
  roof: pitch,
  eaves: 5.7,
  roofRise: 2.1,
  mass(k, b) {
    const a = b.points[12]
    k.at(a[0], 0, a[1], yawOf(a, b.points[11]), () => {
      range(k, 0, -8.12, 21.8, -1.42, 5.7, stock)
      garden(k)
      east(k)
      west(k)
    })
    return true
  },
} satisfies BuildingDetail
