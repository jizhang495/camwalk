import { frontages } from '../avalonWay'
import type { Place } from '../placePainters'
import { column, paintYard, stand } from '../yardParts'
import { houses, lamp, street, yards } from './plans/beadRoad'

export default {
  homes: frontages(houses),
  *paint(k) {
    stand(k, lamp, street.yaw, () => {
      column(k, 5.994, 'metal:#313536')
      // Only the colours and size of the parking plate resolve in winter.
      k.box(0, 2.213, 0.074, 0.177, 0.371, 0.038, 'enamel:#dba126')
      k.box(0, 2.277, 0.095, 0.119, 0.022, 0.009, '#3f3d37')
      k.box(0, 2.22, 0.095, 0.122, 0.01, 0.009, '#3f3d37')
    })
    yield* paintYard(k, yards)
  },
} satisfies Place
