import { terrain } from '../../kit'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { court, yard } from './plans/buryCourt'

// The car court of Bury Court with its bays, paths and planting. The plan names the sources.
export default {
  ribbon() {},
  *paint(k) {
    yield* paintYard(k, yard)
    // White lines between the bays, straight across the court
    terrain(k, () => {
      for (let s = 2.3; s < 20.5; s += 2.5) {
        const [x, z] = court(s, 5.4)
        k.box(x, 0.002, z, 0.09, 0.01, 4.6, 'marking:#dcdacf', 0, -0.0812)
      }
    })
  },
} satisfies Place
