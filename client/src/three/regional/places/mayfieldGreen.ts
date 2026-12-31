import { terrain } from '../../kit'
import type { Place } from '../placePainters'
import plan from './plans/mayfieldGreen'

// A small bare patch around each trunk in the mown verge. Radius estimated.
export default {
  *paint(k) {
    for (const [x, z, , crown] of plan.trees) {
      const radius = 0.24 + 0.036 * crown
      terrain(k, () => k.cyl(x, -0.064, z, radius, radius + 0.07, 0.072, 'gravel:#746044', 12))
      yield
    }
  },
} satisfies Place
