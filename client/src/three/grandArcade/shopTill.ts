import type { Kit } from '../kit'
import type { ShopFixture } from './retailLayout'

// The cashier's tablet tilts back over its stand. The reader and a small
// amount display face the customer across the counter.
export function shopTill(k: Kit, f: ShopFixture) {
  const y = f.height - 0.29
  const slate = '#292931'
  k.box(0, y + 0.012, -0.08, 0.23, 0.024, 0.16, slate)
  k.box(0, y + 0.093, -0.085, 0.08, 0.16, 0.036, '#676369', 0.18)
  k.box(0, y + 0.196, -0.098, 0.32, 0.18, 0.021, slate, 0.25)
  k.box(0, y + 0.199, -0.109, 0.298, 0.158, 0.004, '!#8099a5', 0.25)
  k.box(0, y + 0.212, -0.083, 0.158, 0.062, 0.01, '#151920', 0.25)
  k.box(0.034, y + 0.21, -0.077, 0.063, 0.012, 0.004, '!#afe6ce', 0.25)
  k.box(0.064, y + 0.022, 0.146, 0.093, 0.044, 0.15, slate)
  k.box(0.064, y + 0.055, 0.146, 0.098, 0.026, 0.168, '#47484e', 0.24)
  k.box(0.064, y + 0.078, 0.116, 0.076, 0.004, 0.075, '!#80acc0', 0.24)
}
