import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { yard } from './plans/philipsEast'

export default {
  *paint(k) {
    yield* paintYard(k, yard)
  },
} satisfies Place
