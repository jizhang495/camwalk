import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { table } from '../regional/girtonReading'
import { counter } from './displayJoinery'
import { lounge } from './scienceParkNorthParts'
import { charcoal, clear, ribbon, silver } from './scienceParkOfficeParts'
import { glazing } from './trinityCentreParts'

const rise = 3.382,
  bay = 6.085,
  screen = 4.056,
  crown = 13.264
const cream = 'matte:#f4eee5',
  oak = 'wood:#dca86d',
  slab = 'castConcrete:#d5cebf',
  grey = 'metal:#71706c'
const bands = ['matte:#ffb300', 'matte:#a9da29', 'matte:#f23e92']

// The wall at the far end and the two rows of posts give the
// floor spacing in the full-height photograph of the shared hall.
function gallery(k: Kit, w: number, i: number) {
  const y = rise * (i + 1),
    h = 0.735 - 0.046 * i
  k.box(w / 2, y - 0.181, -1.43, w, 0.362, 2.816, cream)
  k.box(w / 2, y - h / 2, -0.026, w, h, 0.081, bands[i])
  k.box(w / 2, y - 0.042, 0.003, w, 0.152, 0.127, silver)
  panel(k, w / 2, y + 0.516, -0.061, w, 1.032, clear)
  k.box(w / 2, y + 1.041, -0.06, w, 0.074, 0.09, oak)
  const n = Math.ceil(w / 1.434)
  for (let j = 0; j <= n; j++) {
    const x = (w * j) / n
    k.box(x, y + 0.515, -0.067, 0.021, 1.024, 0.027, silver)
    k.box(x, y + 0.067, -0.055, 0.063, 0.161, 0.055, silver)
  }
}

function bridge(k: Kit) {
  const w = 5.77,
    low = 2 * rise
  k.box(w / 2, low - 0.174, 0.163, w, 0.348, 1.554, slab)
  k.box(w / 2, crown - 0.172, 0.163, w, 0.344, 1.554, cream)
  k.box(w / 2, low - 0.148, 0.934, w, 0.453, 0.114, oak)
  k.at(0, low, 0.945, 0, () => glazing(k, w, crown - low - 0.213, 6, clear, oak))
  k.at(w, low, 0.945, Math.PI / 2, () => glazing(k, 1.548, crown - low - 0.213, 2, clear, oak))
  for (const base of [low, rise * 3]) {
    k.at(0, 0, -0.54, 0, () => ribbon(k, 0.044, w - 0.044, base + 0.106, base + 2.941, 5, oak))
    panel(k, w / 2, base + 0.674, 0.929, w, 1.238, 'metal:#b9d4d9')
    k.box(w / 2, base + 2.68, 0.969, w, 0.082, 0.136, oak)
  }
  for (const y of [low + 0.812, 3 * rise, crown - 0.467]) {
    k.box(w / 2, y, 0.962, w, 0.128, 0.162, oak)
    k.box(w + 0.02, y, 0.169, 0.158, 0.126, 1.554, oak)
  }
}

function plant(k: Kit, x: number, y: number, z: number, h: number, pot: string) {
  k.cyl(x, y + 0.168 * h, z, 0.139 * h, 0.097 * h, 0.336 * h, pot, 9)
  k.cyl(x, y + 0.555 * h, z, 0.015 * h, 0.026 * h, 0.511 * h, 'wood:#64553b', 6)
  for (let j = 0; j < 17; j++) {
    const a = 2.41 * j,
      r = 0.203 * h,
      X = x + r * Math.sin(a),
      Z = z + r * Math.cos(a)
    const Y = y + h * (0.408 + 0.031 * j)
    k.tri(
      [x, Y, z],
      [X, Y + 0.114 * h, Z],
      [X + 0.036 * h, Y + 0.221 * h, Z - 0.03 * h],
      j % 2 ? '#366633' : '#5b7e3d'
    )
  }
}

function offices(k: Kit) {
  // Sliding lift doors and exposed services behind the balustrade.
  k.at(-2.757, 0, 14.38, Math.PI / 2, () => {
    k.box(7.267, crown / 2, -0.062, 14.805, crown, 0.125, cream)
    for (let j = 0; j < 4; j++) {
      const y = j * rise
      for (const x of [2.25, 10.636]) {
        k.box(x, y + 1.132, 0.038, 1.305, 2.246, 0.054, oak)
        k.box(x, y + 1.092, 0.07, 1.156, 2.184, 0.044, 'wood:#d4b282')
        k.box(x + 0.43, y + 1.027, 0.114, 0.135, 0.028, 0.061, silver)
      }
      k.box(7.582, y + 1.145, 0.039, 1.672, 2.29, 0.061, grey)
      for (const s of [-1, 1]) k.box(7.582 + s * 0.352, y + 1.024, 0.085, 0.694, 2.045, 0.047, 'metal:#c3b9a6')
      k.box(7.582, y + 2.154, 0.077, 0.38, 0.091, 0.043, 'light:#ffecce')
      for (const x of [4.832, 9.784, 13.461]) k.box(x, y + 2.598, 0.729, 1.619, 0.048, 0.11, 'light:#fff5df')
      k.box(7.201, y + 2.693, 1.546, 14.363, 0.061, 0.375, grey)
      for (let t = 0; t < 19; t++) k.box(t * 0.77, y + 2.714, 1.546, 0.028, 0.092, 0.409, silver)
    }
  })
  for (let j = 0; j <= 2; j++) k.box(0, crown / 2, j * bay, 0.34, crown, 0.367, slab)
  k.box(-0.073, crown - 0.144, 7.169, 0.251, 0.317, 14.331, 'matte:#6fc2df')
  for (const z of [6.542, 6.88]) k.cyl(-2.349, rise + 1.041, z, 0.095, 0.094, 0.509, 'enamel:#d23632', 8)
}

function tables(k: Kit) {
  // Three sets of long benches, perpendicular to the high table and stools.
  for (const [x, z, a] of [
    [3.33, 3.143, 0],
    [3.33, 1.32, 0],
    [2.529, 6.471, Math.PI / 2],
  ]) {
    k.at(x, 0, z, a, () => {
      table(k, 2.929, 0.633, oak, silver)
      for (const s of [-1, 1]) k.at(0, 0, s * 0.607, 0, () => table(k, 2.731, 0.324, oak, silver, 0.451))
    })
  }
  k.at(2.529, 0.751, 6.471, 0.2, () => {
    for (const s of [-1, 1]) k.box(0.167 * s, 0.046, 0, 0.337, 0.035, 0.438, cream, 0, 0, -s * 0.189)
    k.box(-0.161, 0.077, 0, 0.259, 0.015, 0.359, 'matte:#8f4071', 0, 0, -0.189)
  })
  k.at(3.012, 0, 9.568, 0, () => {
    k.cyl(0, 1.004, 0, 0.658, 0.658, 0.054, cream, 24)
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + 0.398
      k.at(0, 0, 0, a, () => {
        k.rod(0, 0.01, 0.501, 0, 0.985, 0.352, 0.037, oak, 6)
        k.at(0, 0, 0.852, 0, () => {
          table(k, 0.393, 0.377, 'matte:#776455', silver, 0.707)
          k.box(0, 0.226, 0.107, 0.269, 0.033, 0.031, silver)
        })
      })
    }
    for (const x of [-0.193, 0.138]) plant(k, x, 1.032, 0.041, 0.424, x < 0 ? silver : 'matte:#e1bc3b')
  })
  k.box(2.738, 0.014, 9.774, 3.822, 0.021, 2.747, 'matte:#de8d1d')
  k.at(4.949, 0, 10.231, Math.PI, () => lounge(k, 1.425, 'matte:#855f42'))
  k.at(5.135, 0, 9.349, 0, () => table(k, 0.781, 0.651, cream, charcoal, 0.672))
}
// The bridge faces an enclosed landing above the foyer counter.
// Keep the short return under the lower roof of the triangular wing.
function foyer(k: Kit) {
  gallery(k, screen, 0)
  k.box(screen / 2, rise - 0.379, 0.039, screen, 0.591, 0.076, cream)
  k.box(1.584, 3.104, -4.531, 8.762, 6.277, 0.138, cream)
  k.box(6.018, 3.115, -2.258, 0.128, 6.29, 4.532, cream)
  k.box(1.593, 6.208, -2.416, 8.779, 0.186, 4.633, slab)
  k.box(1.601, -0.09, -2.659, 8.819, 0.184, 3.744, 'matte:#514f4b')
  k.box(1.623, rise - 0.178, -2.255, 8.742, 0.341, 4.542, cream)
  // The café shutter closes the return behind the low bookcase.
  k.box(-2.816, 3.1, -2.408, 0.131, 6.252, 4.28, cream)
  k.box(-2.71, 1.116, -2.014, 0.116, 2.241, 2.837, 'metal:#b8ada0')
  for (let i = 1; i < 14; i++) k.box(-2.645, i * 0.16, -2.014, 0.023, 0.019, 2.835, silver)
  k.box(-2.611, 2.308, -2.014, 0.31, 0.192, 3.024, grey)
  k.at(-1.763, 0, -4.435, 0, () => glazing(k, 2.823, 2.674, 4, 'glass:#73929b', silver))
  k.box(-0.366, 2.148, -4.387, 2.838, 0.137, 0.104, silver)
  for (const x of [1.253, 4.681]) {
    k.box(x, 1.146, -4.421, 1.108, 2.286, 0.126, oak)
    k.box(x + 0.341, 1.061, -4.33, 0.143, 0.051, 0.071, silver)
  }
  k.at(2.134, 0, -2.715, 0, () => counter(k, 2.508, oak, cream))
  plant(k, 1.635, 0.943, -2.658, 0.73, 'matte:#c54931')
  for (const x of [1.24, 3.417]) {
    k.box(x, 5.962, -1.342, 1.711, 0.082, 0.113, 'light:#fff6dc')
    k.box(x, 2.673, -1.764, 1.711, 0.081, 0.113, 'light:#fff6dc')
  }
  k.box(1.776, 6.326, -0.231, 8.518, 0.373, 0.199, cream)
  k.box(1.776, 5.994, -0.852, 8.468, 0.108, 0.187, grey)
  k.at(1.603, rise, -0.664, 0, () => lounge(k, 1.177, 'matte:#40545d'))
  k.at(2.858, rise, -0.718, 0, () => lounge(k, 0.856, 'matte:#40545d'))
  plant(k, 0.549, rise, -0.556, 1.817, 'matte:#becc30')
  plant(k, 3.769, rise, -0.553, 1.634, 'matte:#d9b124')
}

export function atrium(k: Kit) {
  k.box(2.583, -0.091, 7.122, 10.819, 0.182, 15.833, 'matte:#514f4b')
  k.box(2.583, crown + 0.093, 7.122, 10.819, 0.186, 15.833, slab)
  k.box(6.243, crown / 2, 7.237, 0.342, crown, 15.847, slab)
  k.at(0, 0, 14.38, Math.PI / 2, () => {
    for (let i = 0; i < 3; i++) gallery(k, 14.31, i)
  })
  offices(k)
  k.box(5.193, crown - 0.037, 3.476, 1.136, 0.09, 1.481, grey)
  k.box(5.193, crown - 0.094, 3.476, 1.014, 0.041, 1.322, 'metal:#a3aca8')
  k.box(2.674, crown - 0.068, 5.012, 6.72, 0.045, 0.046, 'metal:#a15039')
  foyer(k)
  bridge(k)
  tables(k)
  k.at(0.388, 0, 4.096, Math.PI / 2, () => {
    for (let i = 0; i < 4; i++) k.box(0.76, 0.068 + i * 0.486, 0, 1.567, 0.042, 0.347, oak)
    for (let j = 0; j < 4; j++) k.box(j * 0.514, 0.8, 0, 0.037, 1.504, 0.345, oak)
    plant(k, 0.642, 1.551, 0.049, 0.497, silver)
    for (let i = 0; i < 6; i++) {
      k.box(0.141 + i * 0.038, 0.728, 0, 0.034, 0.305, 0.222, i % 2 ? cream : 'matte:#546977')
      k.box(1.186, 0.594 + i * 0.034, 0.043, 0.222, 0.031, 0.197, i % 2 ? 'matte:#b47939' : cream)
    }
  })
  plant(k, 0.21, 0, 5.163, 1.454, 'matte:#d38c37')
  plant(k, 0.386, 0, 0.778, 1.328, 'matte:#c85a27')
}
