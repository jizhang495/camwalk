import { terrain, type Kit } from '../../kit'
import {
  asphalt,
  bollards,
  busBay,
  corner33,
  hoops,
  kiosk,
  lamps,
  middleLine,
  pavements,
  shelter,
  street,
} from '../bridgeWestPlan'
import { busShelter } from '../emmanuelWallWork'
import { bay, dashes, layPavement } from '../laidPavement'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { cycleStand } from '../stEdmundsCycles'
import { tiled } from '../stationRoadParts'
import { bollard, lamp } from '../streetIron'
import { telephone } from '../telephoneKiosk'

// Bridge Street from Magdalene Bridge to Portugal Place: dark asphalt between
// stone kerbs, flags up to the shops and to the wall of the Master's Lodge, black
// posts and lamps, and the bus shelter and telephone kiosk against that wall.
// The photographs stand in bridgeWestPlan.ts. Places of the single posts, lamps
// and hoops are estimates.
function* paint(k: Kit) {
  tiled(k, asphalt, -0.014, 'asphalt:#9c9e9f')
  yield
  for (const p of pavements) yield* layPavement(k, p)
  tiled(k, corner33, -0.016, 'flags:#c4bdb0', street.yaw(2))
  yield
  dashes(k, middleLine, 2, 4)
  bay(k, busBay, 2.5)
  yield
  for (const p of bollards) bollard(k, p, street.yaw(40))
  for (const { at, yaw } of lamps) lamp(k, at, yaw)
  yield
  terrain(k, () => busShelter(k, ...shelter))
  stand(k, kiosk.at, kiosk.yaw, () => telephone(k))
  yield
  for (const [i, { at, yaw, bikes }] of hoops.entries())
    stand(k, at, yaw, () => cycleStand(k, i * 3 + 2, bikes))
}

export default { paint } satisfies Place
