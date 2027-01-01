import { terrain } from '../../kit'
import { signal } from '../coleridgeRoadParts'
import { roundel } from '../madingleyFurniture'
import type { Place } from '../placePainters'
import { lampColumn, shrub } from '../placeParts'
import { paintYard, stripe } from '../yardParts'
import { at, heads, lamp, limit, verge } from './plans/darwinCorner'

// https://www.darwin.cam.ac.uk/study/accommodation/flats/ – 1 King's Road.
// The light faces in both directions on Barton Road. A separate sign
// at the entrance to King's Road shows the lower residential limit.
export default {
  *paint(k) {
    yield* paintYard(k, verge)
    for (const [x, z, r] of [
      [-877.49, 804.17, 0.91],
      [-876.39, 803.62, 0.72],
      [-868.35, 804.42, 0.81],
    ])
      shrub(k, x, z, r)
    const angle = Math.atan2(-5.7, 53.7)
    for (const p of heads) signal(k, p, [angle + Math.PI / 2, angle - Math.PI / 2], true)
    lampColumn(k, ...lamp, Math.PI + angle, 8.16, 'metal:#747477')
    terrain(k, () => roundel(k, ...limit, Math.PI - 0.06, 20, 30))
    yield
    for (const side of [-1, 1]) {
      const s = side * 1.47,
        stop = side === 1 ? 3.1 : -7.8
      stripe(k, [at(s, -3.93), at(s, 3.93)], [0, 7.86], 0, { dash: 0.11, gap: 0.44 })
      stripe(k, [at(stop, 0.08 * side), at(stop, 3.92 * side)], [0, 3.84], 0, { wide: 0.2 })
    }
  },
} satisfies Place
