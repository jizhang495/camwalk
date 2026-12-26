import type { Kit } from '../../kit'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { yard } from './plans/shellyGardens'

function* paint(k: Kit) {
  yield* paintYard(k, yard)
}
export default { paint } satisfies Place
