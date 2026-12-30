import type { Kit } from '../kit'
import { panel } from '../wallPanel'

// St Andrew’s Street. Furniture dimensions in metres, measured from the
// finished floor. Visitors at the desks face into the branch (negative Z).
const charcoal = '#292a2c'
const paper = '#f5f2e6'
const chrome = 'metal:#aaa9a1'

export function adviceDesk(k: Kit, trim: string, seat: string) {
  k.box(0, 0.738, 0, 1.57, 0.062, 0.749, trim)
  for (const s of [-1, 1]) k.box(s * 0.679, 0.354, 0, 0.093, 0.708, 0.682, trim)
  k.box(0, 0.504, -0.232, 1.31, 0.382, 0.049, '#6c6b69')
  // Pivot screen, flat keyboard and a folio on the visitor's side.
  k.box(0.318, 0.887, 0, 0.056, 0.24, 0.076, charcoal)
  k.box(0.318, 1.083, 0, 0.514, 0.313, 0.041, charcoal, 0, -0.22)
  k.box(0.332, 0.784, -0.219, 0.39, 0.027, 0.141, charcoal)
  k.box(-0.249, 0.78, 0.127, 0.221, 0.022, 0.307, paper, 0, 0.163)
  for (const s of [-1, 1]) {
    const x = s * 0.354
    k.cyl(x, 0.023, 0.743, 0.194, 0.213, 0.046, chrome, 8)
    k.cyl(x, 0.228, 0.743, 0.041, 0.041, 0.384, chrome, 6)
    k.box(x, 0.451, 0.743, 0.447, 0.089, 0.451, seat)
    k.box(x, 0.674, 0.938, 0.456, 0.452, 0.081, seat, 0.087)
  }
}

// Staggered pockets leave a different coloured strip of each leaflet visible.
export function brochures(k: Kit, accent: string, alt: string) {
  k.box(0, 0.024, 0, 0.641, 0.048, 0.31, chrome)
  k.box(0, 0.69, -0.069, 0.532, 1.286, 0.055, accent)
  const inks = [accent, alt, '#5b7781']
  for (let i = 0; i < 3; i++) {
    const y = 0.462 + 0.279 * i
    k.box(0, y, 0.017, 0.552, 0.035, 0.162, chrome)
    for (let j = 0; j < 3; j++) {
      const x = (j - 1) * 0.164
      k.box(x, y + 0.128, 0.026, 0.146, 0.223, 0.046, paper, -0.21)
      k.box(x, y + 0.149, 0.053, 0.127, 0.124, 0.008, inks[(i + j) % 3], -0.21)
    }
  }
}

export function terminal(k: Kit, casing: string, accent: string) {
  k.box(0, 0.916, 0, 0.852, 1.832, 0.407, casing)
  k.box(0, 1.351, 0.21, 0.738, 0.806, 0.054, charcoal)
  k.box(0, 1.805, 0.21, 0.814, 0.041, 0.038, accent)
  panel(k, -0.078, 1.509, 0.241, 0.473, 0.32, '!#a9c3ca')
  panel(k, 0.25, 1.46, 0.241, 0.124, 0.05, '!#6fbc88')
  k.box(-0.023, 1.154, 0.261, 0.443, 0.051, 0.105, chrome)
  k.box(0, 0.949, 0.303, 0.774, 0.062, 0.21, charcoal)
  k.box(-0.043, 0.991, 0.314, 0.191, 0.028, 0.143, chrome)
}
