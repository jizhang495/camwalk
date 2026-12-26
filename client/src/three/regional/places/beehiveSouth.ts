import { paintPark } from '../beehiveGround'
import type { Place } from '../placePainters'
import { park } from './plans/beehiveSouth'

// Bays, islands, lamps and parked cars before the southern shops of the Beehive Centre.
export default { paint: (k) => paintPark(k, park) } satisfies Place
