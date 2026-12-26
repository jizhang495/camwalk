import type { Kit } from '../../kit'
import { along } from '../placeParts'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { mesh, meshHigh, yard } from './plans/coldhamsBacks'

const paint = 'enamel:#2f4d3d'

/** Welded wire between posts, with the wires drawn wider apart than they are. */
function wireFence(k: Kit) {
  along(k, mesh, 2.5, (size) => {
    k.box(-size / 2, meshHigh / 2, 0, 0.06, meshHigh + 0.1, 0.06, paint)
    for (let y = 0.1; y < meshHigh; y += 0.21) k.box(0, y, 0, size, 0.012, 0.012, paint)
    const n = Math.round(size / 0.2)
    for (let i = 1; i < n; i++) k.box((i / n - 0.5) * size, meshHigh / 2, 0, 0.01, meshHigh - 0.06, 0.01, paint)
  })
}

// Grounds of St Philip's School, the parking court of Coldhams Place and the hedges between them.
export default {
  // One surface from the blocks to the fence, which paint() lays.
  ribbon() {},
  *paint(k) {
    yield* paintYard(k, yard)
    wireFence(k)
  },
} satisfies Place
