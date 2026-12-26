import { black, ironMission, sheetRoof } from '../regional/ironHall'
import { poundGround } from '../regional/poundGround'
import type { BuildingDetail } from './types'

// Iron hall of Castle End Mission.
// https://www.geograph.org.uk/photo/4434898 (18 April 2015), front
// https://www.geograph.org.uk/photo/4341185 (9 February 2015), front and mission
// https://capturingcambridge.org/castle/pound-hill/5-pound-hill/ (undated), front
//
// Sizes were read from those photographs against the mapped front, to about 0.1 m. The
// survey has no returns from the black roof. The ends and the back were not seen.
const model: BuildingDetail = {
  id: 'w192248560',
  name: 'Iron hall of Castle End Mission',
  partOf: 'w146205315',
  view: [-337.6, -834.6, -345.2, -841.3, 1.8],
  wall: black,
  roof: sheetRoof,
  eaves: 2.5,
  mass(k, site) {
    ironMission(k, site)
    poundGround(k, 'hall')
    return true
  },
}
export default model
