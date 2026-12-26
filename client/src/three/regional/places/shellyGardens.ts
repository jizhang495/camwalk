import type { Kit } from '../../kit'
import { backPavement } from '../pavementBacks'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { yard } from './plans/shellyGardens'

function* paint(k: Kit) {
  yield* paintYard(k, yard)
  // Pavement to the foot of the fence in Castle Row, which leaves the kerb by a little
  backPavement(k, 'w3994556', 0, -1, [-887, -902], [1.02, 0.28])
}
export default { paint } satisfies Place
