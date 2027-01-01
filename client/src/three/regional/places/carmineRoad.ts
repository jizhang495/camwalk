import { linked, shortHouse } from '../carmineRoad'
import { court } from '../chargerCorner'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { houses, bays, shutter, yards } from './plans/carmineRoad'

export default {
  homes: {
    w453555804: (k) => linked(k, houses.w453555804, shutter[1], 4),
    w453555801: (k) => linked(k, houses.w453555801, shutter[0], 2),
    w453555797: (k) => shortHouse(k, houses.w453555797),
    w389556989: (k) => court(k, houses.w389556989, bays, 1),
  },
  *paint(k) {
    yield* paintYard(k, yards)
  },
} satisfies Place
