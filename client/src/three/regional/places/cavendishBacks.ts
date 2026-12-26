import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { yard } from './plans/cavendishBacks'

// Fences, sheds, beds and paving around the houses of Cavendish Road and Wetenhall Road.
// The plan names what is measured and what is an estimate.
export default {
  *paint(k) {
    yield* paintYard(k, yard)
  },
} satisfies Place
