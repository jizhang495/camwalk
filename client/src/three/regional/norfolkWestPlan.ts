import type { Vec2 } from '../../geo'

/** 15-17 Norfolk Street. The outline of the map runs straight across its lobby. */
export const cornerId = 'w134383285'
/** Metres from the left end of the front to both sides of the lobby, then its depth. */
export const lobby15 = { left: 2.52, right: 4.6, deep: 1.05 }

/** The outline with the lobby left open to people. The front runs from the second point to the third. */
export function cornerRing(p: Vec2[]): Vec2[] {
  if (p.length !== 4) return p
  const [a, b] = [p[1], p[2]],
    d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [x, z] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
  const at = (along: number, inward: number): Vec2 => [a[0] + x * along + z * inward, a[1] + z * along - x * inward]
  const { left, right, deep } = lobby15
  return [a, at(left, 0), at(left, deep), at(right, deep), at(right, 0), b, p[3], p[0]]
}
