import { laid, mark, paintFittings } from '../graftonFittingsParts'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { fittings, kerbs, yard } from './plans/graftonAlley'

// Red block paving, walls and bollards round the head of Napier Street. The plan names the photographs.
const lane = laid('herringbone:#e8c4ae', -0.014),
  court = laid('asphalt:#b9b1a4', -0.014)
export default {
  ribbon: (k, f, index, section) => (f.id === 'w900652756' ? court : lane)?.(k, f, index, section),
  *paint(k) {
    yield* paintYard(k, yard)
    for (const line of Object.values(kerbs)) mark(k, line, { wide: 0.13, finish: 'stone:#a7a196', y: -0.008 })
    yield* paintFittings(k, fittings)
  },
} satisfies Place
