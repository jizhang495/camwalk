import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { panel, windowGlass } from '../wallPanel'
import { coat, panel as brickFace } from './homeFinish'
import { jamb } from './millPanels'
import { parapet } from './places/plans/novoDental'

// D10 B262. Both former house plots now share the same brick, aluminium
// profiles and zinc upper floor. +X runs along a facade from the left jamb.
// https://www.onthemarket.com/details/17580813/
export const brick = 'paintedStock:#d1bfaa'
const masonry = coat('gault:#e5d8c6:#d8cbb9:0.48')
export const metal = 'metal:#c9c6b9'
export const zinc = 'metal:#c7c4b4'
export const cap = 'metal:#d5d2c4'
export const crown = 8.93

export function span(k: Kit, a: Vec2, b: Vec2, paint: (w: number) => void) {
  k.at(a[0], 0, a[1], yawOf(a, b), () => paint(Math.hypot(a[0] - b[0], a[1] - b[1])))
}

export function pier(k: Kit, x: number, w: number, lo = -0.234, hi = parapet, depth = 0.198) {
  k.box(x, (lo + hi) / 2, -(depth + 0.006) / 2, w, hi - lo, depth - 0.006, brick)
  brickFace(k, x - w / 2, x + w / 2, lo, hi, 0, masonry)
}

export function coping(k: Kit, w: number) {
  k.box(w / 2, parapet - 0.043, -0.107, w + 0.036, 0.101, 0.267, cap)
}

// Full-height windows with curtains behind the narrower opening light.
// The inset edge is dark even at the ends of the parapet.
export function window(k: Kit, x: number, w: number, y = 3.284, h = 2.202, split = true) {
  const mid = y + h / 2
  panel(k, x, mid, 0.003, w + 0.076, h + 0.065, 'metal:#625f55')
  windowGlass(k, x, mid, 0.012, w, h, x * 23, true, 'glass:#8a9590')
  if (split) {
    panel(k, x + 0.247 * w, mid + 0.013, 0.018, w * 0.432, h - 0.093, 'glass:#b8b5a3')
    for (const col of [0.112, 0.197, 0.294, 0.388])
      panel(k, x + w * col, mid + 0.018, 0.023, 0.029, h - 0.126, 'matte:#a8a693')
    jamb(k, x, mid, 0.046, 0.071, h, 0.061, metal)
    if (y < 6) k.box(x - w / 4, y + h * 0.476, 0.046, w / 2, 0.068, 0.071, metal)
  }
  for (const s of [-1, 1]) {
    jamb(k, x + (s * w) / 2, mid, 0.044, 0.057, h, 0.083, metal)
    k.box(x, mid + (s * h) / 2, 0.042, w + 0.051, 0.058, 0.093, metal)
  }
  k.box(x, y - 0.041, 0.051, w + 0.098, 0.057, 0.169, cap)
}

// A glass guard and an actual recess, with the private rooms closed.
export function balcony(k: Kit, x: number, width: number, y: number, depth: number) {
  const h = 2.185,
    mid = y + h / 2
  k.box(x, mid, -depth, width, h, 0.136, 'paintedStock:#b9ab9c')
  for (const s of [-1, 1]) {
    k.box(x + (s * (width - 0.124)) / 2, mid, -depth / 2, 0.122, h, depth, brick)
    k.box(x, mid + (s * h) / 2, -(depth + 0.027) / 2, width - 0.058, 0.078, depth - 0.027, 'stone:#b9ae97')
  }
  k.at(x, 0, -depth + 0.072, 0, () => window(k, 0, width - 0.519, y + 0.081, h - 0.152))
  panel(k, x, y + 0.494, -0.064, width - 0.218, 0.977, 'plateGlass:#a6b6af')
  k.box(x, y + 0.983, -0.066, width - 0.225, 0.054, 0.061, metal)
}

// The joints run vertically around the set-back upper floor. The seams
// stop at openings and continue across their lintels.
export function zincBay(k: Kit, w: number, opening = 0) {
  const low = parapet - 0.319
  k.box(w / 2, (low + crown) / 2, -0.096, w + 0.052, crown - low, 0.192, zinc)
  k.box(w / 2, crown - 0.056, -0.101, w + 0.083, 0.11, 0.271, cap)
  const pitch = w / Math.max(1, Math.round(w / 0.293))
  for (let x = pitch / 2; x < w; x += pitch) {
    const start = Math.abs(x - w / 2) <= opening / 2 + 0.036 ? 8.153 : low
    panel(k, x, (start + crown - 0.114) / 2, 0.007, 0.023, crown - 0.114 - start, 'metal:#888575')
  }
  if (opening) window(k, w / 2, opening, 7.039, 1.085, opening > 1.22)
}

// Two small panel banks broken by the vent and lift head in the photograph.
export function solar(k: Kit, x: number, z: number) {
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 4; j++) {
      const u = x + (i - 1) * 1.635,
        v = z + 1.173 * j
      k.box(u, crown + 0.127, v, 1.597, 0.047, 1.109, 'metal:#4b5050', -0.145)
      k.box(u, crown + 0.152, v, 1.541, 0.025, 1.047, 'glass:#454953', -0.145)
    }
}
