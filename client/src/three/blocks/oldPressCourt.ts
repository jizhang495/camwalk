import type { Kit } from '../kit'
import { aged, ashlar, iron, paint, panel, panes, quad, sides, slate } from './oldPress'

// The early court ranges have continuous sill courses and matching
// six-over-six sashes. Levels are relative to the west range foundation.
export const sills = [1.081, 4.855, 8.564]
export const heights = [2.489, 2.277, 2.177]
export const stock = 'stock:#af9e84'
export const gauged = 'stock:#87725b'
export const courtEave = 12.308

type Corner = [number, number]

// A low hipped roof behind the stone parapets, with a ridge running
// parallel to the first edge of each four-sided wing.
export function hip(
  k: Kit,
  corners: [Corner, Corner, Corner, Corner],
  ends: [Corner, Corner],
  level: number,
  rise: number
) {
  const at = ([x, z]: Corner, y: number): [number, number, number] => [x, y, z]
  const [a, b, c, d] = corners.map((p) => at(p, level - 0.018))
  const [l, r] = ends.map((p) => at(p, level + rise))
  quad(k, a, b, r, l, slate)
  quad(k, c, d, l, r, slate)
  k.tri(a, l, d, slate)
  k.tri(b, c, r, slate)
  k.rod(...l, ...r, 0.077, 'metal:#777678', 6)
}

export function sash(k: Kit, x: number, sill: number, h: number, glass: string, w = 1.039) {
  panes(k, x, sill + h / 2, w, h, 3, 4, paint, glass)
  k.box(x, sill + h / 2, 0.083, w, 0.079, 0.056, paint)
  k.box(x, sill - 0.071, 0.045, w + 0.142, 0.12, 0.197, ashlar)
  k.tri(
    [x - w / 2 - 0.071, sill + h + 0.048, 0.028],
    [x + w / 2 + 0.071, sill + h + 0.048, 0.028],
    [x + w / 2 + 0.192, sill + h + 0.333, 0.028],
    gauged
  )
  k.tri(
    [x + w / 2 + 0.192, sill + h + 0.333, 0.028],
    [x - w / 2 - 0.192, sill + h + 0.333, 0.028],
    [x - w / 2 - 0.071, sill + h + 0.048, 0.028],
    gauged
  )
}

export function courses(k: Kit, w: number) {
  for (const y of [sills[1], sills[2]]) k.box(0, y - 0.097, 0.019, w, 0.135, 0.198, aged)
  k.box(0, 11.507, 0.016, w, 0.152, 0.169, gauged)
  k.box(0, 11.686, 0.052, w, 0.188, 0.254, aged)
  k.box(0, 11.823, 0.109, w, 0.108, 0.326, ashlar)
  k.box(0, courtEave, 0.012, w, 0.147, 0.309, aged)
}

export function basement(k: Kit, x: number, top: number, w = 1.103) {
  k.box(x, top - 0.446, 0.068, w + 0.135, 0.96, 0.101, '#443e35')
  k.at(x, top, 0.105, 0, () => panes(k, 0, -0.451, w, 0.818, 3, 2, '#c9c4b5', 'glass:#3d4347'))
  k.box(x, top + 0.064, 0.073, w + 0.141, 0.105, 0.212, aged)
}

export function railing(k: Kit, x: number, w: number, bottom: number, top: number) {
  const n = Math.ceil(w / 0.206)
  for (const y of [bottom + 0.157, top - 0.112]) k.box(x, y, 0.208, w, 0.05, 0.042, iron)
  for (let i = 0; i <= n; i++) {
    const u = x + w * (i / n - 0.5)
    if (i % 6 === 0 || i === n) k.box(u, (top + bottom) / 2, 0.215, 0.048, top - bottom, 0.052, iron)
    else panel(k, u, (top + bottom) / 2, 0.218, 0.024, top - bottom - 0.054, iron)
  }
}

export function yardBand(k: Kit, x: number, y: number, w: number, h: number, n: number) {
  // Multipane clerestories above the service court. Each pier has a
  // moulded cap beneath the continuous entablature.
  k.box(x, y - h / 2 - 0.071, 0.037, w + 0.162, 0.17, 0.208, ashlar)
  k.box(x, y + h / 2 + 0.064, 0.039, w + 0.184, 0.186, 0.217, paint)
  const pitch = w / n
  for (let i = 0; i < n; i++) {
    const u = x + (i - (n - 1) / 2) * pitch
    panes(k, u, y, pitch - 0.135, h, 4, 4, paint, i % 3 ? 'glass:#61717e' : 'glass:#586671')
    k.box(u, y, 0.081, 0.079, h, 0.091, paint)
    k.box(u, y + 0.012, 0.072, pitch - 0.101, 0.065, 0.076, paint)
  }
  for (let i = 0; i <= n; i++) {
    const u = x + (i - n / 2) * pitch
    k.box(u, y, 0.056, 0.153, h, 0.18, paint)
    for (const s of sides) k.box(u, y + s * (h / 2 - 0.093), 0.076, 0.208, 0.145, 0.2, ashlar)
  }
}

// Open iron flights wrapping the internal corner of the service yard.
// At pavement height the steelwork is compressed against the masonry.
export function fireEscape(k: Kit, start: number, end: number, base: number, top: number, depth: number) {
  const rise = top - base,
    run = end - start,
    mid = (start + end) / 2
  const steps = Math.ceil(rise / 0.2)
  const metal = 'enamel:#303336'
  const r = Math.atan2(rise, run)
  k.box(mid, (top + base) / 2 - 0.071, depth - 0.064, Math.hypot(rise, run), 0.16, 0.093, metal, 0, 0, r)
  k.box(mid, (top + base) / 2 + 0.944, depth - 0.056, Math.hypot(rise, run), 0.058, 0.055, metal, 0, 0, r)
  for (let i = 0; i < steps; i++) {
    const t = (i + 0.5) / steps
    k.box(start + run * t, base + t * rise, depth / 2, run / steps + 0.018, 0.069, depth, metal)
    if (i % 2 === 0) k.box(start + run * t, base + t * rise + 0.436, depth - 0.045, 0.035, 1.017, 0.034, metal)
  }
}

export function landing(k: Kit, x: number, y: number, w: number) {
  k.box(x, y - 0.084, 0.477, w, 0.168, 1.056, iron)
  k.box(x, y + 0.952, 0.953, w, 0.055, 0.055, iron)
  const n = Math.ceil(w / 0.284)
  for (let i = 0; i <= n; i++) k.box(x + w * (i / n - 0.5), y + 0.457, 0.96, 0.031, 0.938, 0.028, iron)
  for (const s of sides) k.box(x + s * w * 0.364, y - 0.517, 0.449, 0.086, 0.078, 1.134, iron, -0.777)
}

export function grille(k: Kit, w: number, h: number) {
  const metal = 'enamel:#343733'
  const n = Math.ceil(w / 0.156)
  for (let i = 0; i <= n; i++) {
    const u = w * (i / n - 0.5)
    k.box(u, h / 2 - 0.125, 0, 0.029, h + 0.24, 0.032, metal)
  }
  for (const s of sides) {
    k.box(s * 0.052, h / 2 - 0.125, 0, 0.072, h + 0.224, 0.081, iron)
    for (const y of [0.135, 0.866, h - 0.416, h - 0.065])
      k.box((s * w) / 4, y, 0, w / 2 - 0.052, 0.076, 0.064, metal)
    k.box(s * (w / 2 - 0.042), h / 2 - 0.125, 0, 0.097, h + 0.201, 0.103, iron)
  }
  k.box(0, 0.989, 0, 0.276, 0.215, 0.144, iron)
}
