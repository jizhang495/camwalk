import type { Kit } from '../../kit'
import { hedge } from '../placeParts'
import type { Place } from '../placePainters'
import plan from './plans/defrevilleHedges'

// Hedges along the side gardens of 11, 46 and 65 De Freville Avenue. Their lengths
// and heights are from the Environment Agency survey flown on 11 December 2019, set
// behind the pavements of the mapped roads. No photograph shows them, so the kind of
// hedge is an estimate.
const tints = ['#55773d', '#5c7f45', '#4c6c3a', '#587a40']

function* paint(k: Kit) {
  for (const [i, [, line, deep, high]] of plan.walls.entries()) {
    hedge(k, line, high, deep, tints[i])
    yield
  }
}
export default { paint } satisfies Place
