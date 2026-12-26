import { manorBlock, manorBrick, manorSlate } from '../regional/manorPlaceStreet'
import type { BuildingDetail } from './types'

// Manor Place, flats of 1976 to 1977 by Ivor Smith and Cailey Hutton.
// Third block of the range from the west.
// Sources and measurements are with the shared range.
export default {
  id: 'w855161115',
  name: 'Manor Place, King Street, Block 3',
  partOf: 'w855161113',
  view: [450, -376.2, 456.5, -381.5, 4],
  wall: manorBrick,
  roof: manorSlate,
  mass(k, site) {
    manorBlock(k, site, { seed: 1 })
    return true
  },
} satisfies BuildingDetail
