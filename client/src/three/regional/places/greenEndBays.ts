import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { gardens } from './plans/greenEndBays'

export default {
  *paint(k) {
    yield* paintYard(k, gardens)
  },
} satisfies Place
