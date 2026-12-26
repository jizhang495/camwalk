import type { Vec2 } from '../../geo'

// 46–47 Burleigh Street has its door in a cut corner below a balcony. The map
// draws the balcony. This plan holds no drawing code, because the route planner
// loads it first. The painter uses the same two lengths.
export const cornerShop = 'w1037936462'
/** Metres from the corner along Adam and Eve Street and along Burleigh Street. */
export const cornerCut: Vec2 = [1.7, 2.6]

const toward = (a: Vec2, b: Vec2, d: number): Vec2 => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [a[0] + ((b[0] - a[0]) * d) / l, a[1] + ((b[1] - a[1]) * d) / l]
}
/** The lower walls of the shop: its outline without the corner. */
export function burleighRings(points: (id: string) => Vec2[]): [string, Vec2[]][] {
  const p = points(cornerShop)
  if (p.length !== 4) return []
  return [[cornerShop, [p[0], toward(p[1], p[0], cornerCut[0]), toward(p[1], p[2], cornerCut[1]), p[2], p[3]]]]
}
