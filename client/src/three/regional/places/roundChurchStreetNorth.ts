import type { Kit } from '../../kit'
import { bikes } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { tiled } from '../stationRoadParts'
import { bollard } from './bridgeStreetJohns'
import { bicycle, flags, posts, yaw } from './plans/roundChurchStreetNorth'

// North side of Round Church Street. The photographs stand in plans/roundChurchStreetNorth.ts.
function* paint(k: Kit) {
  for (const shape of flags) tiled(k, shape, 0.012, 'pavement:#b9b4a8', yaw)
  yield
  for (const p of posts) bollard(k, p, yaw)
  bikes(k, [{ at: bicycle, yaw, kind: 3 }])
  yield
}

export default { paint } satisfies Place
