import { anchorHome } from '../anchorHomes'
import { houses, yaw } from '../anchorPlots'
import { meadowsStore } from '../meadowsStore'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { drain, storeAt, storeDepth, storeWidth, storeYaw, yards } from './plans/anchorRoad'

const homes: NonNullable<Place['homes']> = {}
for (const h of houses) homes[h.id] = (k) => anchorHome(k, h)

export default {
  homes,
  *paint(k) {
    yield* paintYard(k, yards)
    stand(k, storeAt, storeYaw, () => meadowsStore(k, storeWidth, storeDepth))
    stand(k, drain, yaw, () => {
      k.box(0, 0, 0, 0.413, 0.038, 0.492, 'metal:#34383a')
      for (let i = -3; i <= 3; i++) k.box(i * 0.051, 0.023, 0, 0.018, 0.008, 0.462, 'metal:#53585a')
    })
  },
} satisfies Place
