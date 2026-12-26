import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { yard } from './plans/cavendishSheds'

// Gravel of the railway yard behind Cavendish Road.
export default {
  *paint(k) {
    yield* paintYard(k, yard)
  },
} satisfies Place
