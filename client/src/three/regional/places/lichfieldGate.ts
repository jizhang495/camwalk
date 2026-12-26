import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { yard } from './plans/lichfieldGate'

// Paths and hedges before 117 to 121 Lichfield Road. The sources are in the plan.
export default { paint: (k) => paintYard(k, yard) } satisfies Place
