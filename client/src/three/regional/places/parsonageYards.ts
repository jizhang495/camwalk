import { rigid } from '../../kit'
import { laid, paintFittings } from '../graftonFittingsParts'
import { pairHouse } from '../midsummerPlace'
import { sited } from '../napierParts'
import { long } from '../parsonagePlan'
import type { Place } from '../placePainters'
import { masonry, paintYard } from '../yardParts'
import { fittings, pair, yard } from './plans/parsonageYards'

// Gardens round Parsonage Street and the court of Midsummer Place. The plan states what was measured.
export default {
  ribbon: laid(masonry('brick:#a8927a'), -0.014),
  *paint(k) {
    yield* paintYard(k, yard)
    for (const [i, site] of pair.entries()) {
      rigid(k, k.ground(...pair[0].right) + 0.12, () => sited(k, site, () => pairHouse(k, long(site), i === 1)))
      yield
    }
    yield* paintFittings(k, fittings)
  },
} satisfies Place
