import type { Place } from '../placePainters'
import { layYards } from '../terraceYardParts'
import { yards } from './plans/johnGardens'

// Walls, paving and shrubs between the terraces of John Street and Grafton Street.
export default {
  *paint(k) {
    yield* layYards(k, yards)
  },
} satisfies Place
