import type { Kit } from '../kit'
import { panel, sheet, stroke } from '../blocks/botolphMasonry'
import { hairStation } from '../blocks/luisBarbershop'

const charcoal = '#242529'
const chrome = 'metal:#afb0ae'
// At the corner of Thrifts Walk and High Street. Keep the view of
// the chairs through the glass, even when the street door is shut.
// https://www.turklist.co.uk/listing/antalya-barbers-cambridge

function pole(k: Kit, x: number) {
  // Four alternating ribbons turn twice around the light.
  const side = (i: number, y: number): [number, number, number] => {
    const a = (i * Math.PI) / 4
    return [x + 0.057 * Math.sin(a), 1.248 + 0.026 * i + y, -0.213 + 0.057 * Math.cos(a)]
  }
  for (const [j, tint] of ['!#ce2836', '!#fffae4', '!#333ac6', '!#fffae4'].entries()) {
    const y = 0.052 * j
    for (let i = -2 * j; i < 20 - 2 * j; i++) {
      sheet(k, side(i, y), side(i + 1, y), side(i + 1, y + 0.052), side(i, y + 0.052), tint)
    }
  }
  for (const y of [1.251, 1.809]) k.cyl(x, y, -0.213, 0.071, 0.071, 0.081, charcoal, 10)
}

function lamp(k: Kit, x: number, z: number) {
  const point = (i: number): [number, number, number] => [
    x + 0.533 * Math.sin((i * Math.PI) / 3),
    2.252,
    z + 0.533 * Math.cos((i * Math.PI) / 3),
  ]
  for (let i = 0; i < 6; i++) k.rod(...point(i), ...point(i + 1), 0.018, '!#ecf8ff', 5)
}

// Three edges per tile, shared with the next course.
function joints(k: Kit) {
  const line = (x: number, y: number, a: number, b: number) => stroke(k, x, y, a, b, 0, 0.008, '#7b674c')
  for (let i = 0; i < 12; i++) {
    const x = 0.266 + 0.306 * i
    for (let j = 0; j < 4; j++) {
      const y = 0.884 + 0.353 * j + 0.1765 * (i % 2)
      line(x - 0.102, y + 0.1765, x + 0.102, y + 0.1765)
      line(x + 0.102, y + 0.1765, x + 0.204, y)
      line(x + 0.204, y, x + 0.102, y - 0.1765)
    }
  }
}

function salon(k: Kit) {
  k.box(2.24, 0.003, -2.48, 4.21, 0.103, 4.81, '#64615b')
  k.box(2.24, 2.371, -2.48, 4.21, 0.091, 4.81, charcoal)
  k.box(2.24, 1.19, -4.837, 4.21, 2.33, 0.085, '#bfa681')
  k.box(0.189, 1.19, -2.48, 0.092, 2.33, 4.81, '#bda77e')
  k.box(4.235, 1.19, -2.48, 0.092, 2.33, 4.81, '#735d4c')
  k.at(0.239, 0, -0.538, Math.PI / 2, () => joints(k))
  k.at(0.235, 0, -4.789, 0, () => joints(k))
  for (const [i, z] of [-1.336, -2.954].entries()) {
    k.at(4.182, 0.054, z, -Math.PI / 2, () => hairStation(k, i ? 0.14 : -0.18))
    k.box(0.542, 0.417, z, 0.62, 0.185, 1.497, charcoal)
    k.box(0.321, 0.713, z, 0.131, 0.509, 1.497, charcoal, 0.0, 0, 0.088)
    for (const dz of [-0.602, 0.602]) k.box(0.556, 0.215, z + dz, 0.548, 0.325, 0.055, chrome)
  }
  // Honeycomb strip lights, interlocked over the mirrors.
  for (const dx of [-1, 0, 1]) lamp(k, 2.239 + 0.937 * dx, -1.092)
  for (const dx of [-1, 1]) lamp(k, 2.239 + 0.468 * dx, -1.908)
  for (const dx of [-1, 0, 1]) lamp(k, 2.239 + 0.937 * dx, -2.724)
  for (const dx of [-1, 1]) lamp(k, 2.239 + 0.468 * dx, -3.54)
  for (const dx of [-1, 0, 1]) lamp(k, 2.239 + 0.937 * dx, -4.356)
  k.box(2.225, 1.544, -4.743, 1.244, 0.765, 0.075, charcoal)
  panel(k, 2.225, 1.544, -4.703, 1.133, 0.656, 'glass:#8d9694')
  for (const x of [0.854, 3.563]) {
    k.box(x, 1.68, -4.713, 0.15, 0.168, 0.155, charcoal)
    for (const s of [-1, 1])
      k.tri(
        [x, 1.68 + s * 0.072, -4.742],
        [x - 0.15, 1.68 + s * 0.297, -4.747],
        [x + 0.15, 1.68 + s * 0.297, -4.747],
        '!#f2cb7c'
      )
  }
}

function swatches(k: Kit, x: number) {
  // Abstract cut and colour cards in place of customers' photographs.
  const skins = ['#d9b493', '#ddbd9f', '#b18065', '#c39976', '#cfab92', '#c5987b']
  for (const [i, hair] of ['#352d29', '#896950', '#af8961', '#433832', '#352722', '#5f4a37'].entries()) {
    const u = x + (i - 2.5) * 0.208
    panel(k, u, 0.838, -0.094, 0.206, 0.217, i % 2 ? '#b0b8b7' : '#929899')
    k.cyl(u, 0.835, -0.089, 0.068, 0.068, 0.009, skins[i], 8, Math.PI / 2)
    k.cyl(u + 0.008, 0.875, -0.08, 0.065, 0.065, 0.012, hair, 7, Math.PI / 2)
    panel(k, u, 0.754, -0.081, 0.14, 0.056, i % 3 ? '#2e3135' : '#e1dcd0')
  }
}

export function barberWindow(k: Kit) {
  salon(k)
  for (const x of [1.111, 3.369]) {
    panel(k, x, 1.329, -0.057, 1.429, 1.595, 'plateGlass:#adc7ca')
    k.box(x, 0.602, -0.005, 1.428, 0.154, 0.17, charcoal)
    k.box(x, 0.633, 0.087, 1.44, 0.036, 0.055, '#424346')
    k.box(x, 2.086, 0.015, 1.43, 0.077, 0.103, charcoal)
    swatches(k, x)
    const s = x < 2 ? -1 : 1
    pole(k, x + s * 0.544)
    k.box(x + s * 0.682, 1.328, -0.041, 0.088, 1.605, 0.152, charcoal)
    k.box(x + s * 0.766, 1.054, 0.044, 0.102, 2.123, 0.084, chrome)
  }
  for (const s of [-1, 1]) {
    k.box(2.239 + s * 0.426, 1.076, 0.005, 0.084, 2.11, 0.145, charcoal)
    k.box(2.239 + s * 0.309, 1.403, -0.116, 0.152, 1.263, 0.082, charcoal)
  }
  k.box(2.239, 0.028, -0.035, 0.831, 0.072, 0.334, '#beaf96')
  k.box(2.239, 0.483, -0.117, 0.819, 0.881, 0.076, charcoal)
  k.box(2.239, 2.005, -0.117, 0.819, 0.257, 0.076, charcoal)
  for (const dx of [-0.236, -0.061, 0.061, 0.236])
    k.box(2.239 + dx, 0.431, -0.077, 0.012, 0.422, 0.008, '#131519')
  panel(k, 2.239, 1.397, -0.128, 0.477, 0.973, 'plateGlass:#b7c4c2')
  // A hanging plaque without making an assertion about opening hours.
  for (const s of [-1, 1]) stroke(k, 2.239, 1.894, 2.239 + s * 0.082, 1.631, -0.14, 0.005, '#bca27d')
  k.box(2.239, 1.583, -0.162, 0.218, 0.129, 0.022, '#ad976b', 0, 0, 0.183)
  k.box(2.239, 1.583, -0.148, 0.205, 0.116, 0.015, charcoal, 0, 0, 0.183)
  for (const y of [1.565, 1.603]) stroke(k, 2.178, y - 0.01, 2.301, y + 0.011, -0.137, 0.008, '#cfb897')
  k.box(1.954, 1.002, -0.063, 0.038, 0.154, 0.04, chrome)
  k.rod(1.956, 0.975, -0.034, 2.054, 0.941, 0.016, 0.012, chrome)
}
