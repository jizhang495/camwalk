import type { Kit } from '../kit'
import { table } from '../regional/girtonReading'
import { panel } from '../wallPanel'
import { ceiling } from './sciencePark300Parts'
import { doors } from './scienceParkNorthParts'
import { charcoal, clear, silver } from './scienceParkOfficeParts'
import { glazing } from './trinityCentreParts'

const paint = 'matte:#e4e3de',
  ash = 'wood:#b28b64'
const blue = 'matte:#6e8994',
  sage = 'matte:#a4a995'

function chair(k: Kit, x: number, z: number, yaw: number, tint: string) {
  k.at(x, 0, z, yaw, () => {
    k.box(0, 0.412, 0, 0.725, 0.157, 0.673, tint)
    k.box(0, 0.639, -0.291, 0.73, 0.443, 0.136, tint, -0.107)
    for (const s of [-1, 1]) {
      k.box(s * 0.338, 0.535, 0.019, 0.108, 0.236, 0.575, tint, 0.082)
      for (const t of [-1, 1]) k.rod(s * 0.33, 0, t * 0.299, s * 0.233, 0.414, t * 0.203, 0.03, ash, 6)
    }
  })
}

function plant(k: Kit) {
  k.cyl(0, 0.174, 0, 0.164, 0.127, 0.348, 'metal:#637578', 12)
  for (let i = 0; i < 10; i++) {
    const a = i * 2.411,
      u = 0.269 * Math.cos(a),
      v = 0.269 * Math.sin(a)
    const y = 0.439 + 0.037 * i,
      leaf = i % 3 ? '#4a682f' : '#889347'
    k.rod(0.026, 0.316, 0.021, u, y, v, 0.007, leaf, 4)
    k.tri([u, y, v], [u - 0.28 * v, y + 0.065, v + 0.28 * u], [1.602 * u, y - 0.067, 1.602 * v], leaf)
    k.tri([u, y, v], [1.602 * u, y - 0.067, 1.602 * v], [u + 0.236 * v, y + 0.099, v - 0.236 * u], leaf)
  }
}

// Full-height partitions run past the meeting pod. The desks are
// glimpsed through the lower part of each clear panel.
function offices(k: Kit) {
  for (let j = 0; j < 5; j++) {
    const x = 3.125 * j
    k.at(x + 0.029, 0, 0, 0, () => glazing(k, 3.067, 2.646, 3, clear, paint))
    panel(k, x + 1.417, 1.094, 0.022, 2.776, 0.734, 'plateGlass:#c2d3d6')
    k.box(x + 2.173, 1.134, 0.099, 0.188, 0.027, 0.057, silver)
    k.box(x + 1.562, 0.072, -0.041, 3.123, 0.067, 0.165, silver)
    k.box(x, 1.376, -1.858, 0.097, 2.758, 3.629, paint)
    k.at(x + 1.652, 0, -1.924, 0, () => table(k, 1.77, 0.672, ash, charcoal))
  }
  k.box(7.795, 1.343, -3.622, 15.731, 2.714, 0.13, paint)
}

function pod(k: Kit) {
  const shell = 'metal:#303133'
  k.box(0, 0.083, -0.762, 2.119, 0.147, 1.512, shell)
  k.box(0, 2.218, -0.762, 2.119, 0.141, 1.512, shell)
  k.box(0, 1.151, -1.466, 2.105, 2.228, 0.087, 'matte:#5b6364')
  for (const s of [-1, 1]) {
    k.box(s * 1.016, 1.152, -0.76, 0.087, 2.21, 1.509, shell)
    k.box(s * 0.703, 0.432, -0.83, 0.503, 0.391, 0.948, 'matte:#635751')
    k.box(s * 0.886, 0.794, -0.83, 0.158, 0.568, 0.948, 'matte:#685c59')
    k.box(s * 0.427, 1.163, 0.012, 0.03, 2.156, 0.064, shell)
  }
  k.at(-1.026, 0.12, 0.013, 0, () => glazing(k, 2.052, 2.085, 1, 'plateGlass:#626466', shell))
  k.box(0, 0.89, -0.854, 0.726, 0.061, 0.504, paint)
  k.cyl(0, 0.527, -0.854, 0.046, 0.045, 0.781, silver, 6)
  k.box(-0.289, 1.163, 0.084, 0.036, 0.364, 0.041, silver)
}

export function sharedOffice(k: Kit) {
  k.box(0, -0.073, -7.514, 13.242, 0.146, 17.332, 'matte:#75716d')
  k.box(0, 2.833, -7.432, 13.246, 0.149, 17.498, paint)
  k.box(0, 1.342, -16.002, 13.209, 2.786, 0.111, paint)
  k.box(0, 1.36, 1.086, 13.214, 2.747, 0.109, paint)
  k.at(-2.762, 0, 1.002, Math.PI / 2, () => offices(k))
  k.at(2.762, 0, -14.619, -Math.PI / 2, () => offices(k))
  k.at(-2.815, 0, 0.838, 0, () => ceiling(k, 5.631, 16.603, 3, 9))
  k.cyl(-1.241, 1.359, -3.566, 0.151, 0.151, 2.754, paint, 12)
  k.at(0.282, 0, -7.803, 0, () => pod(k))
  k.at(-0.054, 0, -3.402, 0, () => table(k, 1.115, 0.726, paint, silver, 0.455))
  chair(k, -0.704, -4.147, 0.469, blue)
  chair(k, 0.521, -4.171, -0.491, sage)
  chair(k, -1.116, -2.892, 1.952, sage)
  chair(k, 0.907, -2.956, -2.176, blue)
  chair(k, 0.166, -2.089, Math.PI, 'matte:#786f6f')
  k.at(-0.272, 0, -1.342, 0, () => plant(k))
}

export function lobby(k: Kit) {
  const w = 2.694
  k.box(w / 2, -0.037, -1.552, w, 0.182, 3.253, 'flags:#9a928b')
  k.box(w / 2, 3.407, -3.164, w, 6.942, 0.139, paint)
  for (const x of [0, w]) k.box(x, 3.373, -1.588, 0.137, 6.852, 3.19, paint)
  glazing(k, w, 6.715, 3, clear, 'metal:#215363')
  k.at(0, 0.082, 0.048, 0, () => doors(k, w / 2, 'metal:#204f5b'))
  k.box(w / 2, 3.01, 0.051, w, 0.651, 0.143, 'enamel:#1d3e48')
  k.sign(w / 2, 3.027, 0.14, 1.623, 0.363, '320 - 329', 'transparent', '#f4f4e8', 0, {
    font: 'Arial,sans-serif',
    height: 1.017,
  })
  for (const y of [3.637, 4.587, 5.58]) panel(k, w / 2, y, 0.029, w, 0.069, 'metal:#18576a')
  k.box(w / 2, 0.527, -2.427, 1.872, 1.047, 0.647, ash)
  k.box(w / 2, 3.189, -1.622, w, 0.177, 3.205, paint)
  k.box(w / 2, 3.043, -1.669, 1.414, 0.041, 0.077, 'light:#fff7de')
}
