import type { Kit } from '../kit'
import { panel, sheet } from './botolphMasonry'

const cream = '#e9dfcc',
  wood = '#995e35',
  walnut = '#6a3923',
  blue = '#9ccdd0',
  brass = 'metal:#b18a55'

export function pendant(k: Kit, x: number, y: number, z: number) {
  k.rod(x, 3.06, z, x, y, z, 0.007, brass)
  k.cyl(x, y, z, 0.047, 0.094, 0.144, 'light:#ffe6bd', 10)
}

// Bentwood backs, a single black pedestal and a card on each table.
function teaTable(k: Kit, x: number, y: number, z: number) {
  k.at(x, y, z, 0, () => {
    k.box(0, 0.73, 0, 0.76, 0.056, 0.65, 'weatheredOak:#ce995d')
    k.box(0, 0.025, 0, 0.425, 0.05, 0.42, '#32302e')
    k.cyl(0, 0.36, 0, 0.043, 0.043, 0.7, '#332e2b', 8)
    k.box(-0.22, 0.854, -0.13, 0.122, 0.19, 0.013, cream, -0.11)
    for (const s of [-1, 1]) {
      k.cyl(0.075, 0.769, s * 0.17, 0.085, 0.085, 0.018, cream, 10)
      k.cyl(0.075, 0.814, s * 0.17, 0.048, 0.048, 0.075, cream, 10)
      k.cyl(0.075, 0.852, s * 0.17, 0.041, 0.041, 0.004, walnut, 10)
      k.cyl(0, 0.451, s * 0.523, 0.214, 0.214, 0.046, wood, 10)
      for (const side of [-1, 1]) {
        k.rod(side * 0.148, 0, s * 0.394, side * 0.13, 0.44, s * 0.409, 0.019, wood, 6)
        k.rod(side * 0.15, 0, s * 0.69, side * 0.15, 0.83, s * 0.682, 0.019, wood, 6)
      }
      k.box(0, 0.797, s * 0.703, 0.381, 0.119, 0.037, wood, -s * 0.12)
    }
  })
}

// The blue splashback, cake stands and stacks of blue boxes are
// visible just to the right of the ramp in the March 2026 Euan's Guide view.
function dresser(k: Kit) {
  k.box(0, 0.482, 0, 2.48, 0.964, 0.54, walnut)
  k.box(0, 0.989, 0, 2.54, 0.056, 0.59, cream)
  panel(k, 0, 1.278, -0.234, 2.46, 0.53, 'paintedStock:#89becd')
  k.box(0, 2.106, -0.232, 2.48, 1.122, 0.056, walnut)
  k.box(0, 2.107, -0.196, 1.277, 1.027, 0.024, 'glass:#7e8581')
  for (const y of [1.55, 2.664]) k.box(0, y, -0.087, 2.495, 0.044, 0.312, wood)
  for (const s of [-1, 1]) {
    for (const d of [0.656, 1.222]) k.box(s * d, 2.107, -0.087, 0.043, 1.11, 0.306, wood)
    for (let i = 0; i < 4; i++) {
      const y = 1.57 + i * 0.265
      if (i) k.box(s * 0.94, y, -0.085, 0.55, 0.03, 0.294, wood)
      for (let j = -1; j <= 1; j++) {
        const x = s * 0.94 + j * 0.158
        k.cyl(x, y + 0.094, -0.061, 0.067, 0.067, 0.163, i === 3 ? cream : '#ab6e42', 8)
        k.box(x, y + 0.082, 0.003, 0.114, 0.068, 0.011, blue)
      }
    }
    for (const d of [0.318, 0.924]) {
      if (s < 0 && d === 0.924) {
        for (let i = 0; i < 3; i++) {
          k.box(-0.924, 0.149 + i * 0.214, 0.293, 0.555, 0.212, 0.07, '#462f22')
          for (const side of [-1, 1])
            k.box(-0.924 + side * 0.129, 0.149 + i * 0.214, 0.342, 0.245, 0.181, 0.077, blue)
        }
      } else k.box(s * d, 0.37, 0.293, 0.567, 0.622, 0.065, wood)
      k.box(s * d, 0.816, 0.293, 0.569, 0.215, 0.065, wood)
      k.rod(s * d - 0.059, 0.813, 0.336, s * d + 0.059, 0.813, 0.336, 0.019, brass)
    }
    const x = s * 0.748
    k.cyl(x, 1.101, 0.057, 0.027, 0.081, 0.17, brass)
    k.cyl(x, 1.194, 0.057, 0.17, 0.17, 0.021, cream)
    k.cyl(x, 1.264, 0.057, 0.138, 0.138, 0.119, s < 0 ? '#643321' : '#dbb26b')
    k.cyl(x, 1.327, 0.057, 0.139, 0.139, 0.016, s < 0 ? '#d19c70' : cream)
  }
  k.box(0, 1.154, 0.002, 0.331, 0.26, 0.065, '#383330', -0.16)
}

export function tearoom(k: Kit) {
  // Follow the taper of the southern party wall behind the right window.
  k.box(-2.358, 1.51, -4.42, 0.104, 3.16, 9.17, cream)
  k.box(2.812, 1.51, -4.453, 0.096, 3.16, 9.164, cream, 0, 0.117)
  k.box(-0.01, 1.51, -8.93, 4.79, 3.16, 0.106, 'paintedStock:#7baab2')
  for (const [y, tint] of [
    [0, '#aaa49b'],
    [3.049, cream],
  ] as const)
    sheet(k, [-2.37, y, 0.185], [3.46, y, 0.185], [2.38, y, -8.96], [-2.37, y, -8.96], tint)
  for (let i = 0; i < 9; i++) k.box(-1.785 + i * 0.558, 0.002, -2.24, 0.009, 0.004, 4.74, '#695e54')
  for (let i = 0; i < 8; i++) k.box(0.217, 0.002, -0.485 - i * 0.555, 5.156, 0.005, 0.009, '#695e54')
  // The left aisle rises past the dresser to a second run of tables.
  k.box(0.016, 0.076, -6.861, 4.72, 0.158, 4.132, '#b8b0a2')
  k.box(-1.316, 0.057, -4.104, 2.002, 0.04, 1.41, '#ada69b', 0.11)
  for (let i = 0; i < 4; i++)
    k.box(-1.316, 0.023 + i * 0.035, -3.567 - i * 0.32, 1.952, 0.009, 0.054, '#383432', 0.11)
  k.box(1.236, 1.526, -4.45, 3.266, 3.052, 0.752, cream)
  k.box(-1.29, 2.831, -4.441, 2.089, 0.491, 0.766, cream)
  k.rod(-0.467, 0.95, -3.93, -0.467, 1.086, -4.862, 0.034, wood)
  for (const s of [-1, 1]) {
    const z = -4.396 + s * 0.278,
      y = 1.018 - s * 0.041
    k.rod(-0.467, y, z, -0.384, y - 0.051, z, 0.012, brass)
  }
  k.at(0.974, 0, -3.829, 0, () => dresser(k))
  k.box(-2.287, 1.784, -1.944, 0.071, 0.902, 2.065, walnut)
  k.box(-2.244, 1.784, -1.944, 0.019, 0.803, 1.968, 'glass:#6c7773')
  for (const x of [-1.665, 2.24]) {
    teaTable(k, x, 0, -1.583)
    pendant(k, x, 2.232, -1.59)
  }
  for (const z of [-5.821, -7.669]) {
    for (const x of [-1.692, 1.616]) teaTable(k, x, 0.155, z)
    pendant(k, -0.936, 2.294, z)
    pendant(k, 0.962, 2.294, z)
  }
  for (const x of [-1.202, 0, 1.202]) {
    k.box(x, 1.791, -8.837, 0.772, 1.065, 0.081, walnut)
    panel(k, x, 1.791, -8.791, 0.705, 0.996, cream)
    panel(k, x, 1.854, -8.786, 0.561, 0.68, x === 0 ? '#81bfc2' : '#c6886d')
  }
}
