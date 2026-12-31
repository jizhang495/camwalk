import type { Kit } from './kit'
import { panel } from './wallPanel'

const steel = 'metal:#b2b1ac',
  black = '#202123',
  cream = '#f7f5eb'

// Through-wall terminal at pavement level. The surround and plinth belong
// to each shop. The keypad stays inside the 0.31 m sill depth.
export function cashMachineFace(k: Kit, x: number, brand: 'M&S' | 'NatWest') {
  k.box(x, 1.42, 0.116, 1.063, 1.436, 0.062, brand === 'M&S' ? 'enamel:#161719' : 'enamel:#431864')
  k.box(x, 1.241, 0.154, 0.893, 0.98, 0.057, '#bcb7ae')
  k.box(x, 1.662, 0.202, 0.873, 0.092, 0.13, steel)
  k.box(x, 1.617, 0.195, 0.735, 0.014, 0.082, 'light:#fff2d0')
  k.sign(x, 1.988, 0.154, brand === 'M&S' ? 0.456 : 0.787, 0.175, brand, 'transparent', cream, 0, {
    font: 'Arial,sans-serif',
    border: false,
    weight: 500,
    height: 0.98,
  })
  k.sign(x, 1.821, 0.154, 0.619, 0.093, 'FREE CASH', 'transparent', cream, 0, {
    font: 'Arial,sans-serif',
    border: false,
    tracking: 0.048,
  })
  k.box(x - 0.062, 1.375, 0.188, 0.548, 0.389, 0.048, '#45464b')
  panel(k, x - 0.062, 1.375, 0.214, 0.495, 0.329, 'glass:#685e88')
  for (let i = 0; i < 4; i++) {
    for (const s of [-1, 1]) k.box(x - 0.062 + s * 0.306, 1.261 + i * 0.075, 0.202, 0.04, 0.032, 0.046, steel)
    panel(k, x - 0.065, 1.452 - 0.048 * i, 0.217, i ? 0.236 : 0.337, 0.013, '#f4e4ba')
  }
  k.box(x + 0.344, 1.264, 0.207, 0.119, 0.064, 0.06, '#1f3026')
  panel(k, x + 0.344, 1.277, 0.24, 0.082, 0.01, '#96d551')
  for (const y of [0.829, 1.088]) {
    k.box(x, y, 0.196, 0.679, 0.069, 0.071, steel)
    panel(k, x, y + 0.012, 0.233, 0.584, 0.02, black)
  }
  k.box(x, 0.981, 0.218, 0.398, 0.069, 0.172, '#807c73', 0.19)
  for (const s of [-1, 1]) k.box(x + s * 0.19, 1.023, 0.231, 0.025, 0.109, 0.156, steel)
  for (let i = -1; i <= 1; i++)
    for (let j = -1; j <= 1; j++)
      k.box(x + i * 0.072, 1.02 - j * 0.009, 0.224 + j * 0.048, 0.055, 0.011, 0.033, '#d4cfc2', 0.19)
}
