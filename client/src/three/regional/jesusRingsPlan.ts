import type { Vec2 } from '../../geo'
import { frameAt } from './solidSpans'

// Places at Jesus College where the drawn wall stands behind the mapped
// outline at ground level. The painters and the walking outline share these
// figures. Nothing here draws.

/** A part of one wall that stands back: two distances from its left end, seen from outdoors, and how far. */
export type Recess = [from: number, to: number, deep: number]
/** An outline with recesses in the side that begins at this corner. */
export function recessed(ring: Vec2[], side: number, recesses: Recess[]): Vec2[] {
  const a = ring[side],
    b = ring[(side + 1) % ring.length]
  if (!a || !b) return ring
  const at = frameAt(a, Math.atan2(a[1] - b[1], b[0] - a[0]))
  return [
    ...ring.slice(0, side + 1),
    ...recesses.flatMap(([l, r, deep]) => [at(l, 0), at(l, -deep), at(r, -deep), at(r, 0)]),
    ...ring.slice(side + 1),
  ]
}

/** Master’s Lodge: the path to the garden door through the border, by map X, and the depth of the border there. */
export const lodgePath: Recess = [426.6, 428, 1.8]
/** Second Court Offices: middle of the carriage arch in the yard side, half its width and the depth of the way. */
export const carriage = { x: 2.3, half: 1.3, deep: 3.4 }
/** Library Court: middles of the notches in the north side, their width and the depth of the stair doors. */
export const notches = [8.3, 18.2, 28, 37.7]
export const notch = { w: 2, deep: 0.9 }
/** Quincentenary Library: the porch in the court front and the depth of its glazed screen. */
export const libraryPorch = { x: 15.45, w: 4.35, deep: 1.2 }
/** Iron gate at the court end of the way beside the library: each leaf stands open,
 * hinged this far from the wall and behind the front, a little out of square. */
export const libraryGate = { from: 0.05, in: 0.4, lean: 0.06 }
/** Porch of the lodge beside the gate tower: its door stands on a cut corner. */
export const porchCorner = { at: 9, left: 0.68, cut: 1.55 }

export function lodgeRing(ring: Vec2[]): Vec2[] {
  const [l, r, deep] = lodgePath,
    west = ring[1]?.[0] ?? 0
  return recessed(ring, 1, [[l - west, r - west, deep]])
}
export const officeRing = (ring: Vec2[]) =>
  recessed(ring, 5, [[carriage.x - carriage.half, carriage.x + carriage.half, carriage.deep]])
export const courtRing = (ring: Vec2[]) =>
  recessed(
    ring,
    3,
    notches.map((x) => [x - notch.w / 2, x + notch.w / 2, notch.deep])
  )
