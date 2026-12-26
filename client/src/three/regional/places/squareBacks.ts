import type { Place } from '../placePainters'
import { layYards } from '../terraceYardParts'
import { yards } from './plans/squareBacks'

const place: Place = {
  *paint(k) {
    yield* layYards(k, yards)
  },
}
export default place
