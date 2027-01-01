import type { Kit } from '../kit'
import { glazed } from './placeParts'

// Cambridge Rugby, 2007 stand. Counted banks, raked support and external
// stairs from Cambridge 2000, P6073529m, 7 June 2015. The club records
// 200 seats. Estimate individual pitches from the width of each bank.
const iron = 'metal:#737577'
const grey = 'metal:#424448'
const ivory = 'enamel:#e7e2d8'
const banks = [
  [38.41, 48.51, 19],
  [49.75, 59.995, 20],
  [61.03, 66.49, 11],
]
function seats(k: Kit, a: number, b: number, n: number, y: number, z: number, upper: boolean) {
  const pitch = (b - a) / n
  k.box((a + b) / 2, y - 0.102, z, b - a, 0.109, 0.092, grey)
  for (let x = a + 0.65; x < b; x += 1.79) k.box(x, y - 0.187, z, 0.076, 0.37, 0.098, iron)
  for (let i = 0; i < n; i++) {
    const x = a + (i + 0.5) * pitch
    const paint = upper ? (i % 3 ? 'matte:#c84957' : 'matte:#c5575f') : 'matte:#952e37'
    k.box(x, y - 0.036, z, pitch - 0.047, 0.063, 0.394, paint)
    k.box(x, y + 0.123, z - 0.192, pitch - 0.061, 0.295, 0.056, paint, -0.14)
  }
}
function upperTier(k: Kit) {
  // The girder and the open strip below it stay visible from the field.
  k.box(52.48, 3.036, 2.975, 28.471, 0.324, 0.224, grey)
  k.box(52.48, 3.097, 3.105, 28.492, 0.383, 0.038, 'enamel:#aa4c38')
  for (const u of [38.34, 42.12, 45.81, 49.32, 53.25, 57.06, 60.49, 63.57, 66.6]) {
    k.box(u, 1.227, 2.959, 0.137, 3.43, 0.141, iron)
    k.box(u, 0.122, 2.959, 0.276, 0.444, 0.291, 'aggregate:#9b9080')
    k.box(u, 2.774, 2.959, 0.276, 0.228, 0.216, grey)
    k.rod(u, 3.048, 2.887, u, 4.042, -0.277, 0.091, iron, 5)
  }
  for (let i = 0; i < 4; i++) {
    const y = 3.277 + i * 0.327,
      z = 2.746 - i * 0.686
    k.box(52.46, y - 0.163, z, 28.37, 0.326, 0.689, 'metal:#555559')
    for (const [a, b, n] of banks) seats(k, a, b, n, y + 0.383, z - 0.057, true)
    if (i !== 3) for (const x of [49.125, 60.501]) k.box(x, y + 0.08, z - 0.19, 0.916, 0.17, 0.297, iron)
  }
  for (const side of [38.27, 66.708]) {
    for (const v of [0.146, 1.53, 2.935]) {
      const y = 4.375 - v * 0.474
      k.rod(side, y, v, side, y + 1.097, v, 0.037, grey)
    }
    for (const lift of [0.248, 0.612, 1.093])
      k.rod(side, 4.308 + lift, 0.146, side, 2.982 + lift, 2.935, 0.027, grey)
  }
  // The lower terrace is shaded. Leave both entrance breaks between banks.
  for (const [a, b, n] of [
    [39.67, 44.97, 9],
    [47.91, 50.88, 5],
    [51.51, 57.25, 10],
    [58.18, 61.18, 5],
  ])
    seats(k, a, b, n, 0.818, 1.692, false)
  k.box(49.68, 0.09, 0.949, 22.479, 0.693, 2.113, 'aggregate:#92887b')
}
function staircase(k: Kit) {
  const from = 32.41,
    step = 0.304,
    rise = 0.182
  for (let i = 0; i < 18; i++) {
    const x = from + (i + 0.5) * step,
      y = (i + 1) * rise
    k.box(x, y - 0.038, 1.35, step + 0.008, 0.076, 1.618, iron)
    k.box(x + 0.078, y - 0.128, 1.35, 0.048, 0.156, 1.585, grey)
  }
  k.box(38.078, 3.233, 1.35, 0.445, 0.093, 1.62, iron)
  for (const v of [0.53, 2.17]) {
    for (const d of [-0.085, 0.667, 1.044])
      k.rod(from, d, v, from + 18 * step, 18 * rise + d, v, d > 0 ? 0.025 : 0.091, iron, 6)
    for (let i = 0; i <= 18; i += 3)
      k.rod(from + i * step, i * rise, v, from + i * step, i * rise + 1.08, v, 0.025, iron, 6)
  }
}

export function grandstand(k: Kit) {
  k.at(0, 0, -0.327, 0, () => {
    // Downstairs bar, roller shutter and upper gallery.
    for (const [a, b] of [
      [39.65, 44.99],
      [47.91, 51.61],
      [51.71, 56.03],
      [56.12, 60.26],
    ])
      glazed(k, (a + b) / 2, 1.09, b - a, 1.333, { frame: grey, lights: 4, transom: 0.67, sill: '' })
    for (const x of [45.9, 46.94])
      glazed(k, x, 0.445, 0.996, 2.081, { frame: grey, lights: 1, transom: 0.34, sill: '' })
    k.box(63.72, 1.357, 0.041, 3.253, 2.227, 0.083, 'metal:#7b756b')
    for (let j = 1; j < 16; j++) k.box(63.72, 0.252 + j * 0.139, 0.084, 3.227, 0.013, 0.027, grey)
    glazed(k, 44.12, 5.216, 1.72, 0.936, { frame: grey, lights: 1, sill: '' })
    for (const x of [47.884, 50.631, 53.378, 56.125, 58.872])
      glazed(k, x, 4.323, 2.7, 1.978, { frame: grey, lights: 2, sill: '' })
    glazed(k, 63.48, 4.864, 3.38, 1.221, { frame: ivory, lights: 3, sill: '' })
    glazed(k, 65.736, 4.188, 1.151, 1.887, { frame: ivory, lights: 1, sill: '' })
  })
  upperTier(k)
  staircase(k)
}
