import { rigid, type Kit } from '../../kit'
import { paintStores } from '../cromwellStores'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { stores, yard } from './plans/cromwellEast'

/**
 * Round window in a ring of red bricks in the pale end wall of 64, as seen from the front of 62 in
 * https://www.rightmove.co.uk/properties/90063207 (November 2026). The house is in streets/w824240993.ts.
 */
function roundWindow(k: Kit) {
  const [x, z] = [2012.22, 151.03]
  rigid(k, k.ground(x, z), () =>
    k.at(x, 2.05, z, -0.0783, () => {
      const n = 18,
        r = 0.36
      k.cyl(0, 0, 0.01, r, r, 0.03, '#eceae3', 20, Math.PI / 2)
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 2 * Math.PI
        k.box(
          Math.sin(a) * r,
          Math.cos(a) * r,
          0.02,
          (2 * Math.PI * r) / n - 0.012,
          0.2,
          0.05,
          i % 3 ? 'brick:#a5523c' : 'brick:#93452f',
          0,
          0,
          -a
        )
      }
      k.cyl(0, 0, 0.03, 0.235, 0.235, 0.012, 'glass:#4a5865', 20, Math.PI / 2)
      k.box(0, 0, 0.04, 0.03, 0.47, 0.02, '#eceae3')
      k.box(0, 0, 0.04, 0.47, 0.03, 0.02, '#eceae3')
    })
  )
}

// Boards, garages and sheds behind 48 to 70 Cromwell Road. The plan names the sources.
export default {
  *paint(k) {
    yield* paintYard(k, yard)
    yield* paintStores(k, stores)
    roundWindow(k)
  },
} satisfies Place
