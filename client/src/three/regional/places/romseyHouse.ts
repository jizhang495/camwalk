import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { yard } from './plans/romseyHouse'

// Hedges, boards, the gate and the drive of Romsey House. The plan says what is measured.
export default {
  *paint(k) {
    yield* paintYard(k, yard)
  },
} satisfies Place
