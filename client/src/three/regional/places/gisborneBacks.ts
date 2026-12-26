import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { yard } from './plans/gisborneBacks'

// Fences, hedges, sheds and paving behind Perne Avenue and Langham Road west. The plan
// names what is measured and what is an estimate.
export default {
  *paint(k) {
    yield* paintYard(k, yard)
  },
} satisfies Place
