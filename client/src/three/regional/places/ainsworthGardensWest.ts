import type { Place } from '../placePainters'
import { surveyShrubs } from '../surveyShrubs'
import { shrubs } from './plans/ainsworthGardensWest'

// Shrubs of the back gardens. The plan says where they were read.
export default {
  *paint(k) {
    yield* surveyShrubs(k, shrubs)
  },
} satisfies Place
