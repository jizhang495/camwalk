import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sheet, type P3 } from './placeParts'

// Lead roofs under the drums. Take the ring after removing any open porch.
export function deck(k: Kit, ring: Vec2[], y: number) {
  const outline = ring.map(([x, z]) => new Vector2(x, z))
  const corners: P3[] = ring.map(([x, z]) => [x, y, z])
  for (const [a, b, c] of ShapeUtils.triangulateShape(outline, []))
    k.tri(corners[a], corners[c], corners[b], 'metal:#626465')
}

// Closed observing slit. Revolve the skin in slices parallel to the two
// shutter tracks, so both rails ride over the crown at constant separation.
export function dome(k: Kit, r: number, rise: number, metal: string, rim: string) {
  const arc = Math.PI / 16
  const point = (i: number, j: number): P3 => {
    const t = (i - 8) * arc,
      run = Math.cos(t)
    return [r * Math.sin(t), rise * run * Math.sin(j * arc), r * run * Math.cos(j * arc)]
  }
  for (let i = 0; i < 16; i++)
    for (let j = 0; j < 16; j++) {
      sheet(k, [point(i, j), point(i + 1, j), point(i + 1, j + 1), point(i, j + 1)], metal)
    }
  k.cyl(0, -0.08, 0, r + 0.06, r + 0.06, 0.16, rim, 32)
  k.cyl(0, -0.205, 0, r - 0.02, r - 0.02, 0.095, 'metal:#3d4240', 32)
  const offset = r * Math.sin(arc)
  for (let j = 0; j < 16; j++) {
    const angle = (j + 0.5) * arc
    const y = (rise + 0.048) * Math.sin(angle),
      z = (r + 0.048) * Math.cos(angle)
    const tilt = Math.atan2(rise * Math.cos(angle), r * Math.sin(angle))
    const length = 2 * Math.sin(arc / 2) * Math.hypot(rise * Math.cos(angle), r * Math.sin(angle))
    k.box(0, y, z, offset * 2, 0.118, length + 0.035, metal, tilt)
    for (const side of [-1, 1]) k.box(side * offset, y, z, 0.08, 0.19, length + 0.03, rim, tilt)
  }
}

export function doubleDoor(k: Kit, width: number, height: number, casing: string) {
  k.box(0, height / 2, 0.04, width, height, 0.11, '#412e2d')
  for (const side of [-1, 1]) {
    const x = (side * width) / 4
    k.box(x, height / 2, 0.106, width / 2 - 0.026, height - 0.02, 0.05, 'enamel:#933932')
    k.box(side * (width / 2 + 0.075), height / 2, 0.11, 0.15, height, 0.23, casing)
    for (const t of [0.21, 0.53, 0.825]) {
      k.box(x, t * height, 0.139, width / 2 - 0.19, 0.23 * height, 0.03, '#702c26')
      k.box(x, t * height, 0.157, width / 2 - 0.25, 0.23 * height - 0.067, 0.023, 'enamel:#a43e31')
    }
    k.box(side * 0.083, 1.1, 0.177, 0.035, 0.27, 0.095, 'metal:#c49852')
  }
  k.box(0, height + 0.11, 0.15, width + 0.54, 0.22, 0.31, casing)
}
