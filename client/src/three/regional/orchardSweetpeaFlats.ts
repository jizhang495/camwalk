import type { Kit } from '../kit'
import { windowGlass } from '../wallPanel'
import { rect } from './judgeParts'
import { balustrade } from './homeModern'
import { casement } from './orchardAsterParts'
import { sheet } from './placeParts'

export const steel = 'metal:#777974'
const iron = 'metal:#3b3b36'
const walnut = 'matte:#473b31'

export function stair(k: Kit, x: number, w: number, h: number, n = 3) {
  k.box(x, h / 2 - 0.022, 0.071, w, h + 0.281, 0.231, walnut)
  for (let j = 1; j < h / 0.174; j++)
    rect(k, x - w / 2, x + w / 2, j * 0.174, j * 0.174 + 0.012, 0.197, '#422b23')
  k.box(x, 1.143, 0.204, 1.711, 2.411, 0.152, iron)
  for (const sign of [-1, 1]) {
    windowGlass(k, x + sign * 0.387, 1.184, 0.294, 0.688, 2.172, 6)
    k.box(x + sign * 0.094, 1.023, 0.329, 0.041, 0.386, 0.058, steel)
  }
  k.box(x, 2.432, 0.262, 1.928, 0.112, 0.59, steel)
  k.box(x + 1.112, 1.151, 0.238, 0.319, 0.531, 0.181, 'enamel:#a13f32')
  k.box(x + 1.111, 1.245, 0.341, 0.226, 0.032, 0.035, iron)
  k.at(0, 0, 0.193, 0, () => {
    for (let i = 1; i <= n; i++) casement(k, x, i * 2.832 + 1.197, Math.min(w - 0.345, 2.369), 1.193, 3, 'none')
  })
}

export function square(k: Kit, x: number, y: number, w = 2.432) {
  casement(k, x, y + 1.065, 1.533, 2.054, 2, 'none')
  k.box(x, y - 0.071, 0.471, w + 0.089, 0.156, 1.078, steel)
  balustrade(k, x - w / 2, x + w / 2, y, 0.976, 'bars', 0.999)
  for (const sign of [-1, 1])
    k.at(x + (sign * w) / 2, 0, 0, Math.PI / 2, () => balustrade(k, -0.977, -0.046, y, 0, 'bars', 0.999))
}

// Faceted zinc fascia with radial iron bars along the bowed edge.
// The two return rails stop at the panel, beside the door frame.
export function bow(k: Kit, x: number, y: number, w = 2.194) {
  casement(k, x, y + 1.048, 1.484, 2.016, 2, 'none')
  const at = (t: number): [number, number] => [x + (t * w) / 2, 1.099 - 0.363 * t * t]
  for (let i = 0; i < 8; i++) {
    const [a, d] = at((i - 4) / 4),
      [b, e] = at((i - 3) / 4)
    sheet(
      k,
      [
        [a, y, 0],
        [a, y, d],
        [b, y, e],
        [b, y, 0],
      ],
      steel
    )
    sheet(
      k,
      [
        [a, y - 0.13, 0],
        [b, y - 0.13, 0],
        [b, y - 0.13, e],
        [a, y - 0.13, d],
      ],
      iron
    )
    sheet(
      k,
      [
        [a, y - 0.13, d],
        [b, y - 0.13, e],
        [b, y, e],
        [a, y, d],
      ],
      steel
    )
    k.box(
      (a + b) / 2,
      y + 1.023,
      (d + e) / 2,
      Math.hypot(b - a, d - e) + 0.012,
      0.041,
      0.042,
      iron,
      0,
      Math.atan2(d - e, b - a)
    )
  }
  for (let i = -8; i <= 8; i++) {
    const [a, d] = at(i / 8)
    k.box(a, y + 0.504, d, 0.022, 1.029, 0.022, steel)
  }
  for (const s of [-1, 1]) {
    const [u, v] = at(s)
    k.box(u, y - 0.066, v / 2, 0.052, 0.133, v, steel)
    k.box(u, y + 1.019, v / 2, 0.035, 0.042, v, iron)
    for (let i = 1; i < 6; i++) k.box(u, y + 0.516, (v * i) / 6, 0.021, 1.024, 0.021, steel)
  }
}

// A short dark zinc front interrupts the lower part of a roof slope.
// The return cheeks run back to meet the tiles at the same height.
export function mansard(k: Kit, x: number, w: number, n = 2) {
  const h = 10.846
  k.box(x, h, -0.555, w + 0.291, 1.544, 1.277, 'render:#ddd7c5')
  k.box(x, h + 0.804, -0.609, w + 0.371, 0.084, 1.523, iron)
  k.at(0, 0, 0.092, 0, () => casement(k, x, h, w, 1.307, n, 'none'))
}

export function entry(k: Kit, x: number, w = 1.487) {
  k.box(x, 1.128, 0.029, w + 0.278, 2.39, 0.094, iron)
  for (const s of [-1, 1]) windowGlass(k, x + (s * w) / 4, 1.133, 0.086, w / 2 - 0.061, 2.125, 5)
  k.box(x, 1.033, 0.108, 0.306, 0.041, 0.107, steel)
  for (let i = -1; i <= 1; i++)
    k.box(x + 0.773 * i, 2.589 - Math.abs(i) * 0.114, 0.441, 0.801, 0.093, 0.912, steel, 0, 0, -0.289 * i)
}
