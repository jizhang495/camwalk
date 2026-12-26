import { manorBrick, manorSlate, manorUnit } from '../regional/manorPlaceNorth'
import type { BuildingDetail } from './types'

// East end of the north block. The single-storey No. 89 hides the foot of its
// blank stepped wall.
// Sources and measurements are with the shared unit.
export default {
  id: 'w855161120',
  name: 'Manor Place, North Block, Unit 6',
  partOf: 'w855161122',
  view: [501.5, -388.5, 503.2, -392.7, 4],
  wall: manorBrick,
  roof: manorSlate,
  mass(k, site) {
    manorUnit(k, site, { end: 'east', pots: [2, 4], seed: 5 })
    return true
  },
} satisfies BuildingDetail
