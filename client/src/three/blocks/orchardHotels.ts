import type { Kit } from '../kit'
import { jamb, shelf } from '../regional/leisureFacades'
import { panel, sheet } from './botolphMasonry'
import { clearPane } from './norfolkJoinery'

export const frame = 'metal:#393f46'

// The hotels on the A14 show individual curtains and dark projecting
// casements. Keep guest rooms private. Top hung sashes reflect more sky.
export function roomWindow(k: Kit, x: number, y: number, w: number, h: number, seed: number, ajar = false) {
  const l = x - w / 2,
    r = x + w / 2,
    a = y - h / 2,
    b = y + h / 2
  panel(k, x, y, 0.023, w, h, frame)
  const tints = ['#8a9ca8', '#697d8a', '#8796a0', '#596774', '#72858d']
  panel(k, x, y, 0.038, w - 0.127, h - 0.127, 'glass:' + tints[seed % 5], 0.94, 0.65)
  if (ajar) {
    const z = 0.22
    sheet(
      k,
      [l + 0.044, a + 0.042, z],
      [r - 0.044, a + 0.042, z],
      [r - 0.044, b - 0.04, 0.044],
      [l + 0.044, b - 0.04, 0.044],
      frame
    )
    sheet(
      k,
      [l + 0.087, a + 0.095, z],
      [r - 0.087, a + 0.095, z],
      [r - 0.087, b - 0.084, 0.066],
      [l + 0.087, b - 0.084, 0.066],
      'glass:#8c9fae',
      0.93,
      1.04
    )
    k.box(x, a + 0.061, z, w - 0.093, 0.061, 0.067, frame)
  } else {
    for (const s of [-1, 1]) {
      const spread = seed % 4 === 0 ? 0.47 : 0.183 + 0.047 * ((seed + s * 2 + 10) % 4)
      const side = x + s * w * (0.448 - spread / 2)
      panel(k, side, y, 0.046, w * spread - 0.058, h - 0.147, 'glass:#8d99a7', 0.81, 0.63)
      panel(k, side + s * 0.036, y, 0.048, 0.031, h - 0.151, 'glass:#717f8e')
    }
  }
  for (const edge of [l, r]) jamb(k, edge, y, h, 0.001, 0.081, frame)
  shelf(k, x, b, w, 0, 0.081, frame)
  shelf(k, x, a, w + 0.052, 0, 0.134, frame)
  panel(k, x, a - 0.013, 0.134, w + 0.052, 0.032, frame)
}

// The entrance floor alone is transparent. Above it the stair and
// landing bands can still be read at a shallow angle from the street.
export function screen(k: Kit, w: number, base: number, top: number, n: number, stairs = false) {
  const y = (top + base) / 2,
    h = top - base
  panel(k, 0, y, 0.013, w, h, stairs ? 'glass:#45545f' : clearPane, 0.85, 0.68)
  for (let j = 0; j <= n; j++) k.box(w * (j / n - 0.5), y, 0.072, 0.067, h + 0.036, 0.109, frame)
  for (const a of [base, top]) k.box(0, a, 0.071, w + 0.06, 0.088, 0.108, frame)
  if (stairs) {
    for (let a = base + 2.71; a < top - 0.12; a += 2.835) {
      panel(k, 0, a, 0.024, w, 0.414, 'glass:#384349')
      for (const t of [-0.21, 0, 0.21]) k.box(0, a + t, 0.063, w, 0.051, 0.087, frame)
    }
  } else {
    k.box(0, top - 0.346, 0.061, w, 0.057, 0.096, frame)
    k.box(0, base + 0.812, 0.061, w, 0.049, 0.087, frame)
  }
}
