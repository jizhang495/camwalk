import { manorBlock, manorBrick, manorSlate } from '../regional/manorPlaceStreet'
import type { BuildingDetail } from './types'

// Manor Place, flats of 1976 to 1977 by Ivor Smith and Cailey Hutton.
// First block east of the corner. The front bends here, and the first flat has no light over its party wall.
// Sources and measurements are with the shared range.
export default {
  id: 'w855161114',
  name: 'Manor Place, King Street, Block 2',
  partOf: 'w855161113',
  view: [436.5, -376.4, 443, -382.4, 4],
  wall: manorBrick,
  roof: manorSlate,
  mass(k, site) {
    manorBlock(k, site, { bend: true })
    return true
  },
} satisfies BuildingDetail
