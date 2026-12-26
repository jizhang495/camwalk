import type { Vec2 } from '../../geo'

// Pavement round a street corner, between the ribbons of two ways. A ribbon follows its own
// line alone, so at a junction the kerbs of both stop short of each other or cross.
export type Corner = {
  /** The kerb from one street to the other. */
  kerb: Vec2[]
  /** The back of the pavement on the way back. */
  back: Vec2[]
  finish: string
  /** Direction of the slabs. */
  yaw?: number
}

/** A curve from one point to another that leaves and arrives in line with the point between them. */
export const bend = (p: Vec2, c: Vec2, q: Vec2, n = 8): Vec2[] =>
  Array.from({ length: n + 1 }, (_, i): Vec2 => {
    const t = i / n,
      at = (j: 0 | 1) => (1 - t) ** 2 * p[j] + 2 * t * (1 - t) * c[j] + t * t * q[j]
    return [at(0), at(1)]
  })
