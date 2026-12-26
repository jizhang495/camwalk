import { manorBrick, manorSlate, manorUnit } from '../regional/manorPlaceNorth'
import type { BuildingDetail } from './types'

// Second unit of the north block from the east.
// Sources and measurements are with the shared unit.
export default {
  id: 'w855161121',
  name: 'Manor Place, North Block, Unit 5',
  partOf: 'w855161122',
  view: [487, -390.5, 489.6, -395.6, 4],
  wall: manorBrick,
  roof: manorSlate,
  mass(k, site) {
    manorUnit(k, site, { pots: [0, 3], seed: 6 })
    return true
  },
} satisfies BuildingDetail
