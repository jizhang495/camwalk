import type { Vec2 } from '../../geo'

// Keep the collision footprint and the visible span on one axis. The
// boundary must be available to a walker before the district is drawn.
export function boundarySpan(a: Vec2, b: Vec2, depth: number | 'square') {
  const dx = b[0] - a[0],
    dz = b[1] - a[1]
  const width = Math.hypot(dx, dz)
  const half = (depth === 'square' ? width : depth) / 2
  const back = -half
  const centre: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  return {
    width,
    centre,
    yaw: Math.atan2(-dz, dx),
    points: [
      [a[0] - (dz * half) / width, a[1] + (dx * half) / width],
      [a[0] - (dz * back) / width, a[1] + (dx * back) / width],
      [b[0] - (dz * back) / width, b[1] + (dx * back) / width],
      [b[0] - (dz * half) / width, b[1] + (dx * half) / width],
    ] as Vec2[],
    tags: {},
  }
}
