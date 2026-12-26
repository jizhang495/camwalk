import { paintPark, trolleys } from '../beehiveGround'
import type { Place } from '../placePainters'
import { park, shelter } from './plans/beehiveNorth'

// Bays, islands, lamps and parked cars before the northern shops of the Beehive Centre.
export default {
  *paint(k) {
    yield* paintPark(k, park)
    trolleys(k, ...shelter)
  },
} satisfies Place
