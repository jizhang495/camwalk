import { between, front } from '../frontIvy'
import { noWaiting } from '../laidPavement'
import type { Place } from '../placePainters'
import { lines } from './plans/sleafordCorner'

// Road markings, and the ivy round the door of 20A Sleaford Street. A photograph on
// https://capturingcambridge.org (online by 2022) shows it from the ground to above the arch, on
// the left of the red door. How far it reaches over the wall is an estimate.
export default {
  *paint(k) {
    for (const line of lines) noWaiting(k, line)
    yield
    front(k, 'w50922532', 0, ({ wide }, holes) => {
      const low = holes.filter(([, , y]) => y < 1).sort((a, b) => a[2] - b[2])
      const door = low[0]
      between(
        k,
        holes,
        [Math.max(0.1, door[0] - 0.75), Math.min(wide - 0.05, door[1] + 0.1), 0.05, 3.55],
        '#4f7440'
      )
      between(k, holes, [0.15, door[0] - 0.75, 3.05, 3.7], '#4f7440')
    })
  },
} satisfies Place
