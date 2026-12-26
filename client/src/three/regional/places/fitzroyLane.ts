import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { yard } from './plans/fitzroyLane'

// Court, lane and yards round the Grafton West car park. The sources are in plans/fitzroyLane.ts.
export default {
  ribbon() {},
  *paint(k) {
    yield* paintYard(k, yard)
  },
} satisfies Place
