import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { yard } from './plans/yorkCourt'

// Gardens of Rosa Terrace, planting at the north end of York Street and the corner beside 118.
export default {
  *paint(k) {
    yield* paintYard(k, yard)
  },
} satisfies Place
