import type { Kit } from '../kit'
import { windowGlass } from '../wallPanel'
import { coat } from './homeFinish'
import { door } from './orchardFacades'
import { sheet, type P3 } from './placeParts'

export const buff = coat('gault:#d2ae7b')
export const cream = coat('render:#eee3c8')
export const frame = 'metal:#2f2b29'
const stone = 'castConcrete:#d2b387'

// Aster has dark mullions and pale sills, including on the lower storey.
// The flats have a narrower lintel than the houses across the drive.
export function casement(
  k: Kit,
  x: number,
  y: number,
  w = 1.146,
  h = 1.276,
  n = 2,
  trim: 'sill' | 'both' | 'none' = 'sill'
) {
  k.box(x, y, 0.034, w + 0.06, h + 0.077, 0.117, '#836b4c')
  k.box(x, y, 0.087, w, h, 0.065, frame)
  const step = (w - 0.071) / n
  for (let j = 0; j < n; j++)
    windowGlass(
      k,
      x + step * (j - (n - 1) / 2),
      y,
      0.127,
      step - 0.064,
      h - 0.138,
      Math.round(x * 2.7 + y * 11)
    )
  if (trim === 'none') return
  k.box(x, y - h / 2 - 0.062, 0.083, w + 0.172, 0.093, 0.244, stone)
  if (trim === 'both') k.box(x, y + h / 2 + 0.111, 0.049, w + 0.321, 0.172, 0.138, stone)
}

export function glassCanopy(k: Kit, x: number, paint = '#372c26') {
  door(k, x, paint, 'single', false)
  k.box(x, 2.452, 0.507, 1.907, 0.041, 1.059, 'glass:#abc5c1')
  for (const sign of [-1, 1]) {
    const u = x + sign * 0.685
    k.box(u, 2.398, 0.504, 0.054, 0.075, 1.067, 'metal:#77736a')
    k.rod(u, 2.874, 0.049, u, 2.45, 0.84, 0.022, 'metal:#858379', 5)
  }
}

export function attic(k: Kit, x: number, eaves: number, ridge: number, d: number) {
  const slope = ((ridge - eaves) * 2) / d
  const gap = 0.722,
    b = eaves + slope * gap - 0.039,
    h = 1.569,
    z = h / slope
  k.at(x, 0, -gap, 0, () => {
    k.box(0, b + h / 2, 0, 1.644, h, 0.125, 'metal:#666765')
    for (const s of [-1, 1]) {
      const side: P3[] = [
        [s * 0.822, b, 0],
        [s * 0.822, b + h, -z],
        [s * 0.822, b + h, 0],
      ]
      sheet(k, s === 1 ? side : side.reverse(), 'metal:#868681')
    }
    k.box(0, b + h, 0.018 - z / 2, 1.841, 0.144, z + 0.259, '#e4dfd1')
    k.box(0, b + h + 0.119, 0.014 - z / 2, 1.894, 0.084, z + 0.343, 'metal:#656465')
    k.at(0, 0, 0.069, 0, () => casement(k, 0, b + 0.752, 1.317, 1.24, 2, 'none'))
  })
}
