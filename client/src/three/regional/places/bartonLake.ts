import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { courts } from './plans/bartonLake'

export default { paint: (k) => paintYard(k, courts) } satisfies Place
