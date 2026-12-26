import { atHome, fenceName, hungGable, panels } from '../lichfieldFronts'
import type { Place } from '../placePainters'
import { climber } from '../wychfieldParts'
import { paintYard } from '../yardParts'
import { names, yard } from './plans/lichfieldBend'

// What stands in front of the homes of Lichfield Road east of 35. The sources are in the plan.
//
// - 37: dark tiles over the west gable, four panels in a row below the roof lights and a
//   small creeper beside the canopy (photograph 7990608, March 2025)
// - 57: black boards over the west gable, with a white window near the top (5008705, June 2016)
// - 34: nine panels in two rows on the back slope, from the party wall (7291361, September 2022)
// - The plates of both roads on the fences of 34 and 55 (8097869, July 2025)
export default {
  *paint(k) {
    hungGable(k, 'w172660685', 'tile:#4b3a33')
    panels(k, 'w172660685', 1, [[0.55, 3.76, 0.27]], [1.05, 1.6])
    atHome(k, 'w172660685', () => {
      climber(k, [2.75, 3.75], [2.3, 3.9], { seed: 37, leaves: 9, size: 0.4 })
      // Its stem goes up beside the bay.
      k.rod(3.55, -0.05, 0.07, 3.62, 1.3, 0.05, 0.022, 'matte:#6f6250', 6)
      k.rod(3.62, 1.3, 0.05, 3.4, 2.7, 0.05, 0.02, 'matte:#6f6250', 6)
    })
    yield
    hungGable(k, 'w172660688', 'board:#232324', [3.35, 7.05])
    yield
    panels(
      k,
      'w173048102',
      -1,
      [
        [8.45, 5.3, 0.67],
        [8.45, 4.25, 0.29],
      ],
      [1.03, 1.62]
    )
    for (const { at, yaw, y, text, wide } of names) fenceName(k, at, yaw, y, text, wide)
    yield
    yield* paintYard(k, yard)
  },
} satisfies Place
