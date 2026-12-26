import { manorBlock, manorBrick, manorSlate } from '../regional/manorPlaceStreet'
import type { BuildingDetail } from './types'

// Manor Place, flats of 1976 to 1977 by Ivor Smith and Cailey Hutton.
// East end of the range. The brick gable shows the section of the building.
// Sources and measurements are with the shared range.
export default {
  id: 'w855161118',
  name: 'Manor Place, King Street, Block 6',
  partOf: 'w855161113',
  view: [512.5, -370.5, 506.5, -378.2, 4],
  wall: manorBrick,
  roof: manorSlate,
  mass(k, site) {
    manorBlock(k, site, { seed: 4, gable: true })
    return true
  },
} satisfies BuildingDetail
