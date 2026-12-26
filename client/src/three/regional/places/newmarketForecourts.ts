import type { Kit } from '../../kit'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { yard } from './plans/newmarketForecourts'

export default { paint: (k: Kit) => paintYard(k, yard) } satisfies Place
