import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { soldiers, type Point } from '../regional/homeFinish'

// One course between two matching arcs from left to right. Depths are
// signed wall coordinates. A second course can start where this one ends.
export function radialStock(
  k: Kit,
  inner: Vec2[],
  outer: Vec2[],
  tint: string,
  { front, back, rim = front, gain = 1 }: { front: number; back: number; rim?: number; gain?: number }
) {
  const brick = { tint, gain, scale: 1 }
  const underside = { ...brick, gain: gain * 0.76 }
  const at = ([x, y]: Vec2, z: number): Point => [x, y, z]
  const length = (p: Vec2, q: Vec2) => Math.hypot(p[0] - q[0], p[1] - q[1])
  let run = 0
  for (let i = 1; i < inner.length; i++) {
    const [a, b, c, d] = [inner[i - 1], inner[i], outer[i], outer[i - 1]]
    // Gauge the bricks halfway across the ring. Read the same joints
    // backwards under the lip so they turn continuously round the edge.
    const end = run + (length(a, b) + length(c, d)) / 2
    soldiers(k, [at(a, front), at(b, front), at(c, front), at(d, front)], brick, length(a, d), run, end)
    if (back < front)
      soldiers(k, [at(b, front), at(a, front), at(a, back), at(b, back)], underside, front - back, end, run)
    if (rim < front)
      soldiers(k, [at(c, rim), at(d, rim), at(d, front), at(c, front)], brick, front - rim, end, run)
    run = end
  }
}
