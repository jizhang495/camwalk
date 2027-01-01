import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { charcoal, ribbon, silver } from './scienceParkOfficeParts'

// A shallow reveal and a folded metal sill on each run of lights.
export function strip(
  k: Kit,
  left: number,
  right: number,
  y: number,
  h: number,
  lights: number,
  trim = silver
) {
  ribbon(k, left, right, y, y + h, lights, trim)
  const m = (left + right) / 2
  for (const x of [left - 0.026, right + 0.026]) k.box(x, y + h / 2, 0.068, 0.063, h + 0.116, 0.177, trim)
  k.box(m, y - 0.038, 0.112, right - left + 0.159, 0.064, 0.24, trim, 0.037)
  k.box(m, y + h + 0.047, 0.144, right - left + 0.168, 0.076, 0.331, trim)
}

// Tilt the metal blades clear of the glazing and corner trim.
export function louvres(k: Kit, l: number, r: number, bottom: number, top: number, n: number, finish: string) {
  const y = (bottom + top) / 2,
    w = r - l,
    m = (l + r) / 2
  for (const x of [l + 0.536, r - 0.536]) panel(k, x, y, 0.158, 0.055, top - bottom, charcoal)
  for (const x of [l, r]) k.box(x, y, 0.26, 0.083, top - bottom + 0.022, 0.431, silver)
  for (let i = 0; i < n; i++)
    k.box(m, bottom + ((i + 0.5) * (top - bottom)) / n, 0.347, w, 0.056, 0.27, finish, 0.453)
}
