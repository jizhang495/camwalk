import { streetPlate } from '../avalonWay'
import { estateFence } from '../avalonMeadows'
import { bend, corner, court, gables, villa } from '../chargerCorner'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { bank, garages, houses, plates, rails, yards } from './plans/chargerCorner'

export default {
  homes: {
    w389554568: (k) => corner(k, houses.w389554568, garages[0], 1),
    w389556891: (k) => corner(k, houses.w389556891, garages[1], -1),
    w389556987: (k) => villa(k, houses.w389556987, true),
    w453551416: (k) => villa(k, houses.w453551416),
    w453551423: (k) => villa(k, houses.w453551423),
    w453551418: (k) => court(k, houses.w453551418, bank),
    w453551412: (k) => bend(k, houses.w453551412),
    w389556894: (k) => gables(k, houses.w389556894),
    w1030536970: (k) => gables(k, houses.w1030536970, true),
  },
  *paint(k) {
    for (const [p, yaw, name] of plates) streetPlate(k, p, yaw, name)
    for (const line of rails) estateFence(k, line)
    yield* paintYard(k, yards)
  },
} satisfies Place
