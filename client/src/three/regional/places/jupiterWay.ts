import { meadowGarage } from '../meadowGarages'
import { jupiterHouse } from '../jupiterHouses'
import { plots } from '../jupiterPlots'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { yards } from './plans/jupiterWay'

const homes: NonNullable<Place['homes']> = {}
for (const [id, p] of Object.entries(plots)) homes[id] = (k) => jupiterHouse(k, p)

homes.w995663248 = (k, f) => meadowGarage(k, f, 0)

export default {
  homes,
  *paint(k) {
    yield* paintYard(k, yards)
  },
} satisfies Place
