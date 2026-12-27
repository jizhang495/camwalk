import type { BuildingDetail } from './types'
import { apartments, endLights, felt, forsterRange, lowerBay, roofHead, stair } from './forsterCourt'

// West range. Figure 76 shows the short end behind the canal frontage.
// https://www.cl.cam.ac.uk/~mrd45/wcam/c05_design_and_access.pdf#page=41
// A level head 13.59 m above the foundation gives about 12.2 m above
// grade at the north end and 15 m beside the canal.
const eaves = 13.59,
  wall = 'metal:#89949f'
const centres = [-26.48, -19.79, -10.4, -3.66, 3.66, 10.4, 19.79, 26.48]

export default {
  id: 'w164348336',
  name: 'Forster Court, west range',
  partOf: 'w164348339',
  view: [-2010.583, -562.643, -1968.34, -557.292, 5.49],
  eaves,
  roofRise: 0,
  wall,
  roof: felt,
  mass(k, site) {
    return forsterRange(k, site, eaves, 1.74, wall, (face, edge) => {
      if (edge === 1 || edge === 3) {
        endLights(k, face, edge === 3 ? 1 : -1)
        if (edge === 3) {
          lowerBay(k, face, -4.19, 7.46, 'metal:#8e9ca9')
          lowerBay(k, face, 3.97, 7.62, 'glass:#596979', 'glass')
        }
        return
      }
      const court = edge === 0
      apartments(k, face, centres, court ? 4 : 1)
      for (const x of [-15.07, 15.07]) {
        stair(k, face, x, court)
        if (!court) {
          roofHead(k, eaves, x, 1.5, 2.85, 2.34, 0.94)
          roofHead(k, eaves, x, 9.7, 3.39, 1.95, 0.75)
        }
      }
      // The lower ground floor emerges only at the downhill end.
      const south = court ? -1 : 1
      lowerBay(k, face, south * 25.75, 7.23, 'metal:#a7b4c4')
      lowerBay(k, face, south * 19.53, 5.18, 'metal:#93a4b3')
    })
  },
} satisfies BuildingDetail
