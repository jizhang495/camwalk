import type { Kit } from '../kit'
import { lightBicycle } from '../regional/stEdmundsCycles'
import { counter } from './displayJoinery'

// Nos 195–199 have two slightly different street alignments. Use the
// existing wall frame and floor datum of each bay for its display fittings.
// https://millroadtraders.wordpress.com/2014/06/15/cycle-king/
const steel = 'metal:#a4abae'
const charcoal = '#292a2b'
const enamel = ['#b73530', '#427386', '#d39b38', '#586449', '#e8dece']

// Wheel chock, raised plinth, assembled cycle and a ticket at the front.
export function cyclePlinth(k: Kit, x: number, z: number, yaw: number, seed: number, h: number) {
  k.at(x, 0, z, yaw, () => {
    k.box(0, h / 2, 0, 1.95, h, 0.569, charcoal)
    k.box(0, h - 0.057, 0.288, 1.94, 0.046, 0.013, '#eab91b')
    for (const s of [-1, 1]) k.box(-0.52, h + 0.046, s * 0.041, 0.406, 0.092, 0.03, steel)
    k.at(0, h, 0, 0, () => lightBicycle(k, seed))
    k.box(0.523, h + 0.138, 0.206, 0.02, 0.276, 0.02, steel)
    k.box(0.523, h + 0.311, 0.218, 0.261, 0.177, 0.024, '#fff3cc', -0.09)
    k.box(0.523, h + 0.363, 0.231, 0.223, 0.046, 0.016, '#b02021', -0.09)
  })
}

// Two rows of helmets with vent slots and a chin strap.
export function helmets(k: Kit) {
  k.box(0, 1.11, 0, 1.62, 2.18, 0.088, '#585553')
  for (const [i, y] of [0.85, 1.49].entries()) {
    k.box(0, y - 0.02, 0.2, 1.64, 0.04, 0.33, steel)
    for (let j = 0; j < 4; j++) {
      const u = (j - 1.5) * 0.389
      k.ball(u, y + 0.099, 0.197, 0.145, 0.117, 0.17, enamel[(j + 2 * i) % 5])
      for (const s of [-1, 1]) {
        k.box(u + s * 0.044, y + 0.205, 0.206, 0.023, 0.019, 0.123, charcoal)
        k.box(u + s * 0.055, y - 0.057, 0.376, 0.023, 0.161, 0.017, charcoal, 0, 0, s * 0.68)
      }
    }
  }
  k.box(0, 2.12, 0.162, 1.61, 0.093, 0.34, '#c7362d')
  k.box(0, 2.062, 0.288, 1.49, 0.027, 0.038, 'light:#fff1cf')
}

export function workshop(k: Kit) {
  k.at(2.04, 0, -3.27, 0, () => counter(k, 2.39, '#bd3228', '#bfac82'))
  k.box(2.23, 1.611, -4.56, 2.98, 1.428, 0.071, '#4b5053')
  for (let i = 0; i < 7; i++) {
    const x = 1.12 + i * 0.347,
      y = 1.97 - (i % 3) * 0.067
    k.box(x, y - 0.274, -4.49, 0.054, 0.534, 0.035, steel)
    k.box(x, y - 0.466, -4.486, 0.071, 0.196, 0.052, enamel[i % 3])
    k.cyl(x, y, -4.49, 0.068, 0.068, 0.043, steel, 8, Math.PI / 2)
  }
  k.at(5.22, 0, -4.48, 0, () => helmets(k))
}
