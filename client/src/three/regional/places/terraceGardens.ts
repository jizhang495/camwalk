import type { Kit } from '../../kit'
import { backPavement } from '../pavementBacks'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { yard } from './plans/terraceGardens'

function* paint(k: Kit) {
  yield* paintYard(k, yard)
  // Pavement from the kerb to the front walls of Haymarket Road
  backPavement(k, 'w3994562', 0, -1, [-396.5, -384.6], [0.72, 0.64])
  backPavement(k, 'w3994562', 0, -1, [-384.6, -364], 0.59)
}
export default { paint } satisfies Place
