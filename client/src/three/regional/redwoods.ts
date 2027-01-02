import type { Kit } from '../kit'
import { panel, windowGlass } from '../wallPanel'
import type { Hole } from './homeFronts'
import { balustrade, cladding } from './homeModern'
import { glazed } from './placeParts'
import { dean, fray } from './places/plans/westRoadside'

// Two fronts to the same courtyard. The October and November 2020
// Cambridge 2000 views give the window divisions, set-backs and steps in
// the parapet. The returns are estimates. Both entrances face the court.
const ivory = 'render:#e9e4d7'
const trim = 'metal:#333332'
const shadows = ['glass:#3f4548', 'glass:#383a3a', 'glass:#555b59', 'glass:#374345']
const rail = 'glass:#9baba6'
type House = typeof dean

/** A dark aluminium frame behind the rendered reveals. Keep the pane
 * uninterrupted across the broad horizontal lights on Fray House. */
function windowBand(k: Kit, x: number, y: number, width: number, height: number, lights: number, seed: number) {
  const mid = y + height / 2
  windowGlass(k, x, mid, -0.132, width, height, seed, false, shadows[seed % shadows.length])
  const step = (width - 0.06) / lights
  if (height > 2) {
    // Drawn curtains show through the sides of the sliding lights.
    for (const s of [-1, 1]) {
      const span = (seed % 2 ? 1 : -1) === s ? 0.36 : 0.75
      const x0 = x + s * (width / 2 - span / 2)
      panel(k, x0, mid, -0.118, span, height, 'glass:#95968a')
      for (let i = 1; i < span / 0.13; i++)
        panel(k, x0 - span / 2 + i * 0.13, mid, -0.11, 0.035, height, 'glass:#797d75')
    }
  } else if (seed % 3 === 0) {
    const side = seed % 2 ? -1 : 1
    panel(k, x + side * (width / 2 - step * 0.43), mid, -0.118, step * 0.83, height, 'glass:#797a72')
  }
  for (let i = 0; i <= lights; i++) k.box(x + (i - lights / 2) * step, mid, -0.082, 0.064, height, 0.075, trim)
  for (const v of [y + 0.03, y + height - 0.03]) k.box(x, v, -0.077, width, 0.061, 0.078, trim)
  k.box(x, y - 0.014, -0.028, width, 0.036, 0.194, trim)
}

// The skin is 18 cm ahead of the core. Fill only the margins around each
// opening, so the deep jambs and soffits cast real shadows across the glass.
function streetBay(k: Kit, left: number, right: number, w: number, tall: boolean, seed: number) {
  const x = (left + right) / 2
  const margin = (right - left - w) / 2
  const low = tall ? 0.04 : 1.21
  const head = 2.47
  const rise = 3.24
  const slab = (from: number, to: number) => k.box(x, (from + to) / 2, -0.09, w, to - from, 0.18, ivory)
  for (const u of [left + margin / 2, right - margin / 2]) k.box(u, 2.46, -0.09, margin, 7.32, 0.18, ivory)
  slab(-1.2, low)
  slab(head, rise + low)
  slab(rise + head, 6.12)
  for (let i = 0; i < 2; i++) windowBand(k, x, i * rise + low, w, head - low, 4, seed + i)
}

function guard(k: Kit, left: number, right: number, front: number, back: number, high: number) {
  k.box((left + right) / 2, high + 0.021, front, right - left, 0.062, 0.06, trim)
  balustrade(k, left, right, high, front, rail, 1.19)
  for (const x of [left, right])
    k.at(x, high, front, Math.PI / 2, () => balustrade(k, 0, front - back, 0, 0, rail, 1.19))
}

function balconies(k: Kit) {
  streetBay(k, 0, 6.49, 4.86, true, 3)
  streetBay(k, 6.49, 12.47, 4.84, false, 1)
  streetBay(k, 12.47, dean.width, 4.91, true, 5)
  for (const [left, right] of [
    [0, 6.42],
    [12.55, dean.width],
  ]) {
    const w = right - left,
      x = left + w / 2
    for (const y of [0, 3.24]) {
      k.box(x, y - 0.19, 0.94, w, 0.36, 1.88, ivory)
      k.box(x, y, 0.95, w + 0.04, 0.065, 1.9, trim)
      guard(k, left + 0.05, right - 0.05, 1.83, 0, y + 0.035)
      const sconce = x < 8 ? right - 0.36 : left + 0.36
      k.box(sconce, y + 1.98, 0.076, 0.12, 0.34, 0.15, trim)
    }
  }
}

function ribbons(k: Kit) {
  const bay = fray.width / 4
  for (let i = 0; i < 4; i++) streetBay(k, i * bay, (i + 1) * bay, 4.95, false, i + 2)
  // Standing-seam canopy over the western pair, and one exposed downpipe.
  k.box(bay, 5.94, 0.67, 2 * bay - 0.06, 0.25, 1.35, 'metal:#909393')
  k.box(bay, 6.08, 0.68, 2 * bay, 0.059, 1.41, trim)
  for (let i = 1; i < 22; i++) panel(k, (i * 2 * bay) / 22, 5.94, 1.349, 0.02, 0.25, '#535652')
  k.cyl(2 * bay + 0.07, 2.83, 0.092, 0.054, 0.054, 6.19, 'metal:#87847d', 6)
}

/** The west penthouse opens onto a glass terrace. Across the court the
 * windows start above the parapet, with a narrow open return at the step. */
function penthouse(k: Kit, house: House) {
  const west = house === dean
  const left = west ? 5.68 : 1.44
  const right = west ? 19.04 : 20.44
  const w = right - left
  const setBack = west ? 3.26 : 3.59
  const d = house.depth - setBack - 1.13
  const zinc = west ? 'zinc:#534f4d' : 'zinc:#898f90'
  const paint = west ? 'matte:#534f4d' : 'matte:#898f90'
  const high = west ? 4.01 : 3.41
  const panes = west ? 2 : 3
  const low = west ? 0.99 : 1.09
  const head = west ? 3.28 : 2.25
  k.at(left, 6.12, -setBack, 0, () => {
    k.box(w / 2, high / 2, -d / 2 - 0.09, w, high, d - 0.18, paint)
    const holes: Hole[] = Array.from({ length: panes }, (_, i) => ({
      kind: 'window',
      x: ((i + 0.5) * w) / panes,
      w: w / panes - 1.18,
      low,
      top: head,
      deep: 0.15,
      lights: 4,
    }))
    cladding(k, [0, w], [0, high], 0, zinc, holes)
    for (const [i, opening] of holes.entries()) {
      const { x, w: span } = opening
      windowBand(k, x, low, span, head - low, 4, 8 + i)
      for (const u of [x - span / 2, x + span / 2])
        k.box(u, (low + head) / 2, -0.088, 0.042, head - low, 0.18, trim)
      for (const y of [low, head]) k.box(x, y, -0.088, span, 0.034, 0.18, trim)
    }
    for (const side of [-1, 1]) {
      k.at(side < 0 ? 0 : w, 0, -d / 2, (side * Math.PI) / 2, () => {
        cladding(k, [-d / 2, d / 2], [0, high], 0.007, zinc)
        for (const x of [-3.81, 2.42])
          k.at(x, 0, 0.025, 0, () =>
            glazed(k, 0, low + 0.21, 2.29, 1.5, { frame: trim, glass: shadows[2], sill: '' })
          )
      })
    }
    k.at(w / 2, 0, -d, Math.PI, () => {
      for (const h of holes) glazed(k, h.x - w / 2, 0.92, 3.45, 1.83, { frame: trim, lights: 3, sill: '' })
    })
    k.box(w / 2, high + 0.046, -d / 2, w + 0.1, 0.092, d + 0.1, trim)
  })
  if (west) guard(k, left + 0.19, right - 0.08, -0.19, -setBack, 7.125)
}

function lobby(k: Kit) {
  k.box(0, 2.64, 0.77, 4.53, 0.18, 1.64, trim)
  k.box(0, 1.23, 0.06, 2.58, 2.46, 0.13, trim)
  for (const s of [-1, 1]) {
    windowGlass(k, 0.62 * s, 1.22, 0.134, 1.16, 2.31, 4)
    k.box(0.11 * s, 1.05, 0.188, 0.041, 0.73, 0.058, 'metal:#adb2ae')
  }
  k.box(1.54, 1.25, 0.054, 0.23, 0.43, 0.11, trim)
  for (let i = 0; i < 4; i++) panel(k, 1.54, i * 0.058 + 1.13, 0.114, 0.145, 0.036, '#aeaba1')
  for (let i = 0; i <= 6; i++) {
    const h = 1.3 - 0.164 * i
    k.box(0, h / 2 - 1.3, i ? 0.78 + i * 0.28 : 0.46, 3.37, h, i ? 0.28 : 0.92, 'castConcrete:#bcb8ac')
  }
  for (const x of [-1.56, 1.56]) {
    k.rod(x, 0.89, 0.18, x, 0.89, 0.92, 0.028, trim, 6)
    k.rod(x, 0.89, 0.92, x, -0.094, 2.6, 0.028, trim, 6)
    for (const z of [0.92, 2.6]) {
      const y = z < 1 ? 0 : -0.984
      k.rod(x, y - 0.18, z, x, y + 0.89, z, 0.025, trim, 6)
    }
  }
}

function house(k: Kit, home: House) {
  const { width: w, depth: d, floor, origin, yaw } = home
  const west = home === dean
  k.at(origin[0], floor, origin[1], yaw, () => {
    // A continuous foundation down to the lowest garden corner.
    k.box(w / 2, 2.29, -d / 2 - 0.09, w, 7.66, d - 0.18, ivory)
    const span = west ? w : 19.12
    k.box(span / 2, 6.58, -d / 2, span, 0.92, d, ivory)
    k.box(span / 2, 7.083, -d / 2, span + 0.052, 0.086, d + 0.05, trim)
    if (!west) k.box((w + span) / 2, 6.16, -d / 2, w - span + 0.046, 0.08, d + 0.05, trim)
    if (west) balconies(k)
    else ribbons(k)
    penthouse(k, home)
    for (const s of [-1, 1]) {
      k.at(s < 0 ? 0 : w, 0, -d / 2, (s * Math.PI) / 2, () => {
        const court = west === s > 0
        if (court) lobby(k)
        const positions = west && !court ? [-1.15] : [-6.05, 5.9]
        for (const x of positions) {
          for (const level of [0, 3.24])
            glazed(k, x, level + 0.76, court ? 1.22 : 1.48, 1.76, { frame: trim, glass: shadows[2], sill: '' })
        }
        for (const x of [-8.36, 7.37]) k.cyl(x, 2.98, 0.068, 0.063, 0.063, 6.91, 'metal:#777571', 6)
      })
    }
    k.at(w / 2, 0, -d, Math.PI, () => {
      const n = west ? 3 : 4
      for (let i = 0; i < n; i++)
        for (const level of [0, 3.24])
          glazed(k, ((i + 0.5) / n - 0.5) * w, level + 0.38, 4.29, 2.09, {
            frame: trim,
            lights: 4,
            glass: shadows[i],
            sill: '',
          })
    })
  })
}

export function redwoods(k: Kit) {
  house(k, dean)
  house(k, fray)
}
