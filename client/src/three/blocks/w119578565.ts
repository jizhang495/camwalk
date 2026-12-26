import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, factoryLight, iron, strip } from './freeSchoolCourts'
import type { BuildingDetail } from './types'

// H. C. Hughes's Mond Laboratory. The mapped corner has six short chords
// between the flat elevations, including the chord across the glazed entrance.
const brick = 'paintedStock:#eee1c8'
const kerb = 'metal:#464346'
const tile = 'enamel:#34343e'
const coping = 'stone:#c6bda6'
const top = 6.34

function rail(k: Kit, w: number, y: number) {
  k.box(0, y + 0.54, -0.095, w + 0.015, 0.039, 0.041, iron)
  const n = Math.ceil(w / 1.92)
  for (let j = 0; j < n; j++) k.box(w * (j / n - 0.5), y + 0.28, -0.095, 0.038, 0.56, 0.038, iron)
}

function doors(k: Kit) {
  k.box(0, 1.3, -0.016, 1.99, 2.6, 0.24, tile)
  for (const s of [-1, 1]) {
    for (let i = 1; i < 7; i++) strip(k, s * 0.84, 0.37 * i, 0.109, 0.295, 0.014, '#595b62')
    for (let j = 0; j < 3; j++) strip(k, s * (0.19 + j * 0.31), 2.44, 0.109, 0.012, 0.31, '#595b62')
    const x = s * 0.346
    k.box(x, 1.146, 0.12, 0.686, 2.264, 0.055, '#818080')
    k.box(x, 1.692, 0.145, 0.594, 1.079, 0.024, 'glass:#83837b')
    k.box(x, 0.571, 0.145, 0.594, 0.756, 0.024, 'glass:#676765')
    k.box(s * 0.083, 1.023, 0.18, 0.053, 0.244, 0.064, 'metal:#8d8d87')
  }
  k.box(-0.34, 1.43, 0.163, 0.224, 0.296, 0.012, '#d9d7c9')
  factoryLight(k, 0, 2.91, 1.29, 2.32, 2, 6)
  k.box(0, 4.07, 0.117, 0.057, 2.32, 0.046, iron)
}

// A shallow incised line at the right of the entrance. The open jaws,
// ridged back and curling tail are picked out against the cream bricks.
function crocodile(k: Kit) {
  const cut = (p: Vec2[], width = 0.029) => {
    for (let i = 1; i < p.length; i++) {
      const [x, y] = p[i - 1],
        [X, Y] = p[i]
      const r = width / (2 * Math.hypot(X - x, Y - y))
      const u = (y - Y) * r,
        v = (X - x) * r
      k.tri([x - u, y - v, 0.028], [X - u, Y - v, 0.028], [X + u, Y + v, 0.028], '#746556')
      k.tri([x - u, y - v, 0.028], [X + u, Y + v, 0.028], [x + u, y + v, 0.028], '#746556')
    }
  }
  cut([
    [0.44, 1.72],
    [0.35, 1.98],
    [0.15, 2.24],
    [0.07, 2.56],
    [0.13, 2.59],
    [0.27, 2.3],
    [0.42, 2.2],
    [0.39, 2.49],
    [0.31, 2.72],
    [0.4, 2.75],
    [0.52, 2.52],
    [0.72, 2.39],
    [0.77, 2.17],
  ])
  cut([
    [0.43, 1.68],
    [0.28, 1.7],
    [0.12, 1.84],
    [0.05, 2.08],
    [0.18, 1.98],
    [0.27, 1.85],
    [0.41, 1.84],
  ])
  cut([
    [0.44, 1.73],
    [0.31, 1.35],
    [0.05, 1.11],
    [0.27, 1.19],
    [0.51, 1.38],
    [0.64, 1.65],
  ])
  cut([
    [0.59, 1.54],
    [0.73, 1.38],
    [1.17, 1.19],
    [1.44, 1.13],
    [1.79, 0.83],
    [1.84, 0.64],
    [1.78, 0.47],
    [1.56, 0.31],
  ])
  cut([
    [1.23, 1.26],
    [1.05, 1.17],
    [1.09, 1.03],
    [1.31, 0.87],
    [1.19, 0.69],
    [1.49, 0.77],
    [1.55, 0.6],
    [1.55, 0.86],
    [1.42, 1.09],
  ])
  const back: Vec2[] = [[0.77, 2.17]]
  for (let i = 0; i < 9; i++) back.push([0.89 + i * 0.13, 2.12 - i * 0.119], [0.9 + i * 0.13, 2.01 - i * 0.119])
  cut([
    ...back,
    [2.04, 0.84],
    [2.02, 0.49],
    [1.91, 0.26],
    [1.7, 0.1],
    [1.45, 0.06],
    [1.09, 0.15],
    [0.86, 0.35],
    [1.16, 0.29],
    [1.56, 0.31],
  ])
  cut(
    [
      [0.79, 2.08],
      [1.29, 1.64],
      [1.58, 1.39],
      [1.88, 1.11],
    ],
    0.013
  )
  for (let j = 0; j < 4; j++) {
    const x = 0.355 + j * 0.013,
      y = 2.57 - j * 0.078
    cut(
      [
        [x, y],
        [x - 0.066, y + 0.01],
        [x + 0.013, y - 0.053],
      ],
      0.014
    )
    const u = 0.075 + j * 0.045,
      v = 1.124 + j * 0.016
    cut(
      [
        [u, v],
        [u - 0.051, v - 0.084],
      ],
      0.018
    )
  }
  k.cyl(0.62, 2.32, 0.026, 0.047, 0.047, 0.028, '#554c42', 8, Math.PI / 2)
}

function highRange(k: Kit, ring: Vec2[], h: number) {
  for (let i = 0; i < ring.length; i++) {
    const [x, z] = ring[i],
      [u, v] = ring[(i + 1) % ring.length]
    k.tri([117.5, top, 69.1], [x, top, z], [u, top, v], 'metal:#797873')
    k.at((x + u) / 2, 0, (z + v) / 2, Math.atan2(z - v, u - x), () => {
      const w = Math.hypot(x - u, z - v)
      strip(k, 0, (top + h) / 2, 0.008, w + 0.006, top - h, brick)
      k.box(0, top - 0.032, -0.09, w + 0.048, 0.1, 0.27, kerb)
      rail(k, w, top)
      if (w < 1.7) k.box(0, 0.076, 0, w + 0.024, 0.169, 0.1, kerb)
    })
  }
  // The portal and flanking stair lights sit across the short chords
  // which are absent from the facade pass.
  k.at(108.745, 0, 65.29, -2.163, () => doors(k))
  k.at(109.87, 0, 64.132, -2.816, () => {
    factoryLight(k, 0, 1.29, 0.59, 3.94, 1, 10)
    k.box(0, 1.036, 0.062, 0.887, 0.206, 0.13, 'metal:#c8cac4')
  })
  k.at(108.157, 0, 66.767, -1.45, () => factoryLight(k, 0, 1.29, 0.545, 3.94, 1, 10))
}

function rear(k: Kit, w: number) {
  const door = w / 2 - 1.884
  for (let i = 0; i < 4; i++) {
    k.box(door, -0.083 - i * 0.186, 0.091, 2.107, 0.19, 0.182 + i * 0.044, i % 2 ? coping : kerb)
  }
  k.box(door, 1.246, 0.05, 2.01, 2.495, 0.13, iron)
  for (const s of [-1, 1]) {
    const x = door + s * 0.442
    k.box(x, 1.15, 0.134, 0.853, 2.185, 0.058, tile)
    k.box(x, 1.605, 0.17, 0.587, 0.937, 0.027, 'glass:#4b5559')
    k.box(x, 1.055, 0.193, 0.805, 0.053, 0.04, 'metal:#ada995')
  }
  k.cyl(door, 2.93, 0.068, 0.125, 0.125, 0.111, iron, 10, Math.PI / 2)
  for (const x of [-6.1, -3.14, -0.18, 2.78]) factoryLight(k, x, 1.49, 2.41, 0.981, 3, 2)
  downpipe(k, -4.61, 4)
}

export default {
  id: 'w119578565',
  name: 'Mond Laboratory entrance drum',
  // Leave the crocodile carving on its own pin outside the laboratory.
  view: [103.8, 58.25, 113.101, 70.248, 4.36],
  wall: brick,
  roofRise: 0,
  roof: 'metal:#8e8c82',
  extra(k, b, h) {
    // The surveyed 4 m eaves apply to the annex. The main laboratory has
    // a flat deck at the next level, turning around the drum without a hip.
    // The painted brick shares the stock normal map. Lay it out in metres
    // across both short chords and the long laboratory windows.
    for (let i = 0; i < b.points.length; i++) {
      const [x, z] = b.points[i],
        [u, v] = b.points[(i + 1) % b.points.length]
      k.at((x + u) / 2, 0, (z + v) / 2, Math.atan2(v - z, x - u), () =>
        strip(k, 0, h / 2, 0.008, Math.hypot(x - u, z - v) + 0.006, h, brick)
      )
    }
    highRange(k, [...b.points.slice(9).reverse(), [128.81, 72.438]], h)
    k.at(128.22, 0, 87.57, 0.395, () => {
      k.box(0, 4.802, 0, 7.55, 1.61, 8.08, brick)
      k.box(0, 5.651, 0, 7.75, 0.1, 8.26, kerb)
      k.box(0, 4.921, 4.08, 6.49, 0.828, 0.12, 'perforated:#696963')
      for (const x of [-2.15, 0, 2.15]) k.box(x, 4.918, 4.16, 0.06, 0.862, 0.061, iron)
    })
  },
  facade(k, { x, z, w, h }) {
    if (x > 134) return true // Mond and Balfour share these returns.
    k.box(0, 0.076, 0.039, w + 0.026, 0.169, 0.115, kerb)
    if (z > 80 || (x > 131 && z > 76)) {
      k.box(0, h - 0.046, 0, w + 0.046, 0.108, 0.155, coping)
      rail(k, w, h)
    }
    if (z < 63) {
      for (const u of [-2.36, 2.36]) {
        factoryLight(k, u, 1.03, 3.45, 0.85, 5, 2)
        factoryLight(k, u, 3.87, 3.45, 1.37, 5, 3)
      }
      // On the sloping north court the kerb follows the exposed footing.
      k.box(0, -0.53, 0.021, w, 1.109, 0.11, 'paintedStock:#ccbea4')
      downpipe(k, 0, 6.16)
    } else if (x < 114 && z < 65) {
      factoryLight(k, 1.015, 1.29, 0.54, 3.94, 1, 10)
      factoryLight(k, -0.344, 1.29, 0.548, 3.94, 1, 10)
      downpipe(k, -1.752, 6.22)
    } else if (x < 114) {
      const l = -w / 2
      k.at(l + 0.227, 1.968, 0, 0, () => crocodile(k))
      factoryLight(k, l + 1.951, 1.265, 0.632, 0.674, 1, 1)
      downpipe(k, l + 2.82, 5.53)
      factoryLight(k, l + 3.824, 0.86, 0.777, 0.804, 1, 1)
      factoryLight(k, l + 4.64, 3.846, 3.26, 1.39, 5, 3)
      k.box(l + 4.933, 3.227, 0.035, 0.238, 0.222, 0.089, 'perforated:#5e5950')
      k.box(l + 8.986, 3.151, 0.239, 7.68, 0.175, 0.526, kerb)
      for (const u of [l + 7.12, l + 10.83]) factoryLight(k, u, 0.55, 3.56, 2.481, 5, 4)
    } else if (x < 122) {
      k.box(0, 3.135, 0.242, w + 0.027, 0.136, 0.55, kerb)
      factoryLight(k, -8.965, 0.545, 2.354, 2.47, 4, 4)
      factoryLight(k, -6.65, 0.1, 1.893, 2.887, 2, 3)
      k.box(-6.65, 1.081, 0.13, 1.866, 0.18, 0.061, iron)
      for (let j = 0; j < 4; j++) factoryLight(k, -3.626 + j * 3.92, 0.546, 3.718, 2.48, 5, 4)
      downpipe(k, 9.956, 3.064)
    } else if (z > 90) rear(k, w)
    else if (w > 10) {
      for (let i = 0; i < 5; i++) {
        const u = -7.73 + i * 3.84
        factoryLight(k, u, 1.13, 2.893, 1.215, 4, 2)
        if (i > 1) factoryLight(k, u, 3.81, 2.893, 1.374, 4, 3)
      }
      k.at(-6.731, 0, 0, 0, () => {
        k.box(0, h - 0.046, 0, 6.102, 0.108, 0.155, coping)
        rail(k, 6.09, h)
      })
      downpipe(k, 5.73, 5.94)
    } else k.box(0, 2.83, 0.04, 1.74, 0.717, 0.084, 'perforated:#5d5e5b')
    return true
  },
} satisfies BuildingDetail
