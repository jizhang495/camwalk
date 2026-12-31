import type { Kit } from '../kit'
import { counter, lining } from '../blocks/displayJoinery'

// The dark-green timber shopfront is seen in https://www.geograph.org.uk/photo/7061626.
// Small instrument stands and trial rooms adapted from the original Hills Road shop.
// The figures are estimates from the range at https://www.wwr.co.uk/wwr_store_info.
const ink = '#292627'
const ivory = '#f7eed7'
const brass = 'metal:#cd9644'
const silver = 'metal:#c4c8c6'
const timber = '#965c34'
const green = '#24463a'

function sax(k: Kit, x: number, y: number, tone: string, s: number) {
  // Bow, rising bell, crook, mouthpiece and a glint along the key stack.
  const a = x - 0.094,
    b = x + 0.064,
    t = y + 0.113,
    z = 0.014
  for (let j = 0; j < 5; j++) {
    const u = (Math.PI * j) / 5,
      v = (Math.PI * (j + 1)) / 5
    k.rod(
      x - 0.015 - 0.079 * Math.cos(u),
      t - 0.079 * Math.sin(u),
      z,
      x - 0.015 - 0.079 * Math.cos(v),
      t - 0.079 * Math.sin(v),
      z,
      0.034,
      tone,
      6
    )
  }
  k.cyl(a, t + 0.284 * s, z, 0.023, 0.039, 0.582 * s, tone, 8)
  k.cyl(b, t + 0.102 * s, z, 0.048, 0.035, 0.231 * s, tone, 8)
  k.cyl(b, t + 0.267 * s, z, 0.092, 0.045, 0.115 * s, tone, 10)
  k.cyl(b, t + 0.326 * s, z, 0.079, 0.079, 0.004, ink, 10)
  const top = t + 0.564 * s
  k.rod(a, top, z, a + 0.062, top + 0.093, z, 0.014, tone, 7)
  k.rod(a + 0.056, top + 0.093, z, b, top + 0.09, z, 0.014, tone, 7)
  k.rod(b - 0.003, top + 0.089, z, b + 0.06, top + 0.061, z, 0.012, ink, 6)
  k.box(a + 0.019, t + 0.29 * s, z + 0.031, 0.007, 0.426 * s, 0.009, silver)
  for (let j = 0; j < 6; j++)
    k.cyl(a, t + (0.135 + j * 0.051) * s, z + 0.034, 0.014, 0.014, 0.019, silver, 6, Math.PI / 2)
  k.box(x, y + 0.027, z, 0.205, 0.054, 0.169, ink)
}

function woodwind(k: Kit, x: number, y: number, flute: boolean) {
  const colour = flute ? silver : ink
  k.cyl(x, y + 0.018, 0, 0.073, 0.089, 0.036, ink, 8)
  if (!flute) k.cyl(x, y + 0.081, 0, 0.024, 0.057, 0.094, ink, 10)
  k.cyl(x, y + 0.359, 0, flute ? 0.014 : 0.019, flute ? 0.014 : 0.024, 0.652, colour, 8)
  if (flute) k.cyl(x, y + 0.63, 0.014, 0.012, 0.012, 0.01, ink, 6, Math.PI / 2)
  else {
    for (const v of [0.123, 0.341, 0.594]) k.cyl(x, y + v, 0, 0.025, 0.025, 0.014, silver, 8)
    k.cyl(x, y + 0.714, 0, 0.012, 0.021, 0.081, ink, 6)
  }
  k.box(x + 0.018, y + 0.342, 0.009, 0.008, 0.402, 0.007, silver)
  for (let j = 0; j < 6; j++)
    k.cyl(x - 0.007, y + 0.195 + 0.053 * j, 0.023, 0.009, 0.009, 0.014, flute ? ink : silver, 6, Math.PI / 2)
}

// Spreading the instruments across the three individual panes keeps the bells
// and keys visible between (and just behind) the front mullions.
function stands(k: Kit, w: number, horns: boolean) {
  k.box(0, 0.458, 0, w, 0.884, 0.544, green)
  k.box(0, 0.916, 0, w + 0.03, 0.043, 0.57, timber)
  for (const i of [-1, 0, 1]) {
    const x = (i * w) / 3
    if (horns) sax(k, x, 0.94, i === 0 ? silver : brass, 1 + i * 0.15)
    else for (const s of [-1, 1]) woodwind(k, x + s * 0.13, 0.94, s === 1)
    k.box(x + 0.15, 0.989, 0.185, 0.129, 0.094, 0.012, ivory, -0.19)
    k.box(x + 0.15, 1.012, 0.189, 0.088, 0.014, 0.014, ink, -0.19)
  }
}

function musicBooks(k: Kit) {
  const colours = ['#345680', '#953730', '#d89a46', '#637349', '#834965']
  k.box(0, 0.674, -0.085, 1.66, 1.348, 0.165, timber)
  for (let row = 0; row < 3; row++) {
    const y = 0.214 + row * 0.394
    k.box(0, y - 0.02, 0.135, 1.66, 0.04, 0.283, timber)
    for (let i = 0; i < 6; i++) {
      const x = (i - 2.5) * 0.263
      k.box(x, y + 0.153, 0.114, 0.235, 0.305, 0.097, colours[(i + row * 2) % colours.length], -0.18)
      k.box(x, y + 0.254, 0.149, 0.153, 0.028, 0.012, ivory, -0.18)
    }
  }
}

export function woodwindAndReed(k: Kit, w: number, h: number) {
  k.at(w / 2, 0, -0.12, 0, () => {
    lining(k, w, h, 10.85, '#e0d6c7', '#726251')
    for (const s of [-1, 1]) {
      k.at(s * (w / 4 + 0.17), 0, -0.48, 0, () => stands(k, w / 2 - 0.8, s === 1))
      k.at(s * 2.16, 0, -3.09, -s * 0.22, () => musicBooks(k))
      k.at(s * (w / 2 - 0.41), 0, -5.13, (-s * Math.PI) / 2, () => {
        k.box(0, 1.1, -0.31, 3.85, 2.2, 0.067, '#452e25')
        k.box(0, 2.15, 0, 3.85, 0.1, 0.6, timber)
        k.box(0, 2.087, 0.19, 3.8, 0.024, 0.045, 'light:#ffe2a9')
        stands(k, 3.79, s === -1)
      })
    }
    k.at(-1.99, 0, -8.64, 0, () => counter(k, 3.52, green, timber))
    k.sign(-1.99, 1.818, -10.79, 2.9, 0.4, 'SALES & REPAIRS', green, ivory)
    for (const x of [1.13, 3.01]) {
      k.box(x, 1.1, -10.72, 1.806, 2.2, 0.15, timber)
      k.box(x, 1.2, -10.62, 1.542, 1.588, 0.068, '#47444b')
      for (const s of [-1, 1]) k.box(x + s * 0.785, 1.14, -10.6, 0.07, 2.06, 0.044, ink)
      k.box(x + 0.447, 1.22, -10.55, 0.035, 0.336, 0.072, silver)
      k.sign(x, 1.557, -10.57, 0.824, 0.16, 'Music room', green, ivory)
    }
  })
}
