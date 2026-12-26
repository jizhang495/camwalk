import { rigid, type Kit } from '../../kit'
import { clump } from '../../plants'
import { frontGardens, homesOf } from '../frontPlanting'
import { pave } from '../placeParts'
import type { Place } from '../placePainters'
import { noWaiting, paintYard } from '../yardParts'
import { offset } from '../yardPlan'
import { axis, earth, kerb, lines, tufts, yard } from './plans/aylestoneRoad'

function* paint(k: Kit) {
  noWaiting(k, axis, lines, kerb)
  for (const ring of earth) pave(k, ring, -0.03, 'aggregate:#94866f')
  yield
  // Taller grass at the edges of the worn ground.
  for (const [i, [s, r]] of tufts.entries())
    for (let j = 0; j < 5; j++) {
      const [x, z] = offset(axis, s + ((j * 0.62) % 1) * 1.7, r + ((j * 0.37) % 1) * 0.6)
      const looks = { cards: 10, spikes: true, seed: i + j }
      rigid(k, k.ground(x, z), () =>
        clump(k, [x, -0.02, z], 0.13 + (j % 3) * 0.04, 0.34, i % 2 ? '#9aa866' : '#8b9b5c', looks)
      )
    }
  yield
  yield* paintYard(k, yard)
  yield* frontGardens(
    k,
    homesOf('w3994643').filter((p) => p.options.road !== 'w3994644' && p.frame.x > 990)
  )
}
export default { paint } satisfies Place
