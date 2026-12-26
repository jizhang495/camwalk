import type { Vec2 } from '../../geo'

// Corner of 15 John Street below its first floor, for its model and for walkers.
export const johnCornerId = 'w171282497'
/** Metres along both fronts from the corner to the ends of the splay with the door. */
export const splay = 1.05
/** Underside of the first floor above the doorway. */
export const lintel = 2.74

/** The walls that people meet: the mapped outline with the corner to Adam and Eve Street cut off. */
export function johnCornerRing(p: Vec2[]): Vec2[] {
  if (p.length !== 10) return p
  const cut = (to: Vec2): Vec2 => {
    const t = splay / Math.hypot(to[0] - p[0][0], to[1] - p[0][1])
    return [p[0][0] + (to[0] - p[0][0]) * t, p[0][1] + (to[1] - p[0][1]) * t]
  }
  return [cut(p[1]), ...p.slice(1), cut(p[9])]
}

/** Two-storey bay on the John Street wall of No. 16, in metres along that wall and out of it. */
export const villaId = 'w171282503'
export const villaBay: Vec2[] = [
  [0.35, 0],
  [0.95, 0.85],
  [2.75, 0.85],
  [3.35, 0],
]
