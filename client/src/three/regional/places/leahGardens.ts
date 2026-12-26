import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { yard } from './plans/leahGardens'

// Slabs and sheds behind the homes of Leah Manning Close. The plan names what is an estimate.
export default {
  *paint(k) {
    yield* paintYard(k, yard)
  },
} satisfies Place
