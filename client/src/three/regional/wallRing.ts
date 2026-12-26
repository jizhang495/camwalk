import type { Vec2 } from '../../geo'

/** Two points on the face of a drawn wall, and how far its plinth, seat or steps stand before it. */
export type Wall = [from: Vec2, to: Vec2, foot?: number]

/**
 * Outline for walkers round drawn walls, along the front of their feet. Outdoors lies on the
 * right of whoever walks from the first point of a wall to the second. Each wall runs on to
 * the crossing with the next one. Two that run the same way, one behind the other, get a step
 * between them.
 */
export function wallRing(walls: Wall[]): Vec2[] {
  const lines = walls.map(([[x, z], [p, q], foot = 0]) => {
    const d = Math.hypot(p - x, q - z),
      [u, v] = [(p - x) / d, (q - z) / d]
    return { u, v, a: [x - v * foot, z + u * foot] as Vec2, b: [p - v * foot, q + u * foot] as Vec2 }
  })
  const ring = lines.flatMap((next, i) => {
    const last = lines[(i || lines.length) - 1],
      cross = last.u * next.v - last.v * next.u
    if (Math.abs(cross) < 0.2) return [last.b, next.a]
    const t = ((next.a[0] - last.a[0]) * next.v - (next.a[1] - last.a[1]) * next.u) / cross
    return [[last.a[0] + last.u * t, last.a[1] + last.v * t] as Vec2]
  })
  return ring.filter(([x, z], i) => {
    const [p, q] = ring[(i || ring.length) - 1]
    return Math.hypot(x - p, z - q) > 1e-3
  })
}

/** The walls between the corners of an outline, all on one kind of foot. */
export const wallsOf = (ring: Vec2[], foot = 0): Wall[] =>
  ring.map((p, i) => [p, ring[(i + 1) % ring.length], foot])
