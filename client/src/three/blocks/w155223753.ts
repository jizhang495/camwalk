import { ranges } from '../regional/girtonWaterhouse'
import type { BuildingDetail } from './types'

// The 1931–32 library has an upper reading room and an east return into
// New Wing. Keep its tall lights above the adjacent 2005 archive roof.
// https://historicengland.org.uk/listing/the-list/list-entry/1331334
export default {
  id: 'w155223753',
  name: 'Girton College Library',
  partOf: 'w155223719',
  view: [-2217, -2621, -2237, -2639, 6.1],
  eaves: 8.2,
  roofRise: 4.8,
  mass(k, site) {
    return ranges(k, site, {
      eaves: 8.2,
      ridge: 13,
      hall: true,
      later: true,
      floors: 2,
      bays: { 0: 2, 1: 1, 3: 2, 5: 2, 6: 'www...w', 7: 2 },
      roofs: [
        [6, 10.23, 0, 0],
        [1, 14.44, 4, 0, 0, 4.1],
      ],
    })
  },
} satisfies BuildingDetail
