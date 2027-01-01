import { blockLane, frontages, streetPlate } from '../avalonWay'
import type { Place } from '../placePainters'
import { column, paintYard, stand } from '../yardParts'
import { bead, cabinet, houses, lamps, lane, margins, yards } from './plans/avalonWay'

export default {
  homes: frontages(houses),
  ribbon: blockLane(margins, (i, side) => [
    i === 0 || (i === 2 && side < 0) || (i === 3 && side > 0),
    (i === 1 && side < 0) || (i === 2 && side > 0) || i === 3,
  ]),
  *paint(k) {
    for (const lamp of lamps) stand(k, lamp, lane.yaw + Math.PI, () => column(k, 5.384, 'metal:#383a3b'))
    stand(k, cabinet, lane.yaw + Math.PI, () => {
      k.box(0, 0.536, 0, 0.627, 1.181, 0.363, 'enamel:#c2c1b4')
      k.box(0, 0.565, 0.182, 0.549, 1.044, 0.031, 'enamel:#d1d0c6')
      for (let i = 0; i < 5; i++) k.box(0, 0.241 + i * 0.037, 0.198, 0.318, 0.011, 0.017, '#959489')
    })
    streetPlate(k, bead, lane.yaw + Math.PI / 2, 'BEAD ROAD')
    yield* paintYard(k, yards)
  },
} satisfies Place
