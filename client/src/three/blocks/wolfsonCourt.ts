import type { Feature } from '../../geo'
import { buildingLevel, foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../roadPlan'
import { panel } from '../wallPanel'

// Wolfson's concrete ribbons continue behind the smaller mapped overlays.
// Heights are relative to the principal footprint throughout.
export const brick = 'stock:#cab394'
export const concrete = 'portland:#cfcbbf'
export const steel = 'metal:#343536'
export const shadow = '#202022'
export const floor = 1.747
export const storey = 3.148
export const band = 0.507
export const wall = storey - band
export const inset = 0.876

export function slit(k: Kit, x: number, y: number, width = 0.43, z = 0.033) {
  k.box(x, y, z, width, wall - 0.005, 0.105, shadow)
  panel(k, x, y, z + 0.059, width - 0.092, wall - 0.128, 'glass:#38465a')
  panel(k, x - width / 2 + 0.062, y, z + 0.069, 0.037, wall - 0.154, steel)
}

export function vents(k: Kit, x: number, y: number) {
  for (const s of [-1, 1]) {
    const u = x + s * 0.431
    panel(k, u, y, 0.034, 0.647, 0.494, shadow)
    for (let i = -1; i <= 1; i++) panel(k, u, y + 0.109 * i, 0.042, 0.63, 0.031, '#57493b')
  }
}

// These features occupy part of Wolfson's own plan. Work on the outside
// edge only, sharing the main building's datum across the dip in the DTM.
export function wolfsonEdge(k: Kit, site: Feature, i: number, j: number, paint: (w: number) => void) {
  const a = site.points[i],
    b = site.points[j]
  const y = k.scope === 'building' ? 0 : buildingLevel('w135558509') - foundationLevel(site)
  k.at((a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2, yawOf(a, b), () => paint(length(a, b)))
}

// The narrow brick piers visible beside the hanging rooms retreat with
// each floor. Their slits follow the outside corner, not a vertical grid.
export function westPier(k: Kit, w: number, side: number, levels: number) {
  for (let i = 0; i < levels; i++) {
    const width = w - inset * i - 0.092
    const x = (-side * inset * i) / 2
    const y = floor + storey * i
    k.box(x, y + wall / 2, 0.044, width, wall, 0.086, brick)
    k.box(x, y + wall + band / 2, 0.061, width + 0.064, band - 0.012, 0.141, concrete)
    if (i > 0) slit(k, x + side * (width / 2 - 1.108), y + wall / 2, 0.442, 0.105)
  }
}
