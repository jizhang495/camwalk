import { pickets } from '../bramptonGarden'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { pales, yard } from './plans/kendalWay'

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    yield* pickets(k, pales)
  },
} satisfies Place
