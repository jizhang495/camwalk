import { rigid, type Kit } from '../../kit'
import { coat } from '../homeFinish'
import { glazed, houseDoor } from '../placeParts'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { huts, yard } from './plans/conistonGardens'

// Between the gardens behind Lichfield Road, Cowper Road and Coniston Road. The sources are in the
// plan. Doors, windows and the felt of the roofs are estimates.
function hut(k: Kit, { at: [x, z], yaw, wide, deep, high, walls }: (typeof huts)[number]) {
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      k.box(0, high / 2 - 0.2, 0, wide, high + 0.1, deep, coat(walls).tint)
      k.box(0, high - 0.08, 0, wide + 0.3, 0.16, deep + 0.3, '#3b3a38')
      k.box(0, high + 0.012, 0, wide + 0.22, 0.024, deep + 0.22, 'asphalt:#8a8783')
      k.at(0, 0, deep / 2, 0, () => {
        houseDoor(k, -wide * 0.3, 0, '#5d6b63')
        for (const f of [0, 0.3]) glazed(k, f * wide, 1.1, 1.5, 1.05)
      })
    })
  )
}

export default {
  *paint(k) {
    for (const item of huts) hut(k, item)
    yield
    yield* paintYard(k, yard)
  },
} satisfies Place
