import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { rose, yard } from './plans/philipsEast'

/** Loose rose bush, 2.2 m high, in flower. */
function roseBush(k: Kit) {
  const [x, z] = rose
  rigid(k, k.ground(x, z), () => {
    k.cyl(x, 0.35, z, 0.03, 0.04, 0.9, 'matte:#5a4a38', 6)
    leafyShrub(k, [x, 0.25, z], 1, 1.95, foliage('#56753f'), { seed: 3 })
    for (let i = 0; i < 24; i++) {
      const turn = i * 2.4,
        y = 0.75 + ((i * 7) % 24) * 0.058,
        r = 0.5 - Math.abs(y - 1.3) * 0.2
      k.ball(x + Math.cos(turn) * r, y, z + Math.sin(turn) * r, 0.05, 0.045, 0.05, i % 4 ? 'matte:#b3202f' : 'matte:#c84450')
    }
  })
}

export default {
  *paint(k) {
    roseBush(k)
    yield* paintYard(k, yard)
  },
} satisfies Place
