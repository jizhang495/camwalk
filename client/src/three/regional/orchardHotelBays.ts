import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { stripe } from './madingleyRoad'

const yellow = 'marking:#e3bf58'
type Point = (x: number, z: number) => Vec2

function symbol(k: Kit, point: Point, x: number) {
  const p = (u: number, v: number) => point(x + u, v + 3.623)
  const arc = Array.from({ length: 14 }, (_, i) => {
    const a = 3.981 - i * 0.336
    return p(-0.076 + 0.348 * Math.cos(a), 0.154 + 0.348 * Math.sin(a))
  })
  stripe(k, arc, 0, 0.077, yellow)
  stripe(
    k,
    [p(-0.092, -0.372), p(-0.023, 0.027), p(0.294, 0.027), p(0.453, 0.347), p(0.56, 0.291)],
    0,
    0.083,
    yellow
  )
  stripe(k, [p(-0.061, -0.201), p(0.247, -0.201)], 0, 0.081, yellow)
  const [u, v] = p(-0.117, -0.508)
  k.cyl(u, 0.001, v, 0.105, 0.105, 0.008, yellow, 10)
}

// Two bays share one hatched transfer aisle. Follow the line of the
// hotel wall or the splay of the apron, keeping the road edge clear.
export function accessiblePairs(k: Kit, n: number, pitch: number, point: Point) {
  terrain(k, () => {
    for (let i = 0; i < n; i++) {
      const x = pitch * i,
        bay = (pitch - 1.176) / 2
      if (!i) stripe(k, [point(x, 0), point(x, 4.884)], 0, 0.072, yellow)
      for (const a of [bay, pitch - bay, pitch])
        stripe(k, [point(x + a, 0), point(x + a, 4.884)], 0, 0.072, yellow)
      for (const t of [0, 4.884]) stripe(k, [point(x, t), point(x + pitch, t)], 0, 0.081, yellow)
      for (let j = 0; j < 5; j++) {
        const y = 0.914 * j
        stripe(
          k,
          [point(x + bay + 0.009, y + 0.979), point(x + pitch - bay - 0.023, y + 0.146)],
          0,
          0.087,
          yellow
        )
      }
      for (const a of [bay / 2, pitch - bay / 2]) symbol(k, point, x + a)
    }
  })
}
