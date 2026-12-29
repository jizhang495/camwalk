import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'

// The shop model supplies the glazing, sill and frame. Remove just the
// strip of masonry behind them. The map and collision still own a closed
// building, even where several shops share a single surveyed elevation.
export type ShopOpening = {
  from: Vec2
  to: Vec2
  head: number
  /** Left and right as fractions of the wall, facing it from the street. */
  span?: [number, number]
  /** The shop belongs to a neighbour which is absent in a standalone export. */
  districtOnly?: boolean
}

export function shopBacking(
  k: Kit,
  opening: ShopOpening,
  a: Vec2,
  b: Vec2,
  base: number,
  top: number,
  wall: string
) {
  if (opening.districtOnly && k.scope === 'building') return false
  const { from, to, head, span } = opening
  if (a[0] !== from[0] || a[1] !== from[1] || b[0] !== to[0] || b[1] !== to[1]) return false
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (top > head) k.box(0, (top + head) / 2, -0.105, w + 0.035, top - head, 0.21, wall)
  if (span) {
    const y = (base + head) / 2
    if (span[0] > 0) k.box(((span[0] - 1) * w) / 2, y, -0.105, span[0] * w, head - base, 0.21, wall)
    if (span[1] < 1) k.box((span[1] * w) / 2, y, -0.105, (1 - span[1]) * w, head - base, 0.21, wall)
  }
  return true
}
