import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { along } from './wallFrame'

// Jim Barton, 21 Feb 2019, https://www.geograph.org.uk/photo/6069452.
// The pointed end of the office roof covers a pool beside W048-A.
// The estimated office wall crosses edges 32 and 0 behind w161871537.
export const poolLeft: Vec2 = [-1675.219, -708.184]
export const poolRight: Vec2 = [-1677.938, -697.168]
const rim = 'castConcrete:#aaa797'
const silver = 'metal:#c7cbcc'

export function capePool(k: Kit, points: Vec2[], h: number) {
  const outline = [poolLeft, points[33], points[0], poolRight]
  // Keep the raised pool surround against the entire solid boundary.
  // Only the smaller triangular water surface follows the mapped pond.
  const at = ([x, z]: Vec2, y: number): [number, number, number] => [x, y, z]
  const [l, tip, bend, r] = outline.map((p) => at(p, 0.37))
  k.tri(l, tip, bend, rim)
  k.tri(l, bend, r, rim)
  k.tri([-1680.8, 0.393, -701.8], [-1676.3, 0.393, -706.3], [-1688, 0.393, -709.5], 'glass:#619293')
  for (let i = 0; i < 3; i++) {
    along(k, outline[i], outline[i + 1], (w) => {
      k.box(w / 2, 0, -0.1, w + 0.06, 0.82, 0.24, rim)
      k.box(w / 2, 0.435, -0.1, w + 0.1, 0.09, 0.31, 'stone:#d7cfba')
      k.box(w / 2, h - 0.11, 0, w + 0.05, 0.24, 0.16, silver)
    })
  }

  // A tapered mast passes through a round opening in the thin soffit.
  const x = -1682.42
  const z = -706.45
  const hole = Array.from({ length: 16 }, (_, i): Vec2 => {
    const a = (i * Math.PI) / 8
    return [x + 0.94 * Math.cos(a), z + 0.94 * Math.sin(a)]
  })
  const corners = outline.concat(hole)
  const loop = (p: Vec2[]) => p.map((v) => new Vector2(...v))
  for (const [a, b, c] of ShapeUtils.triangulateShape(loop(outline), [loop(hole)])) {
    k.tri(at(corners[a], h), at(corners[c], h), at(corners[b], h), silver)
    k.tri(at(corners[a], h - 0.2), at(corners[b], h - 0.2), at(corners[c], h - 0.2), 'metal:#656866')
  }
  for (const [i, p] of hole.entries()) {
    const q = hole[(i + 1) % hole.length]
    k.tri(at(p, h), at(p, h - 0.2), at(q, h), silver)
    k.tri(at(q, h), at(p, h - 0.2), at(q, h - 0.2), silver)
  }
  k.cyl(x, 7.65, z, 0.049, 0.159, 14.8, silver)
  for (const [a, b] of [points[33], points[0], poolLeft]) k.rod(x, 12.1, z, a, h, b, 0.019, silver)
  for (const [a, b] of [
    [-1679.5, -704.1],
    [-1678.8, -705.3],
  ])
    k.ball(a, 0.38, b, 0.53, 0.31, 0.53, silver)
}
