import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sheet, type P3 } from './placeParts'

export function mix(a: Vec2, b: Vec2, r = 0.5): Vec2 {
  return [a[0] * (1 - r) + b[0] * r, a[1] * (1 - r) + b[1] * r]
}
export function at([x, z]: Vec2, h: number): P3 {
  return [x, h, z]
}

// Share the centre ridge between both runs at the bend. The edges come
// from the actual footprint, including the narrow back of no. 12.
export function bentRoof(
  k: Kit,
  [a, b, c, d]: Vec2[],
  h: number,
  H: number,
  wall: string,
  tile: string,
  gables?: 'left' | 'right' | 'both'
) {
  const left = at(mix(a, d), H),
    right = at(mix(b, c), H)
  sheet(k, [at(a, h), at(b, h), right, left], tile)
  sheet(k, [at(c, h), at(d, h), left, right], tile)
  if (gables === 'left' || gables === 'both') sheet(k, [at(d, h), at(a, h), left], wall)
  if (gables === 'right' || gables === 'both') sheet(k, [at(b, h), at(c, h), right], wall)
  k.rod(...left, ...right, 0.079, tile, 6)
  k.rod(...at(a, h), ...at(b, h), 0.091, '#d4c9b4', 6)
  k.rod(...at(d, h), ...at(c, h), 0.074, '#b5ae9a', 6)
}
