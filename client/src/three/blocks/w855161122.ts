import { manorBrick, manorSlate, manorUnit } from '../regional/manorPlaceNorth'
import type { BuildingDetail } from './types'

// Manor Place, flats of 1970 to 1978 by Ivor Smith and Cailey Hutton. The north
// block runs on to the east in the next two units of the map. Sources and
// measurements are with the shared unit. The flower boxes follow the college’s
// view of the garden side in kind, not flat by flat.
export default {
  id: 'w855161122',
  name: 'Manor Place, North Block',
  view: [452, -428, 471.6, -413.2, 5],
  wall: manorBrick,
  roof: manorSlate,
  mass(k, site) {
    manorUnit(k, site, { pots: [1, 3], seed: 1 })
    return true
  },
} satisfies BuildingDetail
