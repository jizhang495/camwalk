import type { Kit } from '../kit'
import { panel } from '../blocks/botolphMasonry'

export const blue = '#23496a'

// Display recess seen from Ferry Lane. The shop is closed to walkers.
// https://capturingcambridge.org/chesterton-2/ferry-lane/2-4-ferry-lane-chesterton/
export function tackleWindow(k: Kit, x: number, w: number, lo: number, hi: number) {
  const h = hi - lo,
    mid = (hi + lo) / 2
  k.box(x, mid, -1.337, w + 0.113, h + 0.209, 0.088, '#97826b')
  for (const side of [-1, 1]) {
    k.box(x + side * (w / 2 + 0.024), mid, -0.71, 0.127, h + 0.149, 1.302, '#635945')
    k.box(x + side * (w / 2 - 0.043), mid, 0.018, 0.102, h + 0.017, 0.178, blue)
  }
  for (const y of [lo, hi]) k.box(x, y, -0.68, w + 0.047, 0.075, 1.39, '#796853')
  k.box(x, lo + 0.098, -0.64, w, 0.147, 0.579, '#413d35')
  k.box(x, lo + 0.196, -0.672, w, 0.04, 0.651, '#9a8b73')
  // Rods and reels on the front timber stand.
  for (let i = 0; i < 6; i++) {
    const u = x - 0.31 + i * 0.185
    k.rod(
      u,
      lo + 0.192,
      -0.773,
      u + 0.047 * (i - 2),
      hi - 0.274,
      -0.845,
      0.014,
      i % 2 ? '#4f503a' : '#252827',
      5
    )
    k.box(u, lo + 0.314, -0.77, 0.033, 0.235, 0.035, '#796240')
    k.cyl(u + 0.044, lo + 0.444, -0.74, 0.072, 0.072, 0.041, 'metal:#383d39', 9, Math.PI / 2)
    k.cyl(u + 0.044, lo + 0.444, -0.71, 0.046, 0.046, 0.033, 'metal:#98845c', 9, Math.PI / 2)
  }
  k.box(x - 0.784, mid + 0.069, -1.139, 0.548, 0.922, 0.101, '#c3b592')
  for (const u of [-0.447, 0.098, 0.837]) {
    k.box(x + u, lo + 0.278, -0.476, 0.295, 0.133, 0.142, '#5b6151')
    k.box(x + u, lo + 0.347, -0.476, 0.32, 0.031, 0.156, '#999374')
    k.box(x + u, lo + 0.281, -0.401, 0.122, 0.044, 0.008, '#e0d6a8')
  }
  k.box(x, hi - 0.188, -0.241, w - 0.127, 0.277, 0.039, '#3e3e37')
  for (const side of [-1, 1]) k.box(x + side * w * 0.334, hi - 0.185, -0.21, w * 0.28, 0.204, 0.039, '#ab9a75')
  panel(k, x, mid, -0.084, w - 0.037, h - 0.026, 'plateGlass:#b1c3c7')
  for (const y of [lo, hi - 0.372, hi]) k.box(x, y, 0.021, w + 0.126, 0.087, 0.17, blue)
  for (let i = -2; i <= 2; i++) k.box(x + 0.209 * i, hi - 0.183, 0.013, 0.038, 0.326, 0.074, blue)
  k.box(x, mid - 0.171, -0.029, 0.039, h - 0.417, 0.063, '#273d4e')
}

// The former operator's frontage in the earlier listing has blinds across
// the window. The counter behind the open slats is an estimate.
export function takeawayWindow(k: Kit, x: number, w: number, lo: number, hi: number) {
  const steel = 'metal:#9a9387'
  const frame = '#65373a'
  const mid = (lo + hi) / 2,
    h = hi - lo
  // Keep the dining backdrop already visible at No.180. Its parallax
  // stays behind the guard and folded blinds.
  k.box(x, mid, -1.87, w + 0.202, h + 0.137, 0.108, 'restaurantWindow:#a18667')
  for (const sign of [-1, 1]) {
    k.box(x + sign * (w / 2 + 0.089), mid, -1.013, 0.179, h + 0.107, 1.945, '#826c58')
    k.box(x + sign * (w / 2 - 0.039), mid, -0.039, 0.076, h, 0.152, frame)
  }
  k.box(x, hi + 0.06, -0.958, w + 0.062, 0.123, 1.943, '#594636')
  k.box(x, hi - 0.087, -0.931, 1.048, 0.06, 0.13, '!#ffe6af')
  k.box(x, lo - 0.058, -0.919, w + 0.064, 0.115, 1.945, steel)
  k.box(x, lo + 0.043, -0.917, w + 0.112, 0.287, 0.626, '#564231')
  k.box(x, lo + 0.193, -0.916, w + 0.106, 0.042, 0.642, steel)
  for (const i of [-1, 0, 1]) {
    const centre = x + i * 0.428
    k.box(centre, lo + 0.239, -0.919, 0.391, 0.082, 0.421, steel)
    k.box(centre, lo + 0.287, -0.919, 0.34, 0.017, 0.368, ['#947029', '#825030', '#98632d'][i + 1])
  }
  for (const sign of [-1, 1]) k.box(x + sign * 0.687, lo + 0.498, -0.705, 0.039, 0.561, 0.047, steel)
  k.box(x, lo + 0.79, -0.931, 1.458, 0.047, 0.49, steel)
  panel(k, x, lo + 0.501, -0.683, 1.353, 0.523, 'plateGlass:#b9cac4')
  for (let i = 0; i < 7; i++)
    k.box(x - w / 2 + 0.075 + i * 0.118, mid, -0.188, 0.141, h - 0.104, 0.012, '#c2baa5', 0, 0.38)
  panel(k, x, mid, -0.087, w - 0.07, h - 0.054, 'plateGlass:#9fb7b0')
  for (const y of [lo, hi]) k.box(x, y, 0.014, w + 0.137, 0.081, 0.163, frame)
}
