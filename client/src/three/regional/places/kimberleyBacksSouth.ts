import type { Kit } from '../../kit'
import { frontGardens, homesOf } from '../frontPlanting'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { yard } from './plans/kimberleyBacksSouth'

function* paint(k: Kit) {
  yield* paintYard(k, yard)
  // Front gardens of 4 to 26 Aylestone Road.
  yield* frontGardens(
    k,
    homesOf('w3994643').filter((p) => p.options.road !== 'w3994644' && p.frame.x < 850)
  )
}
export default { paint } satisfies Place
