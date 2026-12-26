import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { yard } from './plans/grevilleGardens'

// Fences, sheds, terraces and beds behind the houses of Greville Road. See the plan
// for what is measured.
export default {
  *paint(k) {
    yield* paintYard(k, yard)
  },
} satisfies Place
