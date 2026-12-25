import type { Kit } from '../../kit'
import { along, pave } from '../placeParts'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { bed, court, mouth, side, yard } from './plans/trafalgarYards'

// Yards and gardens behind Trafalgar Road and Trafalgar Street. See the plan for
// what is measured. The big coloured bins behind the shops stand in
//   https://www.geograph.org.uk/photo/6285433 (2 October 2019)
// and the clipped side of Boathouse Court in
//   https://www.geograph.org.uk/photo/5106003 (8 April 2016)
// The blocks of the court are an estimate.

function* paint(k: Kit) {
  yield* paintYard(k, yard)
  pave(k, court, -0.02, 'herringbone:#d6c4b2')
  // Tarmac from Trafalgar Road to the first blocks, and beside the end house.
  pave(k, mouth, -0.012, 'asphalt:#c6c1b7')
  pave(k, side, -0.016, 'asphalt:#a7a49e')
  pave(k, bed, -0.03, 'grass:#7d8552')
  yield
  along(k, mouth.slice(2, 4), 0.6, (size) => k.box(0, -0.06, 0, size - 0.01, 0.12, 0.14, 'stone:#a39c90'))
  // Stone edge between the bed and the blocks.
  along(k, [bed[0], bed[7], bed[6], bed[5]], 0.9, (size) =>
    k.box(0, 0.02, 0, size - 0.01, 0.16, 0.12, 'stone:#b2ada3')
  )
}

export default { paint } satisfies Place
