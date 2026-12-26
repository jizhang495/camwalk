import type { Place } from '../placePainters'
import { parked } from '../parkerFurniture'
import { layYards } from '../terraceYardParts'
import { parkedInCourt, yards } from './plans/victoriaGardens'

const place: Place = {
  *paint(k) {
    yield* layYards(k, yards)
    parked(k, parkedInCourt)
  },
}
export default place
