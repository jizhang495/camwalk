import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { yards } from './plans/meadowMargin'

export default {
  *paint(k) {
    yield* paintYard(k, yards)
  },
} satisfies Place
