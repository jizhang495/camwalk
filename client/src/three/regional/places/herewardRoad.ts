import { blockLane, frontages, streetPlate } from '../avalonWay'
import type { Place } from '../placePainters'
import { column, paintYard, stand } from '../yardParts'
import { houses, lamp, margins, plate, street, yards } from './plans/herewardRoad'

export default {
  homes: frontages(houses),
  ribbon: blockLane(margins, (i, side) => [i === 0 || (i === 2 && side < 0), (i === 1 && side < 0) || i === 2]),
  *paint(k) {
    stand(k, lamp, street.yaw + Math.PI, () => column(k, 5.733, 'metal:#303636'))
    streetPlate(k, plate, street.yaw + Math.PI, 'HEREWARD ROAD')
    yield* paintYard(k, yards)
  },
} satisfies Place
