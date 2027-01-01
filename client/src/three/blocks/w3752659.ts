import type { Kit } from '../kit'
import { coat, sheet } from '../regional/homeFinish'
import { onPlot, wall, type Plot } from '../regional/millRoadWork'
import { sheet as face, type P3 } from '../regional/placeParts'
import { axis, mastX, mastZ, stair } from '../regional/places/plans/abbeyLeisure'
import type { BuildingDetail } from './types'

// Abbey Pool from the Pool Way car park. The August view resolves the
// stair and rear wing, the February view the entrance and steelwork.
// https://www.geograph.org.uk/photo/8390484
// https://www.geograph.org.uk/photo/8251721
const white = 'enamel:#ebe9df'
const silver = 'metal:#b2b6b6'
const rail = 'metal:#858e93'
const skin = 'ribbedMetal:#e5e6e2'
const roof = 'ribbedMetal:#aab0b0'
const dark = 'metal:#474c4e'
const brick = coat('brick:#aa5438')
const lettering = { font: 'Arial, sans-serif', weight: 800, height: 0.94 }

// The main eaves fall away from a continuous barrel vault. Use the
// measured lower eaves behind the stairs and the flat-roofed west wing.
function hall(plot: Plot) {
  const { k } = plot
  const base = plot.foot([0, 0], [21.11, 0])
  for (const [l, r, a, b] of [
    [0, 6.48, 6.79, 7.33],
    [10.53, 21.11, 7.33, 6.54],
  ]) {
    const mid = (l + r) / 2
    // Horizontal folds, with a closer joint either side of each poster.
    face(
      k,
      [
        [l, a, 0],
        [l, base, 0],
        [r, base, 0],
        [r, b, 0],
      ],
      skin
    )
    k.box(mid, -0.029, -0.04, r - l, 0.284, 0.11, 'stone:#ded6c4')
    for (let i = 0; i < 11; i++) k.box(mid, 0.38 + 0.59 * i, 0.006, r - l, 0.014, 0.01, '#b8bcb9')
    const n = l === 0 ? 2 : 3
    for (let i = 0; i <= n; i++) {
      const x = l + (i * (r - l)) / n,
        h = a + ((b - a) * i) / n
      k.box(x, h / 2, 0.004, 0.079, h, 0.069, 'metal:#d1d3ce')
      for (let j = 0; j < 6; j++) k.box(x, 0.64 + 1.05 * j, 0.045, 0.12, 0.03, 0.014, silver)
    }
    k.box(
      mid,
      (a + b) / 2,
      0.01,
      Math.hypot(r - l, b - a) + 0.17,
      0.141,
      0.23,
      white,
      0,
      0,
      Math.atan2(b - a, r - l)
    )
    face(
      k,
      [
        [l, a, 0.07],
        [r, b, 0.07],
        [r, b, -69],
        [l, a, -69],
      ],
      roof
    )
    face(
      k,
      [
        [r, base, -69],
        [l, base, -69],
        [l, a, -69],
        [r, b, -69],
      ],
      skin
    )
  }
  face(
    k,
    [
      [6.48, 7.33, 0],
      [10.53, 7.33, 0],
      [10.53, 7.33, -69],
      [6.48, 7.33, -69],
    ],
    roof
  )
  sheet(k, 10.53, 6.48, base, 7.33, -69, skin)
  // Return beside the glazed stair and the long side elevations.
  face(
    k,
    [
      [0, base, -7.65],
      [0, base, 0],
      [0, 6.79, 0],
      [0, 6.79, -7.65],
    ],
    skin
  )
  for (const z of [-7.62, -3.82, -0.02]) k.box(-0.019, 3.36, z, 0.06, 6.75, 0.09, silver)
  face(
    k,
    [
      [-3.84, 6.48, -7.65],
      [0, 6.79, -7.65],
      [0, 6.79, -69],
      [-3.84, 6.48, -69],
    ],
    roof
  )
  face(
    k,
    [
      [0, base, -69],
      [-3.84, base, -69],
      [-3.84, 6.48, -69],
      [0, 6.79, -69],
    ],
    skin
  )
  for (const [x, y, z, depth, side] of [
    [21.11, 6.54, 0, 69, 1],
    [-3.84, 6.48, -69, 61.35, -1],
  ]) {
    k.at(x, 0, z, (side * Math.PI) / 2, () => {
      sheet(k, 0, depth, base, y, 0, skin)
      k.box(depth / 2, y, -0.02, depth + 0.15, 0.14, 0.22, white)
      const bays = Math.round(depth / 3.84)
      for (let i = 0; i < bays; i++) {
        const w = depth / bays
        k.box(i * w, y / 2, 0.016, 0.088, y, 0.076, silver)
        if (i < 2 || i >= bays - 2) continue
        k.box((i + 0.5) * w, 4.92, 0.028, w - 0.29, 1.27, 0.09, 'glass:#495e63')
        k.box((i + 0.5) * w, 4.29, 0.055, w - 0.17, 0.096, 0.18, silver)
        k.box((i + 0.5) * w, 4.92, 0.078, 0.054, 1.28, 0.06, silver)
      }
    })
  }
  for (const [p, q] of [
    [
      [-17, 7.65],
      [-3.84, 7.65],
    ],
    [
      [-3.84, 60.86],
      [-17, 60.86],
    ],
    [
      [-17, 60.86],
      [-17, 7.65],
    ],
  ] as const)
    wall(plot, {
      p: [...p],
      q: [...q],
      tops: 3.63,
      paint: brick,
      dress: (w) => k.box(w / 2, 3.64, -0.04, w + 0.12, 0.105, 0.26, rail),
    })
  face(
    k,
    [
      [-17, 3.61, -7.65],
      [-3.84, 3.61, -7.65],
      [-3.84, 3.61, -60.86],
      [-17, 3.61, -60.86],
    ],
    'aggregate:#726e66'
  )
  for (let i = 0; i < 7; i++) {
    const x = -15.67 + 1.17 * i
    k.box(x, 1.97, -7.63, 0.425, 1.78, 0.036, 'glass:#424744')
    k.box(x, 1.08, -7.59, 0.47, 0.056, 0.13, 'stone:#99938a')
  }
  k.box(-10.4, 3.35, -7.602, 13.05, 0.029, 0.04, dark)
  k.box(-10.36, 3, -7.56, 0.4, 0.32, 0.19, rail)
  k.box(-10.36, 3, -7.455, 0.317, 0.188, 0.042, 'glass:#cfd0ba')
  for (let i = 0; i <= 11; i++) k.box(-5.71 + i * 0.157, 4.53, -7.59, 0.024, 2.21, 0.028, dark)
  k.box(-4.836, 5.64, -7.59, 1.795, 0.036, 0.052, dark)
}

// Open steel flight in the recess between the old brick wall and the pool.
function staircase({ k, floor }: Plot) {
  k.box(-1.92, 3.1, -9.19, 3.84, 6.88, 0.193, '#2d3d40')
  k.box(-3.766, 3.1, -8.388, 0.131, 6.88, 1.52, '#384849')
  k.box(-0.061, 3.1, -8.388, 0.12, 6.88, 1.52, '#495556')
  k.box(-1.92, 6.434, -8.395, 3.84, 0.122, 1.493, rail)
  k.box(-1.92, 3.091, -8.395, 3.84, 0.146, 1.493, rail)
  k.rod(-3.722, 3.241, -8.374, -2.109, 6.334, -8.374, 0.058, 'metal:#819397', 5)
  k.rod(-0.389, 3.203, -8.374, -2.109, 6.334, -8.374, 0.058, 'metal:#73888b', 5)
  sheet(k, -3.84, 0, -0.46, 6.48, -7.67, 'plateGlass:#77999c')
  face(
    k,
    [
      [-3.84, 6.48, -7.65],
      [0, 6.48, -7.65],
      [0, 6.79, -7.65],
    ],
    skin
  )
  for (const x of [-3.84, -2.58, -1.29, -0.04]) k.box(x, 3.12, -7.591, 0.083, 6.73, 0.12, silver)
  k.box(-1.92, 6.478, -7.61, 3.84, 0.129, 0.166, white)
  k.box(-0.635, 5.33, -7.564, 1.22, 0.071, 0.107, silver)
  k.box(-0.634, 4.08, -7.541, 1.08, 0.079, 0.115, rail)
  k.box(-1.006, 4.12, -7.443, 0.177, 0.047, 0.066, dark)
  k.box(-1.92, 3.09, -7.005, 3.84, 0.154, 1.28, rail)
  for (let i = 0; i < 7; i++) k.box(-0.644, 3.21 + i * 0.149, -6.387, 1.224, 0.016, 0.016, rail)
  k.box(-0.644, 4.14, -6.387, 1.264, 0.041, 0.053, silver)
  k.box(-0.644, 4.156, -6.35, 1.117, 0.028, 0.021, 'enamel:#aba660')
  const low = floor(stair, 3.12)
  for (let i = 0; i < 17; i++) {
    const y = low + ((3.16 - low) * (i + 1)) / 17
    k.box(stair, y - 0.031, -3.217 - i * 0.19, 1.247, 0.061, 0.204, silver)
  }
  for (const x of [stair - 0.645, stair + 0.645]) {
    const rise = 3.16 - low
    k.box(x, low + rise / 2, -4.737, 0.084, 0.18, Math.hypot(3.23, rise), rail, Math.atan2(rise, 3.23))
    k.rod(x, low + 0.99, -3.12, x, 4.15, -6.35, 0.031, silver)
    k.rod(x, low + 0.52, -3.12, x, 3.68, -6.35, 0.019, rail)
    for (let i = 0; i <= 4; i++) {
      k.box(x, low + (rise * i) / 4 + 0.45, -3.12 - (3.23 * i) / 4, 0.044, 1.12, 0.052, silver)
    }
    k.box(x, 1.45, -6.39, 0.082, 3.46, 0.094, rail)
    k.box(x, 4.15, -6.98, 0.047, 0.052, 1.28, silver)
  }
}

// The curved roof and the smaller suspended entrance canopy have different
// radii and share one centreline. Draw each arch at constant arc intervals.
function vault(
  k: Kit,
  half: number,
  spring: number,
  rise: number,
  front: number,
  back: number,
  ribs: number[]
) {
  const radius = (half * half + rise * rise) / (2 * rise)
  const arc = Math.asin(half / radius)
  const at = (i: number, z: number): P3 => {
    const angle = arc * (i / 8 - 1)
    return [axis + radius * Math.sin(angle), spring + rise + radius * (Math.cos(angle) - 1), z]
  }
  const high = back < 0
  for (let i = 0; i < 16; i++) {
    face(k, [at(i, front), at(i + 1, front), at(i + 1, back), at(i, back)], high ? roof : 'plateGlass:#d3dcdd')
    if (high)
      for (const z of [0, -69]) {
        const a = at(i, z),
          b = at(i + 1, z)
        const panel: P3[] = [[a[0], spring, z], [b[0], spring, z], b, a]
        face(k, z === 0 ? panel : panel.reverse(), 'metal:#cdd2cf')
      }
    for (const z of ribs) k.rod(...at(i, z), ...at(i + 1, z), z === front ? 0.056 : 0.032, white, 5)
  }
  for (const x of [axis - half, axis, axis + half]) {
    k.box(x, x === axis ? spring + rise : spring, (front + back) / 2, 0.082, 0.089, front - back, white)
  }
}

function truss(k: Kit) {
  vault(k, 2.49, 7.31, 1.96, 1.955, -69, [1.955, 0, -17, -34, -51, -69])
  vault(k, 2.827, 3.28, 0.75, 4.576, 0, [4.576, 3.156, 2.12, 1.06, 0])
  for (const x of mastX) {
    const side = x < axis ? -1 : 1
    k.cyl(x, 8.205, mastZ, 0.093, 0.098, 17.01, white, 10)
    k.cyl(x, 16.71, mastZ, 0.098, 0.098, 0.046, dark, 10)
    const tip = axis + side * 1.598
    k.rod(tip, 8.57, 5.69, tip, 8.57, 0, 0.094, white)
    k.rod(tip, 8.57, 5.69, tip, 5.55, mastZ, 0.087, white)
    k.rod(tip, 5.55, mastZ, tip, 5.55, 0, 0.081, white)
    k.rod(tip, 5.55, mastZ, tip, 8.57, 0.28, 0.054, white)
    k.rod(tip, 8.57, 5.69, axis + side * 0.075, 5.55, mastZ, 0.065, white)
    for (const y of [3.24, 5.55, 8.57, 13.35]) k.box(x - 0.122 * side, y, mastZ, 0.34, 0.147, 0.143, silver)
    k.rod(x, 13.35, mastZ, axis + side * 2.82, 3.28, 4.576, 0.011, rail, 4)
    k.box(x, 3.246, 2.31, 0.096, 0.131, 4.58, white)
  }
  k.rod(mastX[0], 13.35, mastZ, mastX[1], 13.35, mastZ, 0.057, white)
  k.rod(axis - 1.61, 5.55, mastZ, axis + 1.61, 5.55, mastZ, 0.057, white)
  for (const z of [5.69, mastZ, 0.58]) {
    k.rod(axis - 1.69, 8.57, z, axis + 1.69, 8.57, z, 0.071, white)
    if (z === 0.58) continue
    const back = z === 5.69 ? mastZ : 0.58
    k.rod(axis - 1.6, 8.57, z, axis + 1.6, 8.57, back, 0.041, white, 5)
    k.rod(axis + 1.6, 8.57, z, axis - 1.6, 8.57, back, 0.041, white, 5)
  }
  k.rod(axis - 2.82, 3.28, 4.576, axis + 2.82, 3.28, 4.576, 0.039, white)
}

// AccessAble measured a 1.40 m entrance, reception 6 m in, and both
// sections of the lowered counter. The doors stay closed in the walk.
function foyer({ k, floor }: Plot) {
  const y = floor(axis) + 0.019
  k.at(axis, y, 0, 0, () => {
    // Keep the mat at the threshold while the lobby rises with the site.
    k.box(0, -0.038, -3.9, 5.93, 0.16, 7.8, '#696966', 0.011)
    k.box(0, 0.009, -0.66, 2.52, 0.018, 1.34, '#474b4b', 0.011)
    k.box(0, 1.58, -7.8, 6, 3.2, 0.14, '#625e55')
    k.box(0, 3.19, -3.9, 6, 0.11, 7.86, '#54524e')
    for (const side of [-1, 1]) {
      k.box(side * 2.93, 1.53, -3.91, 0.12, 3.27, 7.78, '#55544b')
      k.box(side * 2.859, 0.105, -3.91, 0.042, 0.156, 7.78, '#3c403c', 0.011)
      k.box(side * 2.456, 1.53, -0.18, 0.926, 3.27, 0.18, '#797669')
      k.box(side * 1.98, 1.53, -0.126, 0.086, 3.23, 0.265, silver)
      k.box(side * 1.24, 3.112, -3.087, 0.26, 0.059, 1.97, '#ece9d3')
    }
    k.at(0, 0.066, -6.21, 0, () => {
      k.box(-0.6, 0.53, 0, 2.23, 1.017, 0.56, '#866d4f')
      k.box(-0.6, 1.038, 0, 2.294, 0.044, 0.67, '#d2c7a6')
      k.box(-0.6, 0.061, 0.289, 2.23, 0.133, 0.039, dark)
      // Leave knee clearance under the lowered section.
      k.box(1.034, 0.357, -0.226, 1.032, 0.716, 0.085, '#65513f')
      k.box(1.505, 0.357, 0, 0.087, 0.719, 0.565, '#866d4f')
      k.box(1.034, 0.738, 0, 1.094, 0.044, 0.67, '#d2c7a6')
      k.sign(-0.824, 0.63, 0.303, 1.417, 0.221, 'RECEPTION', 'transparent', '#faf9ed', 0, lettering)
      k.box(-1.231, 1.072, 0.102, 0.228, 0.019, 0.305, '#544c41')
      k.box(-1.231, 1.089, 0.111, 0.202, 0.016, 0.273, '#dcd5c3')
      k.box(-1.231, 1.106, -0.016, 0.112, 0.019, 0.042, silver)
      k.box(-0.448, 1.18, 0.03, 0.071, 0.24, 0.066, dark)
      k.box(-0.448, 1.35, 0.03, 0.518, 0.31, 0.054, '#222825')
      // One 950 mm swing gate next to the desk. Keep the back wall plain.
      for (const u of [1.686, 2.76]) {
        k.box(u, 0.499, 0, 0.124, 1.011, 0.39, silver)
        k.box(u, 1.028, 0, 0.124, 0.051, 0.39, dark)
      }
      k.box(2.223, 0.603, 0, 0.916, 0.528, 0.034, 'glass:#547977')
      k.box(2.223, 0.888, 0, 0.947, 0.049, 0.067, silver)
      k.box(2.223, 0.373, 0, 0.947, 0.035, 0.069, silver)
      k.box(2.225, 1.39, -1.407, 1.181, 2.79, 0.087, '#374644')
      k.box(2.225, 2.382, -1.346, 1.144, 0.33, 0.042, '#345747')
      k.sign(2.225, 2.382, -1.306, 1.011, 0.161, 'POOL  /  GYM', 'transparent', '#ece9db', 0, lettering)
    })
    for (const z of [-2.39, -3.09, -3.79]) {
      k.box(-2.57, 0.232, z, 0.276, 0.402, 0.46, rail)
      k.box(-2.57, 0.442, z, 0.52, 0.091, 0.561, '#3a6359')
      k.box(-2.789, 0.662, z, 0.074, 0.4, 0.561, '#3a6359')
    }
    // Low table beside the reception seats, clear of the central route.
    k.cyl(-1.736, 0.054, -3.09, 0.219, 0.241, 0.044, rail, 10)
    k.cyl(-1.736, 0.419, -3.09, 0.049, 0.056, 0.738, silver, 8)
    k.cyl(-1.736, 0.801, -3.09, 0.408, 0.408, 0.049, '#c8b894', 14)
    sheet(k, -1.97, 1.97, 0.012, 2.22, -0.13, 'plateGlass:#92a9ab')
    for (const x of [-1.86, -1.49, -0.72, 0, 0.72, 1.49, 1.86]) {
      k.box(x, 1.108, -0.079, 0.049, 2.215, 0.102, silver)
    }
    for (const h of [0.061, 2.182]) k.box(0, h, -0.079, 3.83, 0.098, 0.096, silver)
    k.box(0, 2.302, -0.075, 3.96, 0.178, 0.15, silver)
    for (const x of [-0.357, 0.357]) k.box(x, 1.024, -0.066, 0.655, 0.176, 0.045, 'enamel:#0e77aa')
    k.box(1.132, 1.366, -0.083, 0.451, 0.523, 0.035, '#679731')
    k.tri([1.022, 1.732, -0.05], [1.242, 1.732, -0.05], [1.132, 1.915, -0.05], '#d8bd43')
    k.box(1.132, 1.821, -0.031, 0.018, 0.071, 0.014, dark)
    k.box(1.132, 1.756, -0.031, 0.019, 0.019, 0.014, dark)
    k.sign(1.132, 1.366, -0.057, 0.4, 0.116, 'WELCOME', 'transparent', '#f6f4dc', 0, lettering)
    k.box(-1.11, 1.267, -0.084, 0.449, 0.57, 0.041, '#d1cbbd')
    for (let j = 0; j < 6; j++)
      k.box(-1.11, 1.421 - j * 0.063, -0.054, j % 3 ? 0.343 : 0.282, 0.015, 0.008, '#686b67')
    k.box(0, 2.767, -0.054, 3.997, 0.786, 0.064, dark)
    for (let i = 0; i < 13; i++) k.box(0, 2.39 + i * 0.062, 0.001, 4.021, 0.029, 0.099, silver, 0.27)
    k.box(0, 3.256, -0.041, 4.047, 0.184, 0.156, silver)
    k.box(0, 4.59, -0.179, 4.046, 2.53, 0.091, 'glass:#486c70')
    for (let i = -2; i <= 2; i++) k.box(i * 0.98, 4.59, -0.083, 0.051, 2.53, 0.121, silver)
    k.box(0, 5.87, -0.067, 4.065, 0.104, 0.16, silver)
    k.box(0, 6.627, -0.08, 4.072, 1.531, 0.131, skin)
    k.cyl(0, 6.843, 0.018, 0.473, 0.473, 0.093, rail, 24, Math.PI / 2)
    k.cyl(0, 6.843, 0.065, 0.412, 0.412, 0.012, dark, 24, Math.PI / 2)
    for (let i = -5; i <= 5; i++) {
      const b = i * 0.074
      k.box(0, 6.843 + b, 0.077, 2 * Math.sqrt(0.41 ** 2 - b * b), 0.029, 0.047, silver)
    }
  })
}

// The 2026 title board replaces the earlier green lettering. Use original
// pictograms for the changing activity panels and suspended banner.
function graphics(k: Kit) {
  k.box(15.635, 4.245, 0.078, 3.19, 2.53, 0.057, '#e6e5e8')
  for (const [label, y, w] of [
    ['ABBEY', 4.72, 1.06],
    ['LEISURE COMPLEX', 4.249, 3.04],
  ] as const) {
    k.sign(15.635, y, 0.123, w, 0.58, label, 'transparent', '#322f34', 0, lettering)
  }
  k.sign(16.684, 3.336, 0.123, 0.85, 0.258, 'BETTER', 'transparent', '#40723a', 0, lettering)
  const posters = [
    [1.77, 'GYM', '#536171', '#98afc7'],
    [4.925, 'FITNESS CLASSES', '#332945', '#a04d65'],
    [12.3, '3G PITCH', '#576334', '#9cac49'],
    [15.58, 'SWIMMING LESSONS', '#2b536b', '#80b3bf'],
    [19.08, 'SWIMMING', '#2d5882', '#719fca'],
  ] as const
  for (const [i, [x, title, base, accent]] of posters.entries()) {
    k.at(x, 1.79, 0.089, 0, () => {
      k.box(0, 0, -0.022, 2.604, 1.557, 0.044, base)
      face(
        k,
        [
          [-1.3, -0.778, 0.006],
          [1.3, -0.778, 0.006],
          [1.3, 0.778, 0.006],
          [0.658, 0.778, 0.006],
        ],
        accent
      )
      const w = 0.34 + title.length * 0.072
      k.sign(-1.2 + w / 2, 0.533, 0.022, w, 0.324, title, 'transparent', '#faf9ee', 0, lettering)
      if (i === 0) {
        k.box(0.3, -0.135, 0.045, 1.18, 0.099, 0.026, white, 0, 0, 0.365)
        for (const s of [-1, 1]) {
          for (const d of [0.349, 0.486]) {
            k.box(
              0.3 + s * d,
              -0.135 + s * d * 0.382,
              0.064,
              0.112,
              d < 0.4 ? 0.589 : 0.417,
              0.039,
              white,
              0,
              0,
              0.365
            )
          }
        }
      } else if (i === 1) {
        // Two wheels and a leaning rider distinguish the class poster.
        for (const u of [-0.269, 0.789]) {
          k.cyl(u, -0.36, 0.048, 0.243, 0.243, 0.024, white, 16, Math.PI / 2)
          k.cyl(u, -0.36, 0.068, 0.184, 0.184, 0.024, base, 16, Math.PI / 2)
        }
        k.cyl(0.552, 0.377, 0.057, 0.146, 0.146, 0.021, white, 12, Math.PI / 2)
        k.rod(0.396, 0.252, 0.054, -0.07, -0.015, 0.054, 0.08, white, 6)
        k.rod(0.4, 0.252, 0.054, 0.72, -0.039, 0.054, 0.044, white, 5)
        k.rod(-0.077, -0.004, 0.054, 0.325, -0.179, 0.054, 0.049, white, 5)
        k.rod(0.325, -0.179, 0.054, 0.19, -0.472, 0.054, 0.044, white, 5)
      } else if (i === 2) {
        k.cyl(0.259, -0.094, 0.034, 0.402, 0.402, 0.032, white, 20, Math.PI / 2)
        for (let j = 0; j < 6; j++) {
          const a = (j * 2 * Math.PI) / 5
          const r = j === 5 ? 0 : 0.3
          k.cyl(
            0.259 + r * Math.cos(a),
            -0.094 + r * Math.sin(a),
            0.057,
            0.102,
            0.102,
            0.017,
            dark,
            5,
            Math.PI / 2,
            0,
            a
          )
        }
      } else {
        k.cyl(0.59, 0.064, 0.043, 0.144, 0.144, 0.025, white, 12, Math.PI / 2)
        k.rod(-0.34, -0.183, 0.04, 0.123, 0.147, 0.04, 0.048, white, 5)
        k.rod(0.123, 0.147, 0.04, 0.426, -0.21, 0.04, 0.059, white, 5)
        for (let j = 0; j < 10; j++) {
          const u = -0.861 + 0.19 * j
          k.box(u, -0.36, 0.043, 0.221, 0.061, 0.024, white, 0, 0, j % 2 ? 0.43 : -0.43)
        }
      }
    })
  }
  k.box(axis, 2.67, 4.57, 3.356, 1.062, 0.042, '#d7d6c3')
  k.box(axis - 1.19, 2.686, 4.601, 0.948, 1.015, 0.017, '#86ad4a')
  for (const [i, colour] of ['#ca7959', '#4884a0', '#b75951'].entries()) {
    const x = axis - 0.284 + i * 0.737
    face(
      k,
      [
        [x - 0.448, 2.367, 4.613],
        [x + 0.261, 2.367, 4.613],
        [x + 0.449, 3.125, 4.613],
        [x - 0.257, 3.125, 4.613],
      ],
      i === 1 ? '#97c6cb' : '#e1cec2'
    )
    k.cyl(x + 0.032, 2.971, 4.634, 0.091, 0.091, 0.018, colour, 10, Math.PI / 2)
    k.rod(x - 0.073, 2.539, 4.634, x + 0.011, 2.814, 4.634, 0.087, colour, 5)
    k.rod(x, 2.791, 4.634, x - 0.224, i === 1 ? 2.753 : 2.943, 4.634, 0.029, colour, 5)
    k.rod(x, 2.791, 4.634, x + 0.215, i === 2 ? 3.061 : 2.652, 4.634, 0.029, colour, 5)
  }
  for (const [label, y] of [
    ['SHOW UP YOUR', 2.849],
    ['WAY TODAY', 2.643],
  ] as const)
    k.sign(axis - 1.252, y, 4.623, 0.786, 0.208, label, 'transparent', '#faf8ec', 0, lettering)
  for (const x of [axis - 1.601, axis + 1.601]) k.rod(x, 3.2, 4.573, x, 3.28, 4.573, 0.014, rail)
}

const model: BuildingDetail = {
  id: 'w3752659',
  name: 'Abbey Leisure Complex',
  aliases: ['Abbey Pool', 'Abbey Leisure Centre'],
  view: [2574.27, -548.23, 2558.57, -569.64, 4.1],
  eaves: 6.7,
  roofRise: 2.57,
  wall: skin,
  roof,
  mass(k, site) {
    onPlot(k, site, site.points[2], site.points[3], (plot) => {
      hall(plot)
      staircase(plot)
      foyer(plot)
      truss(k)
      graphics(k)
    })
    return true
  },
}

export default model
