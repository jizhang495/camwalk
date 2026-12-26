import type { Vec2 } from '../../geo'

/** The Champion of the Thames. Its door stands across the street corner, under the first floor. */
export const championId = 'w1037990956'
/** Length cut from both walls at the corner, on the ground floor only. */
export const championCut = 0.95
/** Mapped corner of King Street and Milton's Walk. */
export const championCorner: Vec2 = [479.3, -370.1]

/** Ends of the diagonal wall on the walls to the previous and the next corner. */
export function championDoor(before: Vec2, corner: Vec2, after: Vec2): [Vec2, Vec2] {
  const on = ([x, z]: Vec2): Vec2 => {
    const t = championCut / Math.hypot(x - corner[0], z - corner[1])
    return [corner[0] + t * (x - corner[0]), corner[1] + t * (z - corner[1])]
  }
  return [on(before), on(after)]
}
/** Outline of the ground floor for walkers. */
export function championRing(ring: Vec2[]): Vec2[] {
  const i = ring.findIndex(([x, z]) => Math.hypot(x - championCorner[0], z - championCorner[1]) < 0.3)
  if (i < 0) return ring
  const n = ring.length,
    door = championDoor(ring[(i + n - 1) % n], ring[i], ring[(i + 1) % n])
  return [...ring.slice(0, i), ...door, ...ring.slice(i + 1)]
}
