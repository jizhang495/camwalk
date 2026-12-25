import { manorBrick, manorSlate, manorUnit } from '../regional/manorPlaceNorth'
import type { BuildingDetail } from './types'

// Second mapped unit of the north block, counted from the east.
export default {
  id: 'w855161123',
  name: 'Manor Place, North Block, Unit 2',
  partOf: 'w855161122',
  view: [448, -430, 465.5, -415, 5],
  wall: manorBrick,
  roof: manorSlate,
  mass(k, site) {
    manorUnit(k, site, { pots: [4], seed: 2 })
    return true
  },
} satisfies BuildingDetail
