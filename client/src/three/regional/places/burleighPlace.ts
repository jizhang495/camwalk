import { mark, paintFittings } from '../graftonFittingsParts'
import type { Place } from '../placePainters'
import { paintYard, stripe } from '../yardParts'
import { fittings, joints, lane, lines, yard } from './plans/burleighPlace'

// Concrete lane south of the Grafton Centre. The plan names the photographs.
export default {
  // The concrete yard includes the full width of w147495402.
  // A second road surface would overlap the asphalt at the turn.
  *paint(k) {
    yield* paintYard(k, yard)
    for (const line of joints) mark(k, line, { wide: 0.05, finish: 'asphalt:#8f8472', y: -0.024 })
    yield
    // Two yellow lines on each side of the lane
    for (const [side, span] of lines.spans)
      for (const r of [lines.near, lines.near - 0.16])
        stripe(k, lane, span, side * r, { wide: 0.06, finish: 'marking:#cfb25a' })
    yield
    yield* paintFittings(k, fittings)
  },
} satisfies Place
