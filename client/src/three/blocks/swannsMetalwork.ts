import type { Feature } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'

// The four Swann's Road footprints all run left to right as seen from outside.
// Keep heads level but put the bottom of each door on its own patch of ground.
type Wall = { edge: number; width: number; foot: number; grade: (x: number) => number }
export function elevations(k: Kit, site: Feature, paint: (wall: Wall) => void) {
  const level = foundationLevel(site)
  site.points.forEach((a, edge) => {
    const b = site.points[(edge + 1) % site.points.length]
    const dx = b[0] - a[0],
      dz = b[1] - a[1]
    const width = Math.hypot(dx, dz)
    const foot = wallProfile(a, b, level, -0.17).base
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(-dz, dx), () => {
      paint({ edge, width, foot, grade: (x) => (k.scope === 'building' ? 0 : k.ground(x, 0.16) - level) })
    })
  })
}

export const casingDepth = 0.19

export function casing(k: Kit, x: number, bottom: number, top: number, width: number, tint: string) {
  const h = top - bottom
  k.box(x, bottom + h / 2, -casingDepth / 2, width, h, casingDepth, tint)
}

// Shallow folded metal reveals and an overhanging sill. A high transom
// marks the opening lights separately from the full panes below.
export function lights(
  k: Kit,
  x: number,
  sill: number,
  head: number,
  w: number,
  n: number,
  frame: string,
  vent = true
) {
  const h = head - sill,
    y = (head + sill) / 2
  k.box(x, y, 0.028, w, h, 0.071, 'glass:#49606a')
  for (let j = 0; j <= n; j++) {
    const end = j === 0 || j === n
    k.box(x + w * (j / n - 0.5), y, end ? 0.074 : 0.072, end ? 0.09 : 0.055, h, end ? 0.17 : 0.085, frame)
  }
  k.box(x, head, 0.075, w + 0.1, 0.085, 0.18, frame)
  if (vent) k.box(x, head - h * 0.28, 0.091, w, 0.052, 0.065, frame)
  k.box(x, sill, 0.093, w + 0.18, 0.085, 0.225, 'metal:#b4bfbe')
}

export function staffDoor(k: Kit, x: number, step: number, colour: string, glazed = false) {
  const h = 2.17
  k.box(x, step + h / 2, 0.035, 1.025, h, 0.08, colour)
  for (const s of [-1, 1]) k.box(x + s * 0.52, step + h / 2, 0.074, 0.076, h, 0.16, 'metal:#4c5455')
  k.box(x, step + h, 0.076, 1.13, 0.096, 0.178, 'metal:#4c5455')
  k.box(x, step, 0.083, 1.17, 0.136, 0.266, 'stone:#b1b4ac')
  if (glazed) {
    k.box(x, step + 1.15, 0.083, 0.82, 1.83, 0.028, 'glass:#48606a')
    k.box(x, step + 0.94, 0.108, 0.88, 0.095, 0.05, colour)
  }
  k.box(x + 0.379, step + 1.02, 0.128, 0.052, glazed ? 0.43 : 0.16, 0.091, 'metal:#c0cbcd')
  k.box(x, step + 0.154, 0.092, 0.886, 0.12, 0.019, 'metal:#829092')
}

export function shutter(k: Kit, x: number, w: number, step: number, head: number, tint: string) {
  const h = head - step,
    y = (head + step) / 2
  const rail = 'metal:#4c5859'
  k.box(x, y, 0.028, w, h, 0.08, tint)
  for (let j = 1; j < 10; j++) k.box(x, step + (j * h) / 10, 0.069, w, 0.035, 0.024, 'metal:#58666a')
  for (const s of [-1, 1]) k.box(x + (s * w) / 2, y, 0.077, 0.138, h, 0.197, rail)
  k.box(x, head + 0.085, 0.113, w + 0.37, 0.283, 0.326, rail)
  k.box(x, step + 0.045, 0.094, w, 0.162, 0.08, 'enamel:#313637')
}

export function hopper(k: Kit, x: number, foot: number, head: number) {
  const pipe = 'metal:#596265'
  k.cyl(x, (foot + head) / 2, 0.124, 0.066, 0.066, head - foot, pipe, 6)
  k.box(x, head - 0.105, 0.104, 0.263, 0.252, 0.241, pipe)
  k.box(x, 0.78, 0.095, 0.175, 0.061, 0.213, 'metal:#8d9596')
}

export function bulkhead(k: Kit, x: number, y: number) {
  k.box(x, y, 0.128, 0.433, 0.23, 0.186, 'metal:#333937')
  k.box(x, y - 0.033, 0.23, 0.36, 0.135, 0.047, '#e6e5d3', -0.32)
}
