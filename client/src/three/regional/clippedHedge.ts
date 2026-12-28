import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foliage, leafCard } from '../plants'
import { hedge, type P3 } from './placeParts'

/** Fine-leaved topiary. The continuous face and the end cuts follow the
 * same mitres as an ordinary hedge. Only small tips emerge at the crown. */
export function clippedHedge(k: Kit, line: Vec2[], height: number, depth: number, tint: string, repeat = 1.7) {
  const rise = Math.min(0.28, (0.34 * depth) / height)
  const shoulder: P3[] = [
    [-0.45, 0, 0.57],
    [-0.5, 1 - rise, 0.96],
    [-0.465, 1 - 0.46 * rise, 1],
    [-0.38, 1 - 0.12 * rise, 1.04],
    [-0.23, 1, 1.08],
  ]
  const other = shoulder.map(([u, v, light]): P3 => [-u, v, light]).reverse()
  const { tints, light = 1 } = foliage(tint)
  const random = rng(Math.round(line[0][0] * 73 + line[0][1] * 41))
  hedge(k, line, height, depth, tint, {
    profile: [...shoulder, ...other],
    repeat,
    variation: 0.45,
    tips(a, b) {
      const dx = b[4][0] - a[4][0],
        dz = b[4][2] - a[4][2],
        span = Math.hypot(dx, dz)
      const count = Math.round(span * 8)
      for (let i = 0; i < count; i++) {
        const j = 3 + Math.floor(random(4))
        const t = (i + 0.25 + random(0.5)) / count
        const at = (axis: number) => a[j][axis] + (b[j][axis] - a[j][axis]) * t
        const along = random(0.068) - 0.034,
          out = (j < 5 ? -1 : 1) * random(0.025),
          up = 0.048 + random(0.027)
        leafCard(
          k,
          (u, v) => [
            at(0) + ((along * v + 0.016 * u) * dx - out * v * dz) / span,
            at(1) - 0.034 + up * v,
            at(2) + ((along * v + 0.016 * u) * dz + out * v * dx) / span,
          ],
          tints[i % tints.length],
          [0.81 * light, 1.14 * light]
        )
      }
    },
  })
}
