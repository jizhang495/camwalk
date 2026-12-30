import type { Kit } from '../kit'
import { mannequin } from './shopDisplays'

// Clothing and accessories seen through the windows on either side of
// Burleigh Street. The front of each fitting faces +Z.
const chrome = 'metal:#a9aaac'
const brass = 'metal:#bd915c'
const pale = '#ede5d5'
const sides = [-1, 1]

export function dummy(k: Kit, x: number, z: number, tint: string, dress: boolean, h = 0.48) {
  k.box(x, h / 2, z, 0.73, h, 0.56, pale)
  k.box(x, h - 0.061, z + 0.282, 0.73, 0.018, 0.01, brass)
  k.at(0, 0, z - 0.215, 0, () => mannequin(k, x, tint, dress, h))
}

export function clothesRail(k: Kit, w: number, cloth: string[], coats = false) {
  for (const s of sides) {
    const x = s * (w / 2 - 0.024)
    k.box(x, 0.038, 0, 0.048, 0.076, 0.507, chrome)
    k.box(x, 0.87, 0, 0.036, 1.74, 0.036, chrome)
  }
  k.box(0, 1.74, 0, w, 0.036, 0.04, chrome)
  // A run of sizes behind each outward-facing garment.
  const n = Math.floor(w / 0.635)
  for (let j = 0; j < n; j++) {
    const x = ((j + 0.5) / n - 0.5) * (w - 0.098)
    const tone = cloth[j % cloth.length]
    const h = (coats ? 0.89 : 0.61) + (j % 3) * 0.051
    k.box(x, 1.71, 0.077, 0.024, 0.06, 0.308, chrome)
    k.box(x, 1.629, 0.207, 0.017, 0.125, 0.023, chrome)
    k.box(x, 1.56 - h * 0.46, -0.035, 0.413, h * 0.89, 0.389, cloth[(j + 1) % cloth.length])
    k.box(x, 1.588 - h / 2, 0.209, 0.373, h, 0.085, tone)
    for (const s of sides)
      k.box(
        x + s * 0.235,
        1.587 - h * (coats ? 0.33 : 0.165),
        0.208,
        0.107,
        h * (coats ? 0.657 : 0.32),
        0.08,
        tone,
        0,
        0,
        s * (coats ? 0.127 : 0.37)
      )
    k.box(x, 1.567, 0.253, 0.118, 0.04, 0.012, '#433d3a')
    if (coats) k.box(x, 1.551 - h * 0.46, 0.254, 0.012, h * 0.92, 0.01, brass)
  }
}

export function foldingTable(k: Kit, w: number, cloth: string[], wood: string) {
  k.box(0, 0.811, 0, w, 0.058, 0.755, wood)
  for (const s of sides) k.box(s * (w / 2 - 0.084), 0.391, 0, 0.056, 0.782, 0.676, wood)
  k.box(0, 0.311, 0, w - 0.224, 0.038, 0.642, wood)
  const n = Math.floor(w / 0.45)
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) / n - 0.5) * (w - 0.209)
    const tone = cloth[i % cloth.length]
    k.box(x, 0.426, 0, 0.349, 0.192, 0.497, cloth[(i + 1) % cloth.length])
    const layers = 3 + (i % 3)
    for (let j = 0; j < layers; j++)
      k.box(x + (j % 2) * 0.019, 0.869 + j * 0.058, 0.065, 0.359, 0.058, 0.439, tone)
    k.box(x + 0.083, 0.81 + layers * 0.058, 0.286, 0.061, 0.037, 0.005, pale)
  }
}

export function bag(k: Kit, x: number, y: number, z: number, tint: string) {
  k.box(x, y + 0.127, z, 0.344, 0.254, 0.144, tint)
  for (const s of sides) k.box(x + s * 0.063, y + 0.307, z, 0.025, 0.128, 0.02, tint, 0, 0, s * 0.166)
  k.box(x, y + 0.369, z, 0.124, 0.022, 0.022, tint)
  k.box(x, y + 0.182, z + 0.081, 0.338, 0.124, 0.023, tint)
  k.box(x, y + 0.123, z + 0.097, 0.047, 0.048, 0.016, brass)
}
