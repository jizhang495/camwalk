import type { Kit } from '../kit'
import { plate } from '../regional/magdaleneRiver'
import type { Hole } from '../regional/quaysideParts'
import { panel } from '../wallPanel'

// Joinery for Corfield Court and the two streets at its corners.
// The reveals are cut 12 cm into the wall. Keep the panes behind both
// layers of beading, with one continuous light on either side of the rail.
export const white = 'enamel:#eeeae0',
  iron = 'metal:#28292c',
  stone = 'portland:#e7d8ba',
  slate = 'slate:#acb0b6',
  tile = 'slate:#b79a82',
  gault = 'stock:#dbd2b4'

export function sash(k: Kit, opening: Hole, cols = 3, rows = 4, paint = white, pane?: string) {
  const { x, sill, w, h } = opening
  const y = sill + h / 2
  const rail = Math.floor(rows / 2)
  const mid = sill + (h * rail) / rows
  panel(k, x, (sill + mid) / 2, -0.105, w, mid - sill, pane ?? 'glass:#343e47')
  panel(k, x, (sill + h + mid) / 2, -0.09, w, sill + h - mid, pane ?? 'glass:#435061')
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.032), y, -0.08, 0.072, h, 0.087, paint)
    panel(k, x, y + s * (h / 2 - 0.034), -0.05, w - 0.09, 0.072, paint)
  }
  for (let i = 1; i < cols; i++) panel(k, x + w * (i / cols - 0.5), y, -0.072, 0.025, h - 0.1, paint)
  for (let j = 1; j < rows; j++)
    if (j !== rail) panel(k, x, sill + (h * j) / rows, -0.064, w - 0.1, 0.025, paint)
  k.box(x, mid, -0.055, w - 0.1, 0.06, 0.045, paint)
  k.box(x, sill - 0.037, -0.009, w + 0.15, 0.094, 0.27, stone)
}

/** Splayed soldier courses over the Georgian windows. */
export function lintel(k: Kit, { x, sill, w, h }: Hole, tint: string) {
  const a = x - w / 2,
    b = x + w / 2,
    y = sill + h
  plate(
    k,
    [
      [a, y],
      [b, y],
      [b + 0.15, y + 0.22],
      [a - 0.15, y + 0.22],
    ],
    [],
    tint,
    0.007
  )
}

export function pipe(k: Kit, x: number, h: number) {
  k.box(x, h / 2, 0.074, 0.085, h, 0.095, iron)
  for (let y = 0.32; y < h - 0.35; y += 2.1) k.box(x, y, 0.071, 0.138, 0.073, 0.14, iron)
  k.box(x, h - 0.125, 0.085, 0.2, 0.23, 0.16, iron)
  k.box(x, h - 0.045, 0.09, 0.265, 0.072, 0.2, iron)
}

export function pots(k: Kit, x: number, z: number, base: number, top: number, wall: string, n = 3) {
  const w = 0.3 * n + 0.26
  k.box(x, (base + top) / 2, z, w, top - base, 0.68, wall)
  k.box(x, top - 0.22, z, w + 0.09, 0.09, 0.78, wall)
  k.box(x, top, z, w + 0.15, 0.13, 0.85, wall)
  for (let i = 0; i < n; i++) {
    const u = x + (i - (n - 1) / 2) * 0.3
    const y = top + 0.57 + 0.06 * (i % 2)
    k.cyl(u, (y + top) / 2, z, 0.093, 0.13, y - top, '#955f49', 7)
    k.cyl(u, y, z, 0.115, 0.115, 0.09, '#86533d', 7)
    k.cyl(u, y + 0.047, z, 0.081, 0.081, 0.008, '#393731', 7)
  }
}

/** Narrow six-panel doors set back within the jambs. */
export function boarded(k: Kit, { x, sill, w, h }: Hole, paint: string, inset: string) {
  k.box(x, sill + h / 2, -0.128, w, h, 0.048, paint)
  for (const s of [-1, 1]) {
    for (const [v, t] of [
      [0.23, 0.3],
      [0.595, 0.326],
      [0.87, 0.126],
    ]) {
      panel(k, x + s * w * 0.208, sill + h * v, -0.096, w * 0.31, h * t, inset)
      panel(k, x + s * w * 0.208, sill + h * v, -0.084, w * 0.31 - 0.046, h * t - 0.05, paint)
    }
  }
  k.box(x, sill + h * 0.407, -0.072, 0.26, 0.06, 0.037, 'metal:#c5a06b')
  k.cyl(x - w * 0.376, sill + h * 0.51, -0.042, 0.043, 0.043, 0.14, 'metal:#bb9358', 7, Math.PI / 2)
}
