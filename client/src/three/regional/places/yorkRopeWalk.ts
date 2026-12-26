import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { yard } from './plans/yorkRopeWalk'

// Shrubs of the back gardens. The plan says where they were read.
export default {
  *paint(k) {
    yield* paintYard(k, yard)
  },
} satisfies Place
