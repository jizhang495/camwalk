import type { Kit } from '../kit'
import { coat } from './homeFinish'
import { casement } from './orchardAsterParts'
import { door } from './orchardFacades'
import { sheet } from './placeParts'

export const stock = coat('gault:#debb84')
export const blue = coat('render:#acbaca')
export const chalk = coat('render:#e6dac7')
export const red = coat('brick:#a66450')
export const slate = 'slate:#565960'
export const trim = 'castConcrete:#d6be93'

// The key-shaped lintels have a splayed end and a very fine shadow
// under the larger stone head.
export function keyed(k: Kit, x: number, y: number, w = 1.335, h = 1.266, n = 2) {
  casement(k, x, y, w, h, n)
  const u = w / 2 + 0.065,
    t = y + h / 2 + 0.043
  sheet(
    k,
    [
      [x - u, t, 0.074],
      [x + u, t, 0.074],
      [x + u + 0.091, t + 0.212, 0.074],
      [x - u - 0.091, t + 0.212, 0.074],
    ],
    trim
  )
  k.box(x, t + 0.012, 0.056, 2 * u, 0.023, 0.075, '#866e54')
}

export function entrance(k: Kit, x: number, colour: string, w = 2.143) {
  door(k, x, colour, 'single', false)
  k.box(x, 2.391, 0.499, w - 0.12, 0.114, 1.087, trim)
  k.box(x, 2.485, 0.488, w, 0.073, 1.198, 'metal:#676764')
  k.box(x, 2.37, 1.042, w - 0.072, 0.086, 0.077, '#f0e1ca')
  for (const sign of [-1, 1]) {
    const u = x + sign * w * 0.327
    k.rod(u, 2.492, 0.938, u, 2.914, 0.054, 0.023, 'metal:#adaca0', 5)
  }
}

// A parapet above the party wall with stepped courses at its foot.
export function verge(k: Kit, x: number, d: number, eaves: number, ridge: number) {
  k.box(x, eaves - 0.306, 0.015, 0.291, 1.173, 0.311, stock.tint)
  for (let i = 0; i < 4; i++)
    k.box(x, eaves - 0.883 - 0.091 * i, 0.023 - 0.016 * i, 0.292, 0.073, 0.299, stock.tint)
  const a = Math.atan2(ridge - eaves, d / 2)
  for (const s of [-1, 1]) {
    const z = -d / 2 + (s * d) / 4
    k.box(
      x,
      (eaves + ridge) / 2 + 0.043,
      z,
      0.267,
      0.216,
      Math.hypot(ridge - eaves, d / 2) + 0.133,
      stock.tint,
      s * a
    )
    k.box(
      x,
      (eaves + ridge) / 2 + 0.183,
      z,
      0.301,
      0.127,
      Math.hypot(ridge - eaves, d / 2) + 0.284,
      trim,
      s * a
    )
  }
}
