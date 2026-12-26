import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'

// Austin Building, Adams, Holden & Pearson. The white steel frames,
// entrance and stair light follow the east view of 11 September 2000.
// https://www.cambridge2000.com/cambridge2000/html/0009/P9112478.html
// Cockcroft junction and north wall on 12 September 2020.
// https://www.phase-trans.msm.cam.ac.uk/2021/Dept/index.html
// Both faces of the stair tower in the October 2022 walk, photos 32 and 36.
// https://thecambridgeplacebook.com/a-tale-of-two-sites-part-i-new-museums-site/
// The University Reporter records plans to improve the exposed gable in 2026–27.
// https://www.admin.cam.ac.uk/reporter/2025-26/weekly/6835/section1.shtml
const stock = 'stock:#c3ac92'
const darker = 'stock:#9d856c'
const coping = 'stone:#d5c09a'
const white = '#e5e5de'
const pipe = 'metal:#49525a'
const copper = 'metal:#7eaa9c'
const eaves = 16.8

function steel(k: Kit, x: number, y: number, w: number, h: number, paired = false) {
  k.box(x, y, 0.021, w + 0.092, h + 0.103, 0.07, white)
  panel(k, x, y, 0.064, w - 0.061, h - 0.037, 'glass:#435263')
  const columns = paired ? 4 : 2
  for (let i = 1; i < columns; i++)
    panel(k, x + w * (i / columns - 0.5), y, 0.072, i === 2 ? 0.068 : 0.042, h, white)
  for (const side of [-1, 1]) panel(k, x, y + side * h * 0.321, 0.078, w, 0.046, white)
}

function stair(k: Kit, x: number, y: number, w: number, h: number, cols: number) {
  k.box(x, y, 0.026, w + 0.182, h + 0.175, 0.118, white)
  panel(k, x, y, 0.096, w, h, 'glass:#4d616e')
  for (let i = 1; i < cols; i++) panel(k, x + w * (i / cols - 0.5), y, 0.109, i % 2 ? 0.038 : 0.062, h, white)
  for (let i = 1; i < 21; i++) panel(k, x, y + h * (i / 21 - 0.5), 0.119, w, i % 7 ? 0.035 : 0.132, white)
}

function entrance(k: Kit) {
  k.box(0, 2.018, 0.04, 2.278, 4.182, 0.122, 'stone:#b69c71')
  k.box(0, 1.711, 0.076, 1.985, 3.482, 0.121, '#473e35')
  panel(k, 0, 2.831, 0.143, 1.839, 0.926, 'glass:#293438')
  k.box(0, 2.282, 0.123, 1.994, 0.164, 0.111, white)
  for (const side of [-1, 1]) {
    const x = side * 0.475
    k.box(x, 1.095, 0.142, 0.935, 2.186, 0.073, 'metal:#c6c6b6')
    panel(k, x, 1.266, 0.195, 0.775, 1.672, 'glass:#3c4b4c')
    for (const y of [0.974, 1.118]) k.box(x, y, 0.206, 0.788, 0.046, 0.046, white)
  }
  k.box(0, 0.029, 0.091, 2.218, 0.087, 0.253, coping)
  // Metal room plaques flank the entrance. Omit the changing occupants.
  k.box(-1.788, 2.126, 0.069, 0.592, 0.385, 0.111, 'metal:#504536')
  for (let i = 0; i < 3; i++) panel(k, -1.788, 2.033 + i * 0.082, 0.138, 0.396, 0.018, '#bfada2')
  k.box(1.848, 1.357, 0.074, 1.195, 0.252, 0.095, '#cac5b9')
  k.box(1.995, 1.918, 0.076, 0.808, 0.698, 0.102, 'enamel:#903b30')
}

// One more closely spaced course of lights sits between continuous stone bands.
function atticCourse(k: Kit, start: number, end: number, count: number) {
  const w = end - start,
    centre = (end + start) / 2
  for (const y of [13.046, 15.418]) k.box(centre, y, 0.059, w, 0.231, 0.25, coping)
  for (let i = 0; i < count; i++) steel(k, start + ((i + 0.5) * w) / count, 14.235, 1.022, 2.021)
  k.box(centre, 16.762, 0.004, w, 0.087, 0.29, darker)
  for (const y of [17.292, 17.772]) k.box(centre, y, -0.296, w, 0.034, 0.033, pipe)
  for (let i = 0; i <= count; i++) k.box(start + (i * w) / count, 17.253, -0.296, 0.037, 1.062, 0.034, pipe)
}

function east(k: Kit, w: number) {
  const stop = 13.426
  atticCourse(k, -w / 2, stop, 19)
  for (let i = 0; i < 10; i++) {
    const u = -16.027 + 2.472 * i
    for (const y of [1.926, 6.047, 10.095]) steel(k, u, y, 1.221, 2.227)
    if (i === 6) {
      panel(k, u, 2.625, 0.086, 1.212, 0.821, white)
      for (let j = -2; j <= 2; j++) panel(k, u, 2.624 + j * 0.091, 0.101, 0.9, 0.038, '#a89e8d')
    }
  }
  for (const y of [6.047, 10.095]) steel(k, 10.42, y, 2.384, 2.227, true)
  k.box(-1.908, 4.036, 0.029, 30.5, 0.083, 0.095, darker)
  // The hoppers fall between the tightly spaced attic lights.
  for (const x of [-7.557, 5.355]) {
    k.cyl(x, 7.671, 0.126, 0.084, 0.084, 15.487, pipe, 8)
    k.box(x, 15.292, 0.113, 0.571, 0.287, 0.266, pipe)
    for (const y of [3.827, 7.876, 11.963]) k.box(x, y, 0.134, 0.208, 0.091, 0.194, pipe)
  }
  k.at(10.42, 0, 0, 0, () => entrance(k))
  const centre = (stop + w / 2) / 2
  stair(k, centre, 8.636, 3.037, 7.782, 8)
  for (const y of [4.287, 12.829]) k.box(centre, y, 0.063, 3.572, 0.379, 0.285, 'stone:#a69780')
  // A way through the stair is visible in 2000. The present map is solid here.
  k.box(centre, 1.927, 0.034, 3.477, 4.113, 0.134, '#3a3836')
  for (let i = -6; i <= 6; i++) panel(k, centre + i * 0.247, 1.968, 0.116, 0.036, 3.885, 'metal:#625e54')
  k.box(centre, 3.88, 0.118, 3.489, 0.162, 0.212, pipe)
}

function west(k: Kit, w: number) {
  const left = -w / 2
  const end = left + 7.51
  atticCourse(k, end, w / 2, 16)
  for (let i = 0; i < 10; i++)
    for (const y of [1.926, 6.047, 10.095]) {
      if (i === 0 && y < 7) continue
      steel(k, end + 1.27 + i * 2.698, y, 1.222, 2.221)
    }
  // Tower behind the exposed returns of the former low annexe.
  k.box(left + 3.773, 19.829, -3.602, 7.474, 6.255, 7.251, darker)
  k.box(left + 3.755, 22.996, -3.602, 7.672, 0.121, 7.373, coping)
  k.box(left + 1.019, 12.194, -1.419, 2.146, 24.628, 3.016, darker)
  k.box(left + 1.019, 24.542, -1.419, 2.243, 0.119, 3.12, coping)
  const x = left + 4.406
  stair(k, x, 11.891, 2.081, 6.458, 5)
  for (const y of [17.714, 20.682]) steel(k, x, y, 1.242, 1.451)
  k.cyl(left + 2.451, 16.424, 0.195, 0.204, 0.204, 17.103, 'metal:#d6cdbb', 10)
  for (const y of [9.731, 14.9, 20.511, 23.641]) k.box(left + 2.448, y, 0.151, 0.51, 0.072, 0.312, pipe)
  k.box(left + 5.249, 3.329, 0.033, 8.898, 6.75, 0.099, 'paintedStock:#e0cbab')
  for (const u of [left + 1.67, left + 4.99, left + 7.526]) {
    k.box(u, 5.222, 0.073, 1.521, 2.866, 0.093, weathering)
    panel(k, u, 5.202, 0.126, 1.375, 2.792, '#ddd6c7')
  }
  for (const u of [left + 0.531, left + 2.748, left + 3.957, left + 6.198, left + 9.282])
    k.box(u, 3.37, 0.102, 0.226, 6.842, 0.239, stock)
  k.box(left + 4.993, 3.601, 0.108, 9.221, 0.19, 0.213, stock)
  k.box(left + 4.971, 6.791, 0.092, 9.256, 0.228, 0.198, weathering)
  k.cyl(left + 4.993, 3.401, 0.184, 0.05, 0.05, 6.874, pipe, 8)
}

const weathering = 'stock:#a48e72'

function north(k: Kit, w: number) {
  // The old floor and joist lines on the gable, including infilled doorways.
  const left = -w / 2 + 1.057
  const width = 10.756
  const x = left + width / 2
  k.box(x, 7.693, 0.026, width, 9.003, 0.099, 'stock:#ddc9a2')
  panel(k, x, 6.238, 0.088, width - 0.283, 2.945, '#dcd5c8')
  panel(k, x, 10.047, 0.088, width - 0.419, 3.586, '#4e5c6f')
  // Fragments of the white finish cling to the top of the blue wall.
  const torn = [
    0.79, 0.52, 0.72, 0.24, 0.63, 0.47, 0.54, 1.135, 0.61, 0.46, 0.81, 0.688, 0.162, 0.242, 0.137, 0.343, 0.069,
    0.157, 0.054, 0.018,
  ]
  const top = 11.833
  for (let i = 1; i < torn.length; i++) {
    const step = (width - 0.459) / (torn.length - 1)
    const a = left + 0.231 + (i - 1) * step
    const b = a + step
    const edge = (y: number, u: number): [number, number, number] => [u, top - y, 0.099]
    k.tri(edge(0, a), edge(torn[i - 1], a), edge(torn[i], b), '#cbc8bc')
    k.tri(edge(0, a), edge(torn[i], b), edge(0, b), '#cbc8bc')
    if (i < 10)
      k.tri(
        edge(torn[i] + 0.225, b),
        edge(torn[i] + 0.397, b - 0.21),
        edge(torn[i] + 0.441, b + 0.079),
        '#bcb7aa'
      )
  }
  panel(k, x, 8.57, 0.1, width - 0.52, 0.087, '#ab7960')
  panel(k, x, 10.49, 0.109, 1.844, 0.139, '#b28369')
  for (const side of [-1, 1]) panel(k, x + side * 0.833, 9.373, 0.108, 0.124, 2.255, '#b28269')
  for (const y of [7.95, 12.04]) {
    for (let j = 0; j < 14; j++) {
      const u = left + 0.296 + j * 0.785
      k.box(u, y, 0.11, 0.124, 0.227, 0.167, '#574336')
    }
  }
  for (const [u, base] of [
    [x, 3.578],
    [x + 4.111, 3.578],
    [x, 8.18],
  ]) {
    k.box(u, base + 1.123, 0.122, 1.545, 2.283, 0.073, '#80604a')
    panel(k, u, base + 1.116, 0.169, 1.336, 2.153, '#c4c0b6')
  }
  for (const u of [x - 2.337, x + 2.316]) {
    const steel = 'metal:#ada99d'
    k.cyl(u, 1.245, -0.132, 0.363, 0.363, 2.653, steel, 12)
    k.cyl(u, 2.68, 0.064, 0.364, 0.364, 0.749, steel, 12, 1.061)
    k.cyl(u, 2.866, 0.378, 0.316, 0.316, 0.04, '#37342d', 12, 1.061)
  }
  steel(k, x - 0.714, 13.53, 1.521, 0.859)
  steel(k, x + 2.54, 14.401, 1.585, 1.449)
  k.box(x + 2.54, 18.243, -0.032, 1.738, 1.654, 0.102, darker)
  steel(k, x + 2.54, 18.243, 1.585, 1.449)
  k.box(x + 2.54, 12.813, 0.071, 1.779, 0.134, 0.21, pipe)
}

function roof(k: Kit, w: number) {
  // Low copper shoulders along the main range. The survey includes the
  // plant on the eastern half but misses the slender flue on the stair.
  const profile = [
    [0.793, 16.703],
    [1.145, 18.774],
    [1.736, 19.712],
    [2.689, 20.101],
    [10.976, 20.101],
    [12.142, 19.724],
    [12.851, 18.864],
    [13.591, 16.699],
  ]
  const span = w - 3.773
  const centre = -1.887
  for (let i = 1; i < profile.length; i++) {
    const [u, h] = profile[i - 1],
      [v, y] = profile[i]
    const slope = Math.atan2(y - h, v - u)
    k.box(centre, (h + y) / 2, -(u + v) / 2, span, 0.121, Math.hypot(v - u, y - h) + 0.053, copper, slope)
    for (const side of [-1, 1]) {
      const x = centre + (side * span) / 2
      const [[a, ha], [b, hb]] = side > 0 ? [profile[i], profile[i - 1]] : [profile[i - 1], profile[i]]
      k.tri([x, 16.656, -7.16], [x, ha, -a], [x, hb, -b], copper, [
        [7.16, 16.656],
        [a, ha],
        [b, hb],
      ])
    }
  }
  for (const [x, width, h] of [
    [-6.1, 5.73, 1.192],
    [0.747, 7.759, 2.697],
    [8.217, 6.839, 2.104],
  ]) {
    k.box(x, 20.064 + h / 2, -4.827, width, h, 5.118, 'metal:#8d9691')
    k.box(x, 20.083 + h, -4.827, width + 0.138, 0.108, 5.267, pipe)
    for (let y = 20.316; y < 19.861 + h; y += 0.257)
      panel(k, x, y, -2.251, width - 0.173, 0.087, 'metal:#b4bbb2')
  }
  for (const u of [-11.136, -8.865, 7.625]) {
    k.cyl(u, 21.34, -4.594, 0.116, 0.116, 3.536, 'metal:#a5a7a2', 8)
  }
}

export default {
  id: 'w780634444',
  name: 'Austin Building east elevation',
  view: [166.242, 44.946, 140.305, 55.653, 6.8],
  wall: stock,
  eaves,
  roofRise: 0,
  roof: '#837d73',
  facade(k, { a, w }) {
    switch (a[0]) {
      case 146.94:
        east(k, w)
        roof(k, w)
        break
      case 120.54:
        west(k, w)
        break
      case 133.78:
        north(k, w)
        break
    }
    return true
  },
} satisfies BuildingDetail
