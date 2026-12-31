import type { Kit } from '../kit'
import { panel } from '../wallPanel'

export const frame = 'metal:#4f4541',
  steel = 'metal:#babbb7',
  orange = '#ed7418',
  cool = 'light:#fff7de'
const glass = 'plateGlass:#b6cbd2'

// A continuous transom above the sliding leaves and fixed lights.
// Each pane shares its timber or metal jamb with the next.
export function lights(k: Kit, left: number, right: number, n: number, h: number, sill: number) {
  const w = right - left,
    x = (left + right) / 2
  k.box(x, (sill - 0.29) / 2, -0.065, w, sill + 0.29, 0.215, 'stone:#ab9b89')
  panel(k, x, (sill + h) / 2, 0.05, w, h - sill, glass)
  for (let i = 0; i <= n; i++) k.box(left + (w * i) / n, (sill + h) / 2, 0.064, 0.071, h - sill, 0.122, frame)
  k.box(x, sill, 0.064, w, 0.093, 0.166, steel)
  k.box(x, h - 0.362, 0.061, w, 0.068, 0.112, frame)
  panel(k, x, 1.1, 0.057, w, 0.034, '#efece1')
}

export function slidingPair(k: Kit, x: number, w: number, h: number) {
  const head = h - 0.362
  k.box(x, -0.134, -0.06, w, 0.268, 0.256, 'stone:#91877d')
  panel(k, x, h / 2, 0.029, w, h, glass)
  for (const s of [-1, 1]) {
    const u = x + (s * w) / 4
    k.box(x + s * 0.021, head / 2, 0.051, 0.04, head, 0.095, frame)
    for (const y of [0.072, head - 0.047]) k.box(u, y, 0.054, w / 2, 0.09, 0.105, frame)
    panel(k, u, 1.1, 0.038, w / 2, 0.045, orange)
    panel(k, u, 1.46, 0.038, 0.18, 0.18, '#f1ece6')
  }
  k.box(x, head + 0.061, 0.102, w, 0.163, 0.191, frame)
  k.box(x, head + 0.037, 0.219, 0.212, 0.078, 0.079, '#171c1f')
}

export function storeName(k: Kit, y: number, z: number, w: number) {
  k.sign(0, y, z, w, w * 0.137, 'Sainsbury’s', 'transparent', orange, 0, {
    border: false,
    font: 'Arial,sans-serif',
    weight: 700,
    height: 0.87,
    raised: true,
  })
}

// Both shops lie beyond the walking boundary. Colour groups share
// one piece of geometry along the full length of each shelf.
const stock = ['#ddab44', '#814248', '#467158', '#507a92', '#cf6735', '#efdeae', '#714565']
export function island(k: Kit, x: number, z: number, depth: number, seed: number, height: number) {
  k.box(x, height / 2, z - depth / 2, 1.088, height, depth, '#373538')
  for (let i = 0; i < 3; i++) {
    const y = ((i + 0.5) * height) / 3
    k.box(x, y, z - depth / 2, 1.105, height * 0.282, depth + 0.048, stock[(seed + i) % stock.length])
    panel(k, x - 0.265, y, z + 0.028, 0.532, height * 0.282, stock[(seed + i + 1) % stock.length])
  }
}
