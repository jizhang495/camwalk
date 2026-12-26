import { manorBlock, manorBrick, manorSlate } from '../regional/manorPlaceStreet'
import type { BuildingDetail } from './types'

// Manor Place, flats of 1976 to 1977 by Ivor Smith and Cailey Hutton.
// Fifth block of the range from the west.
// Sources and measurements are with the shared range.
export default {
  id: 'w855161117',
  name: 'Manor Place, King Street, Block 5',
  partOf: 'w855161113',
  view: [480, -371.5, 485.8, -379.1, 4],
  wall: manorBrick,
  roof: manorSlate,
  mass(k, site) {
    manorBlock(k, site, { seed: 3 })
    return true
  },
} satisfies BuildingDetail
