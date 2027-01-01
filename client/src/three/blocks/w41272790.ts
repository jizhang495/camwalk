import type { Kit } from '../kit'
import { disc, sliders } from '../regional/leisureFacades'
import { eastYaw, lobbyYaw, westYaw } from '../regional/places/plans/orchardPremier'
import { cycleStand } from '../regional/stEdmundsCycles'
import { panel } from './botolphMasonry'
import { bistro, counter, shelves } from './displayJoinery'
import { frame, roomWindow, screen } from './orchardHotels'
import type { BuildingDetail } from './types'

// The council's 28 October 2025 view across Ring Fort play park shows the
// new high panel and grey balcony bars. Earlier pictures give closer views
// of the masonry and stair. EA TL4060 places the fifth floor well back.
const wall = 'render:#f3f1eb'
const buff = 'stone:#d9b98e'
const cream = 'render:#f8e4b0'
const trim = 'metal:#565b62'
const dark = '#262530'
const plum = '#55285e'
const steel = 'metal:#abafb4'

function roof(k: Kit, w: number, h: number) {
  k.box(0, h - 0.048, 0, w, 0.096, 0.174, trim)
  k.box(0, h + 0.217, 0.014, w, 0.034, 0.036, steel)
  const n = Math.ceil(w / 2.224)
  for (let i = 0; i <= n; i++) k.box((i / n - 0.5) * (w - 0.169), h + 0.096, 0.013, 0.032, 0.239, 0.04, trim)
}

// The guard projects just beyond the longer pair of private windows.
// Only the inset double-height stair and entrance level have public views.
function guard(k: Kit, x: number, y: number, w: number) {
  for (const a of [-0.459, 0, 0.459]) k.box(x + a * w, y + 0.452, 0.226, 0.063, 0.962, 0.082, trim)
  for (let i = 0; i < 5; i++) {
    const h = y + 0.071 + 0.185 * i
    panel(k, x, h, 0.291, w, 0.101, 'enamel:#646564', 0.878, 1.12)
    for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.018), h, 0.157, 0.043, 0.096, 0.265, trim)
  }
  k.box(x, y + 0.929, 0.259, w + 0.049, 0.054, 0.086, steel)
  k.box(x, y, 0.124, w + 0.059, 0.091, 0.281, 'metal:#83817a')
}

function rooms(k: Kit, xs: number[], first: number, seed: number, ground = true, tall = false) {
  for (const [i, x] of xs.entries()) {
    if (ground) roomWindow(k, x, 1.358, 1.189, 1.116, seed + i)
    for (let j = 0; j < 3; j++) {
      const y = first + j * 2.803,
        id = seed + j * 5 + i * 3,
        h = tall ? 2.174 : 1.314
      roomWindow(k, x, y, tall ? 1.231 : 1.161, h, id)
      if (tall) k.box(x, y - 0.264, 0.108, 1.164, 0.063, 0.092, frame)
      else if (i % 2 === 0) panel(k, x - 0.797, y + 0.478, 0.021, 0.168, 0.064, '#988e7d')
    }
  }
}

function westWing(k: Kit) {
  const w = 24.933
  k.box(-w / 2, 8.042, -3.489, w, 9.478, 6.132, wall)
  k.at(-w / 2, 0, -0.416, 0, () => roof(k, w, 12.813))
  k.at(0, 0, -0.42, 0, () => {
    rooms(k, [-22.926, -19.734, -17.431, -13.834, -10.631, -8.081, -5.789, -1.829], 4.826, 91, false)
    for (let j = 0; j < 3; j++) {
      for (const x of [-18.566, -6.923]) guard(k, x, 3.953 + j * 2.803, 4.246)
      panel(k, -w / 2, 3.77 + j * 2.803, 0.008, w, 0.028, '#cbc8bb')
    }
    k.box(-w / 2, 3.341, 0.021, w, 0.082, 0.147, trim)
  })
  // Below the setback the lobby cuts diagonally into the rear range.
  // Stop the ground floor short of its desk and close the back separately.
  k.box(-13.112, 9.095, -11.471, 30.612, 12.109, 10.221, wall)
  k.box(-15.713, 1.32, -11.471, 25.41, 3.52, 10.221, wall)
  k.box(-0.44, 1.32, -15.243, 5.269, 3.52, 2.678, wall)
  k.box(-13.111, 15.183, -11.471, 30.98, 0.227, 10.559, 'metal:#747674')
  k.at(-13.112, 0, -6.36, 0, () => {
    for (let i = -4; i <= 4; i++) roomWindow(k, i * 3.226, 14.063, 1.271, 1.216, 103 + i)
  })
  k.at(-13.112, 0, -16.588, Math.PI, () => {
    for (let i = -4; i <= 4; i++)
      for (let j = 0; j < 5; j++) roomWindow(k, i * 3.177, j * 2.814 + 1.821, 1.17, 1.34, 45 + i * 3 + j)
  })
  k.at(-28.422, 0, -11.47, -Math.PI / 2, () => {
    rooms(k, [-3.097, 0, 3.061], 4.826, 73, false)
    for (const x of [-3.097, 3.061]) roomWindow(k, x, 1.358, 1.189, 1.116, 73)
    k.box(0, 1.079, 0.044, 1.235, 2.266, 0.104, trim)
    panel(k, 0, 1.076, 0.108, 1.06, 2.064, dark)
  })
  k.box(0.052, 1.501, -3.391, 0.159, 3.718, 5.827, buff)
  // A short return in the low garden fence protects the recessed porch.
  k.box(1.272, 0.245, -0.42, 2.53, 0.694, 0.298, buff)
  k.box(2.469, 0.229, -2.99, 0.343, 0.709, 5.432, buff)
  for (let j = 0; j <= 10; j++)
    k.cyl(2.469, 0.663, -0.481 - j * 0.499, 0.258, 0.228, 0.347, 'foliage:#466233', 6)
}

function restaurant(k: Kit) {
  const oak = 'weatheredOak:#c99f70'
  k.box(-12.419, -0.171, -3.319, 24.936, 0.505, 6.126, 'weatheredOak:#9b724f')
  k.box(-12.419, 3.223, -3.319, 24.93, 0.289, 6.137, '#ede7da')
  k.box(-14.289, 0.088, -1.866, 20.337, 0.013, 2.606, '#a1403c')
  k.box(-18.232, 0.091, -4.507, 3.563, 0.017, 3.661, '#a1403c')
  k.box(-24.737, 1.374, -3.4, 0.386, 3.873, 6.05, buff)
  k.box(-1.831, 1.374, -0.653, 3.755, 3.873, 0.451, buff)
  k.at(-1.837, 0, -0.421, 0, () => roomWindow(k, 0, 1.722, 1.253, 1.356, 99))
  for (let j = 0; j < 8; j++) {
    const x = -4.971 - j * 2.578
    k.at(x, 0, -0.524, 0, () => screen(k, 1.939, 0.631, 2.846, 2))
    panel(k, x, 2.524, -0.642, 1.835, 0.334, '#824436')
    k.box(x, 2.687, -0.653, 1.867, 0.058, 0.107, '#693832')
    k.box(x - 1.289, 1.419, -0.584, 0.639, 3.791, 0.391, buff)
    k.at(x, 0.081, -1.457, -0.029, () => bistro(k, j % 2 ? oak : '#e1c7ac', j % 2 ? '#63504a' : '#623e52'))
    k.cyl(x, 2.681, -1.554, 0.012, 0.011, 0.791, dark, 6)
    k.cyl(x, 2.273, -1.554, 0.102, 0.106, 0.292, 'light:#fbd9a2', 9)
    for (const y of [2.124, 2.423]) k.cyl(x, y, -1.554, 0.103, 0.106, 0.026, 'metal:#957149', 9)
  }
  k.box(-14.225, 0.083, -0.584, 21.208, 1.127, 0.368, buff)
  k.box(-14.225, 3.025, -0.661, 21.206, 0.426, 0.516, buff)
  k.box(-14.331, 3.051, -0.006, 21.961, 0.22, 1.628, frame)
  k.box(-14.331, 3.179, -0.005, 22.102, 0.109, 1.709, trim)
  for (const x of [-4.108, -10.918, -17.713, -24.563]) k.box(x, 1.439, 0.706, 0.131, 3.157, 0.131, frame)
  k.box(-12.198, 1.591, -6.235, 24.263, 3.13, 0.272, 'render:#f5d8ac')
  k.at(-12.783, 0.081, -4.937, 0, () => counter(k, 5.48, oak, '#e0d7bf'))
  k.at(-10.703, 0.081, -5.847, 0, () => shelves(k, 1.413, oak, ['#682c33', '#3f6150', '#c59542'], 3))
  panel(k, -13.293, 1.957, -6.089, 2.829, 0.828, plum)
  k.sign(-13.293, 1.957, -6.068, 2.677, 0.727, 'Thyme', 'transparent', '#eee3bd', 0, {
    font: 'Georgia',
    weight: 400,
    height: 0.813,
    border: false,
  })
  for (let j = 0; j < 32; j++) panel(k, -15.326 + j * 0.164, 0.552, -4.613, 0.012, 0.701, '#835d46')
  for (const x of [-13.47, -13.26, -13.068]) {
    k.cyl(x, 1.205, -4.902, 0.027, 0.031, 0.394, steel, 7)
    k.rod(x, 1.394, -4.91, x, 1.391, -5.058, 0.027, steel, 7)
    k.rod(x, 1.329, -4.892, x, 1.329, -4.848, 0.064, plum, 8)
  }
  for (const x of [-17.591, -9.228]) {
    k.cyl(x, 0.303, -3.18, 0.2, 0.142, 0.445, '#462f37', 8)
    k.cyl(x, 0.888, -3.18, 0.028, 0.041, 0.971, oak, 7)
    k.cyl(x, 1.43, -3.18, 0.405, 0.306, 0.391, 'foliage:#53633e', 8)
    k.cyl(x, 1.734, -3.18, 0.094, 0.405, 0.218, 'foliage:#607646', 8)
  }
  for (const x of [-20.89, -18.212, -7.144, -4.611]) {
    k.at(x, 0.081, -4.778, 0, () => bistro(k, '#c29f73', '#755d47'))
    k.box(x, 1.954, -6.076, 1.3, 0.887, 0.062, '#bfa679')
    panel(k, x, 1.954, -6.035, 1.17, 0.769, '#705349')
  }
}

function reception(k: Kit) {
  k.box(0.687, -0.193, -4.384, 8.027, 0.536, 7.482, 'castConcrete:#9a927f')
  k.box(0.687, 2.981, -4.398, 8.013, 0.334, 7.445, '#e2ddd3')
  k.box(1.037, 1.549, -7.104, 7.717, 3.034, 0.223, plum)
  k.box(-2.824, 1.52, -3.981, 0.158, 3.037, 6.372, 'render:#f2e0cd')
  k.at(0.831, 0.076, -4.947, 0, () => counter(k, 4.212, 'weatheredOak:#a07451', '#e1ded6'))
  k.sign(1.016, 1.946, -6.963, 2.981, 0.564, 'Premier Inn', 'transparent', '#f4ecdb', 0, {
    font: 'Georgia',
    border: false,
  })
  k.box(3.614, 0.619, -2.184, 0.286, 1.158, 0.291, '#544451')
  k.box(3.614, 1.29, -2.16, 0.355, 0.234, 0.05, dark, -0.35)
  k.box(3.614, 1.293, -2.134, 0.316, 0.203, 0.011, 'light:#818ea7', -0.35)
  k.box(-1.818, 0.336, -3.336, 1.682, 0.426, 0.742, '#694650')
  k.box(-1.816, 0.635, -3.656, 1.682, 0.687, 0.187, '#603840')
  for (const x of [-2.614, -1.023]) k.box(x, 0.518, -3.311, 0.179, 0.338, 0.718, '#603840')
  k.box(-1.834, 0.515, -2.46, 0.994, 0.062, 0.549, 'weatheredOak:#bc9063')
  for (const x of [-2.224, -1.442]) k.box(x, 0.301, -2.452, 0.082, 0.408, 0.41, '#865d43')
  k.box(1.476, 0.092, -1.684, 3.933, 0.033, 1.899, '#544753')
  for (const x of [-1.557, 0.032, 1.635, 3.176]) k.cyl(x, 2.804, -2.71, 0.104, 0.104, 0.041, 'light:#fdf0cb', 8)
  k.at(-1.784, 0, -0.817, 0, () => screen(k, 2.944, 0.118, 2.906, 3))
  sliders(k, 1.717, -0.797, 4.032, frame)
  k.box(1.705, 2.643, -0.81, 4.052, 0.389, 0.108, frame)
  k.at(4.286, 0, -0.809, 0, () => screen(k, 1.072, 0.074, 2.881, 1))
  k.box(4.833, 1.451, -1.303, 0.191, 3.11, 1.32, cream)
  k.box(5.703, 2.796, -1.304, 18.061, 0.254, 3.059, frame)
  k.box(5.703, 2.975, -1.304, 18.29, 0.113, 3.251, trim)
  for (const x of [4.698, 9.988, 14.345]) k.box(x, 1.312, 0.063, 0.144, 2.86, 0.144, frame)
  for (const x of [10.548, 11.444, 12.34, 13.238])
    k.at(x, 0.054, -1.14, Math.PI / 2, () => cycleStand(k, Math.round(x), Number(x === 12.34)))
}

function lift(k: Kit) {
  k.box(0.201, 9.099, -4.908, 6.809, 12.366, 7.838, cream)
  k.at(-0.247, 0, -0.988, 0, () => screen(k, 5.78, 3.019, 14.684, 6, true))
  k.box(0.201, 15.331, -4.594, 6.927, 0.106, 8.531, trim)
  k.box(4.148, 9.039, -5.147, 1.352, 12.191, 7.904, frame)
  k.at(4.129, 0, -1.193, 0, () => screen(k, 1.037, 3.081, 14.643, 1, true))
  k.box(7.466, 8.782, -5.667, 5.265, 18.681, 7.728, cream)
  k.box(7.467, 18.153, -5.667, 5.418, 0.143, 7.816, trim)
  k.at(10.108, 0, -5.628, Math.PI / 2, () => screen(k, 7.107, 3.231, 17.714, 5, true))
  // Use the current purple panel. The freestanding tariff boards and
  // coloured pins visible in the early gallery are absent in 2025.
  k.box(7.446, 15.732, -1.689, 4.156, 3.473, 0.205, 'enamel:#53255f')
  disc(k, 7.462, 16.227, -1.566, 0.754, '#f8ebce')
  disc(k, 7.213, 16.453, -1.554, 0.724, plum)
  for (const [x, y] of [
    [6.53, 16.154],
    [6.866, 16.772],
    [7.306, 16.447],
  ]) {
    disc(k, x, y, -1.535, 0.068, '#f6d381')
  }
  k.sign(7.446, 14.838, -1.55, 3.979, 0.747, 'Premier Inn', 'transparent', '#f3efde', 0, {
    font: 'Georgia',
    weight: 700,
    height: 0.832,
    border: false,
  })
  k.box(12.213, 7.051, -5.262, 4.296, 15.09, 5.104, cream)
  k.box(12.199, 14.659, -5.282, 4.494, 0.166, 5.217, trim)
  k.at(12.251, 0, -2.691, 0, () => screen(k, 4.166, 13.081, 14.278, 3))
  k.at(10.631, 0, -2.671, 0, () => screen(k, 1.023, 6.011, 13.128, 1, true))
  k.at(14.379, 0, -4.982, Math.PI / 2, () => screen(k, 4.418, 0.116, 14.357, 4, true))
  k.box(12.085, 1.657, -2.642, 1.362, 0.734, 0.072, plum)
  k.sign(12.085, 1.666, -2.591, 1.254, 0.304, 'Premier Inn', 'transparent', '#f3efde', 0, {
    font: 'Georgia',
    border: false,
  })
}

function eastWing(k: Kit) {
  const w = 33.782
  k.box(16.866, 0.902, -3.452, 33.834, 2.997, 6.892, buff)
  k.box(16.866, 6.946, -3.426, 33.834, 9.107, 6.858, wall)
  k.box(16.866, 2.443, 0.028, w, 0.089, 0.185, trim)
  k.at(w / 2, 0, 0.024, 0, () => roof(k, w, 11.52))
  rooms(k, [1.128, 3.256, 5.529, 7.849, 19.542, 23.04, 26.341, 30.592], 4.043, 51)
  for (let j = 0; j < 3; j++) {
    guard(k, 4.401, 3.051 + j * 2.803, 4.018)
    guard(k, 24.677, 3.051 + j * 2.803, 5.126)
    panel(k, w / 2, 2.818 + j * 2.803, 0.009, w, 0.018, '#dad8d0')
  }
  k.box(13.571, 5.423, 0.188, 7.818, 12.058, 0.422, buff)
  k.at(0, 0, 0.411, 0, () => rooms(k, [12.105, 15.151], 4.03, 62, true, true))
  for (const x of [4.432, 24.685]) {
    panel(k, x, 1.198, 0.032, 0.699, 0.408, plum)
    for (let j = -1; j <= 1; j++) panel(k, x, 1.194 + j * 0.074, 0.038, j ? 0.376 : 0.517, 0.025, '#ded7bf')
  }
  k.box(14.016, 6.721, -10.481, 46.67, 14.628, 8.49, wall)
  k.box(14.018, 13.998, -10.481, 46.889, 0.174, 8.602, trim)
  k.box(-5.078, 5.336, -3.215, 9.874, 11.798, 6.237, cream)
  k.at(0, 0, -6.232, 0, () => {
    for (let j = 0; j < 11; j++) roomWindow(k, j * 3.207, 12.752, 1.263, 1.165, 17 + j)
  })
  k.at(13.955, 0, -14.734, Math.PI, () => {
    for (let i = -6; i < 7; i++)
      for (let j = 0; j < 5; j++) roomWindow(k, i * 3.351, j * 2.694 + 1.349, 1.172, 1.21, 39 + 3 * i + j)
  })
}

// The top three floors swing towards Unwin Square. Parking at the lower
// level continues under the pier line, screened by the timber deck wall.
function returnWing(k: Kit) {
  k.box(9.374, 7.179, -7.352, 18.748, 8.617, 14.713, wall)
  k.box(9.375, 2.952, -7.356, 18.779, 0.358, 14.788, 'castConcrete:#8b8a81')
  k.box(10.986, 7.026, -9.886, 17.611, 8.524, 9.224, wall)
  k.at(9.374, 0, 0.019, 0, () => roof(k, 18.931, 11.517))
  rooms(k, [2.476, 6.108, 9.391, 12.631, 16.428], 4.313, 56, false)
  for (let i = 0; i < 3; i++) for (const y of [3.329, 6.132]) guard(k, 6.108 + 3.259 * i, y, 2.241)
  for (const x of [0.186, 7.739, 15.372, 18.272]) {
    k.box(x, 1.186, -0.133, 0.154, 3.413, 0.193, steel)
    k.box(x, 1.251, -4.906, 0.203, 3.548, 0.229, steel)
  }
  k.at(9.372, 0, -14.731, Math.PI, () => rooms(k, [-7.38, -4.09, -1.328, 1.876, 5.017, 7.94], 4.097, 76, false))
  k.box(9.742, 1.191, -5.679, 19.506, 3.707, 0.305, 'castConcrete:#7a7566')
  k.box(9.428, 2.65, 0.031, 1.792, 0.319, 0.077, '#d3b04d')
  for (const x of [5.354, 10.417]) k.box(x, 2.723, -2.477, 1.228, 0.066, 0.139, 'light:#ded4ac')
}
export default {
  id: 'w41272790',
  name: 'Premier Inn Cambridge (A14, J32)',
  aliases: ['Premier Inn Orchard Park', 'Thyme Bar & Grill Orchard Park'],
  view: [-80.911, -3419.869, -84.583, -3425.264, 1.935],
  eaves: 12.813,
  roofRise: 5.415,
  mass(k) {
    k.at(-90, 0, -3418.69, westYaw, () => {
      westWing(k)
      restaurant(k)
    })
    k.at(-86.07, 0, -3424.05, lobbyYaw, () => {
      lift(k)
      reception(k)
    })
    k.at(-73.32, 0, -3434, eastYaw, () => eastWing(k))
    k.at(-41.15, 0, -3444, Math.atan2(3.1, 18.68), () => returnWing(k))
    return true
  },
} satisfies BuildingDetail
