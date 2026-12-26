import { paintFittings } from '../graftonFittingsParts'
import type { Place } from '../placePainters'
import { along, pave } from '../placeParts'
import { paintYard } from '../yardParts'
import { bed, fittings, yard } from './plans/aucklandGardens'

// Gardens between Auckland Road and Evening Court. The plan states what was measured.
export default {
  *paint(k) {
    yield* paintYard(k, yard)
    yield* paintFittings(k, fittings)
    pave(k, bed, 0.03, 'soil:#5f4f40')
    along(k, [...bed, bed[0]], 2, (size) => k.box(0, 0, 0, size + 0.1, 0.16, 0.1, 'stone:#a9a49a'))
  },
} satisfies Place
