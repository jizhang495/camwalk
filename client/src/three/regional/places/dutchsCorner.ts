import { rigid, terrain, type Kit } from '../../kit'
import { shelter } from '../coleridgeRoadParts'
import type { Place } from '../placePainters'
import { bench, bin } from '../sidgwickFurniture'
import { paintYard } from '../yardParts'
import { display, litter, seat, stop, yard } from './plans/dutchsCorner'

// Bus stop and seat at Dutch's Corner and the boards along Holland Place. The photographs and
// drawings are named in the plan.

/** Black display of the city with a dark screen on both sides. What it shows is left plain. */
function screen(k: Kit) {
  k.box(0, 0.12, 0, 0.94, 0.3, 0.26, 'metal:#2b2e30')
  k.box(0, 1.42, 0, 1.02, 2.36, 0.2, 'enamel:#17191b')
  for (const s of [-1, 1]) {
    k.box(0, 1.56, s * 0.104, 0.86, 1.62, 0.012, 'glass:#3d4a52')
    k.box(0, 0.52, s * 0.104, 0.86, 0.16, 0.012, '#a8322c')
  }
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    shelter(k, stop.at, stop.yaw)
    const [x, z] = display.at
    rigid(k, k.ground(x, z), () => k.at(x, 0, z, display.yaw, () => screen(k)))
    yield
    terrain(k, () => {
      bench(k, ...seat.at, seat.yaw, 1.7)
      for (const at of litter) bin(k, ...at)
    })
  },
} satisfies Place
