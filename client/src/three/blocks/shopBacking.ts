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
  openings: ShopOpening[],
  a: Vec2,
  b: Vec2,
  base: number,
  top: number,
  wall: string
) {
  const cuts = openings.filter(
    ({ from, to, districtOnly }) =>
      (!districtOnly || k.scope === 'district') &&
      a[0] === from[0] &&
      a[1] === from[1] &&
      b[0] === to[0] &&
      b[1] === to[1]
  )
  if (!cuts.length) return false
  // Two tenants can share a long wall but have different ceiling heights.
  // Preserve the pier between them and a single unbroken upper storey.
  cuts.sort((l, r) => (l.span?.[0] ?? 0) - (r.span?.[0] ?? 0))
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const high = Math.min(top, Math.max(...cuts.map((c) => c.head)))
  if (top > high) k.box(0, (top + high) / 2, -0.105, w + 0.035, top - high, 0.21, wall)
  const fill = (left: number, right: number, bottom: number) => {
    if (right > left && high > bottom)
      k.box(
        ((left + right - 1) * w) / 2,
        (bottom + high) / 2,
        -0.105,
        (right - left) * w,
        high - bottom,
        0.21,
        wall
      )
  }
  let edge = 0
  for (const { span = [0, 1], head } of cuts) {
    fill(edge, span[0], base)
    fill(span[0], span[1], head)
    edge = span[1]
  }
  fill(edge, 1, base)
  return true
}
