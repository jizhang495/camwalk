import type { Vec2 } from '../../geo'

/** Plan of 66 Perne Avenue in metres: u eastwards along the front, v northwards into the plot. */
export const perneCorner = {
  wide: 6.58,
  deep: 7,
  /** The addition of two storeys behind the west part: width, end and top. It ends beyond the outline of the map. */
  add: { u: 4, v: 9.75, top: 5.3 },
  /** Low part beside it. The corner behind that is open. */
  low: { u: 6.35, v: 8.5, top: 2.55 },
}

const { wide, deep, add, low } = perneCorner
/** Walls at ground level. */
const walls: Vec2[] = [
  [0, 0],
  [wide, 0],
  [wide, deep],
  [low.u, deep],
  [low.u, low.v],
  [add.u, low.v],
  [add.u, add.v],
  [0, add.v],
]
/** The same line on the map, from the left and the right end of the front. */
export function perneCornerRing([x, z]: Vec2, [p, q]: Vec2): Vec2[] {
  const d = Math.hypot(p - x, q - z),
    [s, t] = [(p - x) / d, (q - z) / d]
  return walls.map(([u, v]) => [x + u * s + v * t, z + u * t - v * s])
}
