import type { Vec2 } from '../../../geo'
import { mark, paintFittings } from '../graftonFittingsParts'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { fittings, yard } from './plans/graftonYard'

// Wellington Street and the yards beside it. The plan names the photographs.
export default {
  *paint(k) {
    yield* paintYard(k, yard)
    yield* paintFittings(k, fittings)
    // White lines of the parking bays
    const bays: [Vec2, Vec2][] = [-380.1, -382.7, -385.3, -387.9].map((z): [Vec2, Vec2] => [[1156, z], [1160.8, z - 0.5]]) // prettier-ignore
    for (const x of [-394.6, -397.4, -400.2, -403, -405.8])
      bays.push([
        [1176.6, x + 0.3],
        [1181.6, x - 0.2],
      ])
    for (const line of bays) mark(k, line, { wide: 0.09, y: -0.018 })
  },
} satisfies Place
