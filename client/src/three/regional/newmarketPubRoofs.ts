import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sheet, type P3 } from './placeParts'

// Both Newmarket Road pubs have a small skew between front and yard. Join
// the middles of the actual gables, so the verges close against both walls.
export function pubRoof(k: Kit, site: Feature, eaves: number, ridge: number, cover: string, finish: string) {
  const [a, b, c, d] = site.points
  const foot = ([x, z]: Vec2): P3 => [x, eaves, z]
  const crown = ([x, z]: Vec2, [u, v]: Vec2): P3 => [(x + u) / 2, ridge, (z + v) / 2]
  const l = crown(a, d),
    r = crown(b, c)
  sheet(k, [foot(a), foot(b), r, l], cover)
  sheet(k, [foot(c), foot(d), l, r], cover)
  sheet(k, [foot(b), foot(c), r], finish)
  sheet(k, [foot(d), foot(a), l], finish)
  k.rod(l[0], ridge, l[2], r[0], ridge, r[2], 0.076, 'matte:#665a50', 6)
}
