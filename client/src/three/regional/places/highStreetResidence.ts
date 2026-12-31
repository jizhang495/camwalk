import type { Place } from '../placePainters'
import { accessiblePairs } from '../orchardHotelBays'
import { pave } from '../placeParts'
import { court } from './plans/highStreetResidence'

// The parking aisle ends in a flush apron and a pair of wider bays.
// The covered walk below the two wings turns to reach the front door.
export default {
  *paint(k) {
    pave(
      k,
      [court(5.2, 2.85), court(15.27, 2.85), court(15.27, 21.93), court(5.2, 21.93)],
      -0.018,
      'asphalt:#8d8679'
    )
    pave(
      k,
      [
        court(0.023, 0.051),
        court(18.475, 0.051),
        court(18.475, 22.401),
        court(15.231, 22.401),
        court(15.231, 2.906),
        court(0.023, 2.906),
      ],
      0.014,
      'flags:#c4bbaa'
    )
    yield
    accessiblePairs(k, 1, 6.557, (x, z) => court(15.119 - z, 3.016 + x))
  },
} satisfies Place
