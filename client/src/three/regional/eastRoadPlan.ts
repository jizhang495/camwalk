import type { Vec2 } from '../../geo'

// Nothing in this file draws anything, so that navigation can read it.
export const flatsId = 'w1037950899'
/** How far the doorway of 44–45 Burleigh Street cuts the corner back along each street. */
export const splay = { burleigh: 1.2, adam: 1.5 }

const towards = ([x, z]: Vec2, [u, v]: Vec2, d: number): Vec2 => {
  const t = d / Math.hypot(u - x, v - z)
  return [x + (u - x) * t, z + (v - z) * t]
}
/** Ends of the splayed doorway, from Burleigh Street to Adam and Eve Street. */
export const splayEnds = (p: Vec2[]): [Vec2, Vec2] => [
  towards(p[4], p[3], splay.burleigh),
  towards(p[4], p[5], splay.adam),
]
export const flatsRing = (p: Vec2[]): Vec2[] => (p.length === 6 ? [...p.slice(0, 4), ...splayEnds(p), p[5]] : p)
