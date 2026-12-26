import { manorBrick, manorSlate, manorUnit } from '../regional/manorPlaceNorth'
import type { BuildingDetail } from './types'

// West end of the north block. Its blank stepped wall closes the terrace
// beside the path to the garden. The two small windows in it are an estimate.
export default {
  id: 'w855161125',
  name: 'Manor Place, North Block, Unit 4',
  partOf: 'w855161122',
  view: [418, -420, 430.2, -417.5, 5],
  wall: manorBrick,
  roof: manorSlate,
  mass(k, site) {
    manorUnit(k, site, { end: 'west', pots: [4], seed: 7 })
    return true
  },
} satisfies BuildingDetail
