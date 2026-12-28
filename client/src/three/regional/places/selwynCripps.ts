import type { Place } from '../placePainters'
import { gardenWall } from '../placeParts'
import plan from './plans/selwynCripps'

// About five courses of red brick under a pale coping in HelenK's
// Cranmer Road view. The bollard in the entrance is omitted.
export default {
  *paint(k) {
    for (const [, line, depth, height] of plan.walls) {
      gardenWall(k, line, height - 0.06, 'brick:#fff7ec:#c6b8a2:0.8', 'stone:#d8d4c9', depth)
      yield
    }
  },
} satisfies Place
