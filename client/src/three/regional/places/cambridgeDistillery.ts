import { clippedHedge } from '../clippedHedge'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { at, east, west } from './plans/cambridgeDistillery'

export default {
  *paint(k) {
    // The hardstanding continues between the buildings. Keep both
    // approaches open and overlap only the back edge of the footway.
    pave(
      k,
      [
        at(-3.146, 3.517),
        at(-2.148, 1.944),
        at(-2.138, -2.279),
        at(8.341, -2.279),
        at(8.344, -12.038),
        at(11.613, -12.11),
        at(12.176, -1.055),
        at(19.533, -1.239),
        at(19.615, 4.111),
        at(7.139, 3.675),
      ],
      0.023,
      'asphalt:#a79e92'
    )
    yield
    clippedHedge(k, east, 2.357, 1.059, '#879344')
    clippedHedge(k, west, 2.286, 1.018, '#83843b')
  },
} satisfies Place
