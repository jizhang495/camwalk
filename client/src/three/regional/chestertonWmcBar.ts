import type { Kit } from '../kit'

// CWMC Community, CAMRA photograph published 9 June 2025. Positions run
// along the serving shelf. The customer edge lies at z = 0.
const timber = 'board:#603528'
const oak = 'board:#a96943'
const brass = 'metal:#b19760'
const steel = 'metal:#aaa9a0'
const iron = 'metal:#282527'
const glass = 'glass:#a9afb0'
const pale = '#ebe5d4'

function shelf(k: Kit, x: number, y: number, z: number, width: number, count: number) {
  k.box(x, y, z, width, 0.042, 0.23, timber)
  for (let i = 0; i < count; i++) {
    const u = x + (i - (count - 1) * 0.5) * 0.096
    k.cyl(u, y + 0.1, z + 0.035, 0.035, 0.029, 0.155, glass, 6)
  }
}

function chiller(k: Kit, x: number, z: number) {
  k.box(x, 0.52, z, 1.04, 1.04, 0.51, iron)
  k.box(x, 0.54, z + 0.256, 0.97, 0.91, 0.016, 'glass:#586772')
  for (const y of [0.19, 0.44, 0.69]) {
    k.box(x, y - 0.012, z + 0.299, 0.94, 0.023, 0.076, '#adbabf')
    for (let i = 0; i < 10; i++) {
      const tint = ['#a53833', '#ae9a42', '#b8bf9a', '#4e8160', '#527288'][Math.floor(i / 2)]
      k.cyl(x + (i - 4.5) * 0.09, y + 0.071, z + 0.3, 0.032, 0.034, 0.14, tint, 5)
    }
  }
  k.box(x, 0.955, z + 0.33, 0.938, 0.025, 0.053, '#d5ecee')
  k.box(x, 0.536, z + 0.345, 0.039, 0.93, 0.05, iron)
}

function backBar(k: Kit) {
  k.box(4.19, 1.31, -2.48, 3.49, 2.68, 0.104, timber)
  for (const x of [2.445, 5.935]) k.box(x, 1.288, -1.306, 0.081, 2.661, 2.578, timber)
  // The lowered shutter to the rear function room.
  k.box(4.81, 1.835, -2.409, 1.83, 0.79, 0.065, '#633b24')
  for (let i = 0; i < 16; i++) k.box(4.81, 1.45 + i * 0.048, -2.368, 1.82, 0.038, 0.026, '#96613b')
  k.box(4.81, 1.386, -2.29, 1.86, 0.08, 0.38, timber)
  k.box(5.195, 0.076, -2.14, 1.04, 0.152, 0.51, timber)
  k.at(0, 0.152, 0, 0, () => chiller(k, 5.195, -2.14))
  k.box(3.216, 1.56, -2.375, 1.34, 1.32, 0.085, 'glass:#474446')
  for (const y of [1.43, 1.81, 2.16]) shelf(k, 3.216, y, -2.19, 1.39, 12)
  // Short central stand, till, and serving shelf.
  k.box(3.686, 0.56, -1.757, 1.34, 1.12, 0.46, timber)
  k.box(3.686, 1.133, -1.757, 1.44, 0.057, 0.55, oak)
  k.box(4.106, 1.235, -1.72, 0.37, 0.154, 0.35, '#857964')
  k.box(4.107, 1.33, -1.782, 0.318, 0.08, 0.167, '#afa489')
  for (const y of [0.602, 0.861]) shelf(k, 3.686, y, -1.46, 1.31, 11)
  // Inverted bottles and glasses on the right return.
  k.at(5.81, 0, -1.473, -Math.PI / 2, () => {
    k.box(0, 1.3, 0, 1.8, 2.58, 0.088, timber)
    chiller(k, 0.042, 0.301)
    k.box(0.022, 1.057, 0.27, 1.75, 0.062, 0.537, oak)
    for (const y of [1.28, 1.585]) shelf(k, -0.388, y, 0.16, 0.93, 8)
    for (let i = 0; i < 5; i++) {
      const x = -0.695 + i * 0.145
      k.cyl(x, 2.027, 0.138, 0.052, 0.045, 0.215, i % 2 ? '#70472c' : '#3e4630', 7)
      k.cyl(x, 1.858, 0.138, 0.022, 0.017, 0.119, brass, 6)
      k.box(x, 2.059, 0.19, 0.062, 0.077, 0.009, pale)
    }
    k.box(0.426, 1.802, 0.055, 0.881, 1.291, 0.027, '#c6ae60')
    for (const x of [0.154, 0.433, 0.711])
      k.box(x, 1.817, 0.082, 0.186, 0.186, 0.025, 'glass:#765739', 0, 0, 0.785)
    k.cyl(0.733, 2.188, 0.168, 0.036, 0.075, 0.108, brass, 8)
    k.cyl(0.733, 2.261, 0.168, 0.013, 0.013, 0.059, brass, 6)
  })
  for (let i = 0; i < 9; i++) {
    const x = 3.022 + 0.094 * i
    const colour = ['#6a4224', '#3b5735', '#23334a'][i % 3]
    k.cyl(x, 1.293, -1.63, 0.034, 0.037, 0.251, colour, 6)
    k.cyl(x, 1.445, -1.63, 0.014, 0.024, 0.059, colour, 6)
    k.box(x, 1.287, -1.591, 0.061, 0.088, 0.009, pale)
  }
  // The row of bright packets hanging beside the till.
  k.box(3.866, 1.864, -1.478, 0.025, 1.006, 0.031, iron)
  for (let i = 0; i < 8; i++) {
    const x = 3.855 + (i % 2 ? 0.037 : -0.035)
    const y = 1.339 + 0.109 * i
    k.at(x, y, -1.406, 0.3 * Math.sin(i * 3.3), () => {
      k.box(
        0,
        0,
        0,
        0.139,
        0.181,
        0.045,
        ['#e6b93a', '#b65223', '#378251', '#3a7894'][i % 4],
        0,
        0,
        0.23 * Math.sin(i * 3)
      )
      k.box(0, 0.011, 0.026, 0.086, 0.033, 0.012, '#eacc80')
    })
  }
}

function taps(k: Kit) {
  // One high swan neck, two tall dispensers and the single hand pull.
  k.cyl(3.392, 1.343, -0.49, 0.027, 0.041, 0.533, steel, 7)
  k.rod(3.392, 1.607, -0.49, 3.412, 1.65, -0.394, 0.032, steel, 7)
  k.cyl(3.412, 1.678, -0.398, 0.021, 0.021, 0.134, steel, 7)
  k.rod(3.412, 1.704, -0.399, 3.412, 1.704, -0.355, 0.069, '#242847', 12)
  for (const [i, x] of [3.586, 3.842, 4.022].entries()) {
    k.box(x, 1.094, -0.462, 0.189, 0.038, 0.22, iron)
    k.cyl(x, 1.166, -0.462, 0.039, 0.058, 0.136, i ? brass : steel, 7)
    const high = [1.59, 1.741, 1.509][i]
    k.cyl(x, (high + 1.22) / 2, -0.462, i === 2 ? 0.022 : 0.044, 0.034, high - 1.22, i ? iron : '#236344', 7)
    k.box(
      x,
      i === 2 ? 1.345 : high - 0.065,
      -0.407,
      i === 2 ? 0.146 : 0.068,
      0.135,
      0.033,
      i === 1 ? '#302932' : '#34733f'
    )
  }
  k.box(4.47, 1.107, -0.46, 0.598, 0.059, 0.151, iron)
  k.rod(4.177, 1.216, -0.463, 4.774, 1.216, -0.463, 0.053, brass, 8)
  for (const [i, tint] of ['#ba6e3c', '#376f47', '#a08544', '#a13a36'].entries()) {
    const x = 4.25 + i * 0.147
    k.cyl(x, 1.251, -0.476, 0.016, 0.02, 0.259, iron, 6)
    k.rod(x, 1.226, -0.43, x, 1.226, -0.395, 0.061, steel, 10)
    k.rod(x, 1.226, -0.397, x, 1.226, -0.389, 0.053, tint, 10)
    k.box(x, 1.226, -0.383, 0.075, 0.012, 0.006, pale)
  }
}

// The national CAMRA listing still identifies one regular hand-pulled IPA.
// The other pump clips and mat motifs use colours rather than transient names.
function clips(k: Kit) {
  for (const x of [3.59, 3.84, 4.024]) {
    k.cyl(x, 1.246, -0.462, 0.046, 0.046, 0.027, brass, 9)
    k.cyl(x, 1.122, -0.462, 0.063, 0.064, 0.019, steel, 9)
  }
  k.box(3.843, 1.559, -0.411, 0.047, 0.19, 0.012, '#1c1e22')
  k.box(3.843, 1.663, -0.384, 0.035, 0.032, 0.009, brass)
  k.box(3.586, 1.388, -0.419, 0.013, 0.206, 0.009, '#d4ca8d')
  k.tri([3.95, 1.408, -0.389], [4.094, 1.408, -0.389], [4.022, 1.448, -0.389], '#39774b')
  k.sign(4.022, 1.343, -0.386, 0.129, 0.079, 'IPA', 'transparent', pale, 0, { border: false, weight: 800 })
  for (const [x, tint] of [
    [3.186, '#bbac7b'],
    [4.664, '#c5b583'],
  ] as const) {
    for (const z of [-0.081, -0.254]) k.box(x, 1.085, z, 1.012, 0.003, 0.007, tint)
    for (const side of [-1, 1]) k.box(x + side * 0.506, 1.085, -0.167, 0.006, 0.003, 0.179, tint)
  }
}

export function clubBar(k: Kit) {
  k.box(4.19, 0.49, -0.316, 3.49, 1.053, 0.535, 'board:#d6d1c4')
  k.box(4.19, 0.975, -0.064, 3.51, 0.077, 0.083, '#bcb5a5')
  k.box(4.19, 1.043, -0.308, 3.59, 0.064, 0.616, oak)
  for (const x of [3.19, 4.66]) k.box(x, 1.079, -0.168, 1.064, 0.009, 0.211, '#294a33')
  backBar(k)
  taps(k)
  clips(k)
  k.box(4.19, 2.48, -1.24, 3.51, 0.18, 2.5, timber)
  k.box(4.21, 2.363, -1.968, 0.793, 0.053, 0.083, 'light:#fff5cb')
  k.cyl(3.389, 1.152, -0.302, 0.048, 0.034, 0.157, glass, 8)
  for (let i = 0; i < 6; i++) {
    const x = 3.367 + i * 0.009
    k.rod(x, 1.112, -0.301, x + 0.013 * (i - 3), 1.281, -0.303, 0.004, i % 2 ? '#e1ddd6' : '#406387', 5)
  }
  k.box(4.934, 1.091, -0.104, 0.291, 0.006, 0.206, pale, 0, 0.13)
  k.box(4.891, 1.1, -0.162, 0.138, 0.008, 0.009, iron, 0, -0.187)
  k.cyl(4.787, 1.164, -0.292, 0.044, 0.033, 0.167, '#a45d28', 9)
  k.cyl(4.787, 1.249, -0.292, 0.045, 0.042, 0.018, '#edd8a5', 9)
}
