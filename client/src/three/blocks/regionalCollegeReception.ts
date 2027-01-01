import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { clear, ribbon, silver } from './scienceParkOfficeParts'
import { lounge } from './scienceParkNorthParts'

const teal = 'render:#0693a5',
  trim = 'metal:#514e59',
  oak = 'wood:#c88f59'
const white = 'matte:#eee8da',
  light = 'light:#fff6dd'
const left = 0,
  right = 4.956,
  height = 2.412,
  post = 2.63

// The campus handbook shows the two counter heights and the clear
// screen behind the wood surround. Local X runs along the counter.
function joinery(k: Kit) {
  k.box(2.917, 3.013, -0.063, 7.339, 1.219, 0.129, teal)
  for (const [x, w] of [
    [-0.377, 0.752],
    [5.774, 1.612],
  ])
    k.box(x, height / 2, -0.063, w, height, 0.129, teal)
  k.box(2.487, 1.611, -0.659, 5.111, 3.902, 0.093, 'render:#ada79f')
  k.at(0, 0, -0.598, 0, () => ribbon(k, 0.149, 4.797, 1.179, 2.359, 5, silver))
  for (let i = 0; i < 6; i++) {
    const x = 0.397 + i * 0.774
    k.box(x, 1.512, -0.568, 0.447, 0.543, 0.019, 'matte:#dedccf')
    k.box(x, 1.691, -0.55, 0.398, 0.133, 0.025, i % 2 ? 'enamel:#4e858b' : 'metal:#536779')
  }
  for (const x of [left, right]) k.box(x, 1.22, -0.328, 0.105, 2.508, 0.656, oak)
  k.box(right / 2, 2.417, -0.072, right, 0.086, 0.199, oak)
  k.box(post, 1.624, -0.026, 0.064, 1.568, 0.125, silver)
  panel(k, right / 2, 1.613, -0.147, right, 1.594, clear)
  for (const [l, r, h] of [
    [0.481, post, 0.835],
    [3.475, right, 1.218],
  ]) {
    const w = r - l,
      m = (r + l) / 2
    k.box(m, 0.064, -0.287, w, 0.128, 0.549, silver)
    k.box(m, (h + 0.089) / 2, -0.25, w, h - 0.127, 0.467, trim)
    k.box(m, 0.146, -0.019, w, 0.037, 0.061, oak)
    k.box(m, h - 0.022, -0.278, w, 0.044, 0.636, oak)
  }
  const rise = 0.383,
    run = 3.475 - post
  k.box(post + run / 2, 0.463, -0.25, run, 0.79, 0.466, trim)
  k.tri([post, 0.837, -0.014], [3.475, 0.837, -0.014], [3.475, 1.227, -0.014], trim)
  k.box(
    post + run / 2,
    1.002,
    -0.278,
    Math.hypot(rise, run) + 0.043,
    0.044,
    0.636,
    oak,
    0,
    0,
    Math.atan2(rise, run)
  )
  k.box(post + run / 2, 0.146, -0.019, run, 0.037, 0.061, oak)
  k.box(post + run / 2, 0.064, -0.287, run, 0.128, 0.549, silver)
  k.sign(2.424, 2.859, 0.011, 4.963, 0.346, 'Cambridge Regional College', 'transparent', '#f8efe5', 0, {
    font: 'Arial,sans-serif',
    height: 1.13,
    raised: true,
  })
  k.sign(4.239, 0.762, 0.018, 1.393, 0.284, 'welcome', 'transparent', '#f4efe7', 0, {
    font: 'Arial,sans-serif',
    height: 1.13,
    raised: true,
  })
}

function equipment(k: Kit) {
  k.box(5.517, 2.367, 0.065, 0.96, 0.622, 0.104, trim)
  k.box(5.517, 2.366, 0.123, 0.891, 0.546, 0.024, 'light:#2789b0')
  for (const [y, h, t] of [
    [2.495, 0.091, 'Welcome to'],
    [2.386, 0.126, 'CAMBRIDGE'],
    [2.283, 0.091, 'REGIONAL COLLEGE'],
  ] as const)
    k.sign(5.517, y, 0.143, 0.793, h, t, 'transparent', '#e9eef4', 0, {
      font: 'Arial,sans-serif',
      height: 1.092,
      border: false,
    })
  k.box(5.806, 1.432, 0.019, 0.313, 1.014, 0.033, 'enamel:#3b6a72')
  for (const [j, word] of ['WELCOME', 'WITAMY', 'HUAN YING', 'BIENVENUTI', 'BIENVENUE', 'WILLKOMMEN'].entries())
    k.sign(5.806, 1.843 - j * 0.112, 0.05, 0.274, 0.063, word, 'transparent', '#f9f5eb', 0, {
      font: 'Arial,sans-serif',
      height: 1.079,
      border: false,
    })
  k.box(5.437, 1.174, 0.048, 0.226, 0.288, 0.114, trim)
  for (const x of [5.168, 5.466]) {
    k.box(x, 1.735, 0.019, 0.256, 0.256, 0.037, 'matte:#e8e4d8')
    k.box(x, 1.789, 0.046, 0.226, 0.072, 0.022, 'enamel:#288a96')
  }
  k.box(5.173, 1.499, 0.093, 0.116, 0.191, 0.142, white)
  for (const [x, y] of [
    [1.816, 0.834],
    [4.292, 1.218],
  ]) {
    k.box(x, y + 0.074, -0.45, 0.044, 0.159, 0.052, silver)
    k.box(x, y + 0.361, -0.45, 0.654, 0.433, 0.047, trim, -0.087)
    k.box(x, y + 0.347, -0.416, 0.106, 0.149, 0.019, silver)
    k.box(x - 0.351, y + 0.164, -0.292, 0.179, 0.281, 0.034, white)
    k.box(x - 0.351, y + 0.215, -0.263, 0.161, 0.097, 0.032, teal)
  }
  k.box(2.285, 3.219, 1.028, 4.866, 0.083, 0.151, white)
  k.box(2.285, 3.174, 1.028, 4.804, 0.013, 0.117, light)
  k.at(-0.302, 0, 2.187, Math.PI / 2, () => lounge(k, 1.668, 'matte:#262428'))
  k.cyl(-0.447, 0.817, 0.541, 0.277, 0.277, 1.634, trim, 10)
}

export function reception(k: Kit) {
  joinery(k)
  equipment(k)
}

// The two early ranges meet at reception. Narrow strips of teaching
// windows sit below slate roofs with a raised strip of high glazing.
export const stock = 'stock:#e2c193'
export const slate = 'slate:#756f6c'
export function teaching(k: Kit, w: number, h = 6.259) {
  k.box(w / 2, h / 2 - 0.126, -0.133, w + 0.032, h + 0.267, 0.216, stock)
  k.box(w / 2, h - 0.079, -0.018, w + 0.046, 0.163, 0.185, trim)
  if (w < 2.96) return
  const n = Math.max(1, Math.round(w / 6.211))
  for (let i = 0; i < n; i++) {
    const l = (i * w) / n + 0.495,
      r = ((i + 1) * w) / n - 0.495
    for (const y of [0.793, 3.969]) {
      ribbon(k, l, r, y, y + 1.717, Math.max(2, Math.round((r - l) / 1.196)), trim)
      k.box((l + r) / 2, y + 0.43, 0.032, r - l, 0.047, 0.078, silver)
    }
    k.box(l - 0.282, h / 2, 0.054, 0.123, h, 0.127, trim)
  }
}
export function lantern(k: Kit, l: number, r: number, back: number, front: number, h: number) {
  const mid = (l + r) / 2
  k.box(mid, h + 1.225, (back + front) / 2, r - l, 2.667, front - back, 'ribbedMetal:#aaa9a3')
  k.box(mid, h + 2.677, (back + front) / 2, r - l + 0.244, 0.254, front - back + 0.429, 'metal:#929590')
  for (const [x, z, yaw] of [
    [l, front, 0],
    [r, back, Math.PI],
  ])
    k.at(x, h, z, yaw, () => {
      const n = Math.max(1, Math.round((r - l) / 1.91))
      panel(k, (r - l) / 2, 0.694, 0.024, r - l, 1.263, 'glass:#94a3a3')
      for (let i = 0; i <= n; i++) k.box(((r - l) * i) / n, 1.224, 0.054, 0.094, 2.447, 0.177, silver)
      for (const y of [0.216, 1.186, 1.431]) k.box((r - l) / 2, y, 0.083, r - l, 0.087, 0.118, silver)
    })
}
