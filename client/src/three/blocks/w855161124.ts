import { manorBrick, manorSlate, manorUnit } from '../regional/manorPlaceNorth'
import type { BuildingDetail } from './types'

// Third mapped unit of the north block, counted from the east.
export default {
  id: 'w855161124',
  name: 'Manor Place, North Block, Unit 3',
  partOf: 'w855161122',
  view: [436, -432, 449, -418.8, 5],
  wall: manorBrick,
  roof: manorSlate,
  mass(k, site) {
    manorUnit(k, site, { pots: [0, 5], seed: 4 })
    return true
  },
} satisfies BuildingDetail
