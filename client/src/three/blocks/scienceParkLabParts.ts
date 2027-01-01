import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { beam, slope } from '../regional/conduitShell'
import type { P3 } from '../regional/placeParts'
import { panel } from '../wallPanel'
import { glazing } from './trinityCentreParts'

export const ochre = 'stock:#dfb47f',
  iron = 'metal:#36393c',
  sky = 'glass:#42515c',
  clear = 'plateGlass:#889fa7',
  soffit = 'metal:#908f87',
  roof = 'ribbedMetal:#73787a'

export function frame(
  k: Kit,
  l: number,
  r: number,
  low: number,
  high: number,
  bays: number,
  bars: number[],
  finish = sky
) {
  const x = (l + r) / 2,
    w = r - l
  k.at(l, low, 0, 0, () => glazing(k, w, high - low, bays, finish, iron))
  for (const h of bars) k.box(x, h, 0.019, w, 0.065, 0.088, iron)
}

export function base(k: Kit, l: number, r: number, sill: number, brick = ochre) {
  const x = (l + r) / 2
  panel(k, x, (sill - 0.84) / 2, -0.029, r - l, sill + 0.84, brick)
  k.box(x, sill - 0.041, 0, r - l, 0.081, 0.208, 'castConcrete:#c1b9a5')
}

// The gable sections join on the line from a to d at the bend in
// 183. Use the same fraction for both slopes to keep this valley closed.
export function wing(k: Kit, [a, b, c, d]: Vec2[], eaves: number, ridge: number, part = 0.5) {
  const high = ([x, z]: Vec2, [u, v]: Vec2): P3 => [x + (u - x) * part, ridge, z + (v - z) * part]
  const low = ([x, z]: Vec2): P3 => [x, eaves, z]
  const l = high(a, d),
    r = high(b, c)
  slope(k, [low(a), low(b), r, l], roof, soffit)
  slope(k, [low(c), low(d), l, r], roof, soffit)
  for (const [p, q] of [
    [a, b],
    [c, d],
  ])
    beam(k, [p[0], eaves - 0.085, p[1]], [q[0], eaves - 0.085, q[1]], 0.227, 0.179, soffit)
  beam(k, l, r, 0.119, 0.158, soffit)
}

export function verge(k: Kit, w: number, eaves: number, ridge: number, middle = w / 2) {
  for (const x of [0, w])
    beam(k, [x, eaves - 0.066, 0.048], [middle, ridge - 0.066, 0.048], 0.25, 0.207, soffit)
}
