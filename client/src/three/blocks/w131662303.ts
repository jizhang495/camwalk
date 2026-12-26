import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, factoryLight, limestone, stoneLights } from './freeSchoolCourts'
import type { BuildingDetail } from './types'

// The Rayleigh wing stops at the south edge of the little garden. The
// photographic Cavendish frontages start on different footprints further on.
const ashlar = 'stone:#eddfc7'
const lead = 'metal:#6b6660'
const cap = 'stone:#c4b192'

function plinth(k: Kit, w: number) {
  k.box(0, 0.431, 0, w + 0.041, 0.902, 0.18, 'stone:#cebf9f')
  k.box(0, 0.872, 0.037, w + 0.058, 0.104, 0.19, limestone)
}

function courses(k: Kit, w: number, h: number) {
  for (const y of [3.54, 4.566, 8.291]) {
    k.box(0, y - 0.079, 0.044, w + 0.056, 0.048, 0.128, cap)
    k.box(0, y, 0.033, w + 0.081, 0.113, 0.243, limestone)
  }
  k.box(0, h - 0.238, 0.074, w + 0.118, 0.14, 0.275, cap)
  k.box(0, h - 0.084, 0.09, w + 0.14, 0.17, 0.386, limestone)
}

// Slotted parapet has solid square dies between short groups of balusters.
function parapet(k: Kit, w: number, h: number, bays: number) {
  k.box(0, h + 0.094, -0.062, w + 0.052, 0.187, 0.363, ashlar)
  k.box(0, h + 0.808, -0.068, w + 0.071, 0.142, 0.396, cap)
  const pitch = (w - 0.4) / bays
  for (let j = 0; j <= bays; j++) {
    const u = pitch * (j - bays / 2)
    k.box(u, h + 0.465, -0.082, 0.403, 0.581, 0.34, limestone)
    if (j < bays) {
      const n = Math.floor((pitch - 0.42) / 0.253)
      for (let a = 0; a < n; a++) {
        const t = u + 0.21 + ((a + 0.5) * (pitch - 0.42)) / n
        // Square balusters swell at the shoulder. Four tapered sides
        // suffice for this high silhouette beside the coping.
        for (let i = 0; i < 4; i++)
          k.at(t, h, -0.069, (i * Math.PI) / 2, () => {
            k.tri([-0.046, 0.175, 0.046], [0.046, 0.175, 0.046], [0.091, 0.536, 0.091], limestone)
            k.tri([-0.046, 0.175, 0.046], [0.091, 0.536, 0.091], [-0.091, 0.536, 0.091], limestone)
            k.tri([-0.091, 0.536, 0.091], [0.091, 0.536, 0.091], [0.04, 0.749, 0.04], limestone)
            k.tri([-0.091, 0.536, 0.091], [0.04, 0.749, 0.04], [-0.04, 0.749, 0.04], limestone)
          })
      }
    }
  }
}

function streetDoor(k: Kit) {
  k.box(0, 1.522, 0.043, 2.336, 3.088, 0.107, ashlar)
  k.box(0, 1.386, 0.102, 1.556, 2.783, 0.048, '#342e27')
  k.box(0, 2.545, 0.135, 1.434, 0.357, 0.045, 'glass:#55534d')
  k.box(0, 0.042, 0.096, 1.79, 0.084, 0.291, cap)
  for (const s of [-1, 1]) {
    const x = s * 0.366,
      pier = s * 0.963
    k.box(x, 1.19, 0.137, 0.723, 2.254, 0.052, '#594638')
    for (const y of [0.563, 1.646]) {
      const size = y > 1 ? 1.074 : 0.765
      k.box(x, y, 0.17, 0.527, size, 0.028, '#2f281f')
      k.box(x, y, 0.189, 0.442, size - 0.104, 0.023, '#523e30')
    }
    k.box(s * 0.077, 1.028, 0.207, 0.067, 0.226, 0.063, 'metal:#9b8157')
    k.box(pier, 1.353, 0.116, 0.262, 2.506, 0.204, limestone)
    k.box(pier, 0.283, 0.102, 0.392, 0.548, 0.27, cap)
    for (const y of [0.598, 2.146, 2.92]) k.box(pier, y, 0.174, 0.413, 0.099, 0.15, limestone)
    k.box(pier, 2.593, 0.248, 0.266, 0.84, 0.23, ashlar, 0.365)
  }
  k.box(0, 3.075, 0.19, 2.431, 0.19, 0.461, cap)
  k.box(0, 3.185, 0.215, 2.533, 0.097, 0.579, limestone)
  k.box(-1.508, 1.457, 0.068, 0.392, 0.338, 0.06, 'enamel:#394247')
}

function bow(k: Kit, arc: Vec2[], h: number) {
  // Place the windows on the actual chords of the bay, where the normal
  // changes sharply and all edges fall below the ordinary facade cutoff.
  for (let i = 1; i < arc.length; i++) {
    const [x, z] = arc[i - 1],
      [u, v] = arc[i]
    const w = Math.hypot(u - x, v - z)
    k.at((x + u) / 2, 0, (v + z) / 2, Math.atan2(z - v, u - x), () => {
      plinth(k, w)
      courses(k, w, h)
      k.box(0, h + 0.214, -0.023, w + 0.042, 0.433, 0.243, ashlar)
      k.box(0, h + 0.461, -0.022, w + 0.052, 0.082, 0.316, cap)
      if (i === 1 || i === arc.length - 1) return
      for (const [base, ht] of [
        [1.13, 1.978],
        [4.671, 2.457],
        [8.42, 2.061],
      ])
        stoneLights(k, 0, base, w - 0.213, ht, [2, 5, 7].includes(i) ? 2 : 1, [0.592], 5, ashlar, '#a9a194')
    })
  }
}

function lane(k: Kit, w: number, h: number, garden: boolean) {
  courses(k, w, h)
  parapet(k, w, h, garden ? 5 : 4)
  if (garden) plinth(k, w)
  else {
    k.at(-2.08, 0, 0, 0, () => plinth(k, w - 4.16))
    k.at(3.76, 0, 0, 0, () => plinth(k, 1.482))
    k.at(1.837, 0, 0, 0, () => streetDoor(k))
  }
  const bays = garden ? [-3.881, 0, 3.881] : [-2.064, 1.837]
  for (const x of bays) {
    if (garden || x < 0) stoneLights(k, x, 1.08, garden ? 2.274 : 2.105, garden ? 2.147 : 1.904, 3, [0.6], 5)
    stoneLights(k, x, 4.685, 2.305, 2.586, 3, [2 / 3], 6)
    stoneLights(k, x, 8.411, 2.251, 2.173, 3, [0.6], 5)
    if (!garden) k.box(x, 7.973, 0.033, 0.199, 0.172, 0.071, 'perforated:#526660')
  }
  for (const x of garden ? [-5.55, -1.94, 1.94, 5.55] : [-4.187, 4.136]) downpipe(k, x, h - 0.26, lead)
}

function passage(k: Kit, w: number) {
  k.box(0, 1.47, 0.045, 1.929, 2.955, 0.114, ashlar)
  k.box(0, 1.356, 0.127, 1.543, 2.746, 0.087, 'enamel:#485551')
  k.at(0, 0, 0.099, 0, () => factoryLight(k, 0, 2.42, 1.39, 0.364, 3, 1))
  for (const s of [-1, 1]) {
    k.box(s * 0.366, 1.485, 0.182, 0.564, 1.049, 0.049, 'glass:#687172')
    k.box(s * 0.081, 1.03, 0.218, 0.042, 0.32, 0.068, lead)
  }
  k.box(0, 2.985, 0.126, 2.127, 0.152, 0.309, limestone)
  downpipe(k, -w / 2 + 0.25, 10.756)
}

// The Student Services Centre ground plan shows three hall bays across
// the court. Their top lights are tucked under projecting bracketed roofs.
function court(k: Kit, w: number, h: number) {
  k.box(0, 1.01, 0.084, w, 0.128, 0.219, limestone)
  k.box(0, 8.267, 0.067, w, 0.131, 0.18, cap)
  for (let i = 0; i < 3; i++) {
    const u = -w / 2 + 1.985 + i * 3.932
    k.at(u, 0, 0.037, 0, () => {
      stoneLights(k, 0, 1.115, 2.234, 2.786, 3, [0.6], 5)
      stoneLights(k, 0, 4.584, 2.234, 2.693, 3, [0.6], 5)
      stoneLights(k, 0, 8.385, 1.988, 2.247, 3, [0.6], 5)
      k.tri([-1.467, h, 0], [1.467, h, 0], [0, h + 1.082, 0], 'stock:#d4c5b0')
      for (const side of [-1, 1]) {
        k.box(side * 0.767, h + 0.526, -0.518, 1.925, 0.143, 1.836, 'slate:#827771', 0, 0, -side * 0.636)
        for (let j = 0; j < 4; j++)
          k.box(side * (0.285 + j * 0.319), h + 0.755 - j * 0.238, 0.099, 0.123, 0.218, 0.354, limestone)
      }
    })
    downpipe(k, u + 1.791, h - 0.021, lead)
  }
  downpipe(k, -w / 2 + 0.176, h - 0.021, lead)
  for (const base of [1.11, 4.55, 8.398]) factoryLight(k, w / 2 - 1.142, base, 1.078, 2.19, 2, 4, '#978b7b')
}

export default {
  id: 'w131662303',
  name: 'Rayleigh Wing garden elevation',
  view: [68.796, 43.41, 80.211, 36.128, 6.5],
  wall: ashlar,
  roof: 'slate:#91877c',
  extra(k, { points }, h) {
    bow(k, [...points.slice(0, 7).reverse(), points[points.length - 1], points[points.length - 2]], h)
    // The wide capped flue behind the jetty at No. 3.
    k.at(76.85, 0, 18.91, 0.558, () => {
      k.box(0, 12.886, 0, 2.52, 3.635, 0.866, ashlar)
      for (const y of [14.027, 14.483]) k.box(0, y, 0, 2.647, 0.116, 0.981, limestone)
      for (const x of [-0.862, -0.287, 0.287, 0.862])
        k.box(x, 14.238, 0.442, 0.337, 0.202, 0.041, 'perforated:#4a4945')
    })
  },
  facade(k, { w, h, x, z }) {
    if (z > 37 || (z < 19 && x < 80)) return true
    if (x < 81) {
      lane(k, w, h, z > 31)
      return true
    }
    k.box(0, h / 2, -0.028, w + 0.013, h, 0.107, 'stock:#e0d2b9')
    k.box(0, h - 0.162, 0.047, w + 0.073, 0.213, 0.248, limestone)
    if (w > 10) {
      court(k, w, h)
      return true
    }
    if (z < 17) passage(k, w)
    const n = w > 4 ? 2 : 1
    for (let i = 0; i < n; i++) {
      const u = w * ((i + 0.5) / n - 0.5)
      if (z > 17) factoryLight(k, u, 1.015, 1.255, 2.237, 2, 4, '#9c9481')
      factoryLight(k, u, 4.516, 1.255, 2.533, 2, 5, '#9c9481')
      factoryLight(k, u, 8.373, 1.255, 1.977, 2, 4, '#9c9481')
    }
    if (w > 4.5) downpipe(k, -w / 2 + 0.193, h - 0.212, lead)
    return true
  },
} satisfies BuildingDetail
