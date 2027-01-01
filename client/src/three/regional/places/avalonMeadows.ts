import { blockLane } from '../avalonWay'
import { detached, stock } from '../avalonMeadows'
import type { Place } from '../placePainters'
import { paintYard, stand } from '../yardParts'
import { houses, margins, stakes, street, yards } from './plans/avalonMeadows'

export default {
  homes: {
    w389550489: (k) => detached(k, houses.w389550489, stock, 1),
    w389552517: (k) => detached(k, houses.w389552517, 'stock:#fff8e1:#c9b692:0.49', -1),
    w389552514: (k) => detached(k, houses.w389552514, stock, -1),
    w389552511: (k) => detached(k, houses.w389552511, 'stock:#fff6dc:#c4b393:0.45', 1),
  },
  ribbon: blockLane(margins, () => [true, true]),
  *paint(k) {
    yield* paintYard(k, yards)
    for (const stake of stakes)
      stand(k, stake, street.yaw, () => {
        for (const s of [-1, 1]) k.box(s * 0.354, 0.548, 0, 0.083, 1.364, 0.083, 'wood:#806347')
        k.box(0, 1.084, -0.043, 0.8, 0.081, 0.061, 'wood:#8c704e')
      })
  },
} satisfies Place
