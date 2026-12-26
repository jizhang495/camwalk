import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { yard } from './plans/cromwellBend'

// Hedges and boards at the south end of Cromwell Road. The plan names the sources.
export default {
  *paint(k) {
    yield* paintYard(k, yard)
  },
} satisfies Place
