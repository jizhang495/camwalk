import { guardRail } from '../graftonFittingsParts'
import type { Place } from '../placePainters'
import { alongParts } from '../placeParts'
import plan from './plans/gonvillePlace'

// Geograph 6003620 (N Chadwick, 29 August 2018) shows the two fences
// in profile. Three horizontal bars and ball finials face the common,
// close vertical bars face traffic. Estimate heights and bay spacing.
const black = 'enamel:#1d2023'

export default {
  *paint(k) {
    for (const [name, line, , height] of plan.walls) {
      if (name === 'guard') {
        guardRail(k, line, black)
        yield
        continue
      }
      yield* alongParts(k, line, 2.3, (size, _, last) => {
        for (const y of [0.24, 0.59, 0.94]) k.box(0, y, 0, size, 0.032, 0.032, black)
        for (const x of last ? [-size / 2, size / 2] : [-size / 2]) {
          k.box(x, 0.45, 0, 0.098, 1.12, 0.098, black)
          k.box(x, 0.04, 0, 0.12, 0.34, 0.12, black)
          k.ball(x, height - 0.067, 0, 0.066, 0.067, 0.066, black)
        }
      })
    }
  },
} satisfies Place
