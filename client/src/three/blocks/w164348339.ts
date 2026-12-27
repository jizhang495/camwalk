import type { BuildingDetail } from './types'
import { apartments, endLights, felt, forsterRange, lowerBay, roofHead, stair } from './forsterCourt'

// Canal Path. See AECOM's September 2017 West Cambridge statement, fig. 76.
// https://www.cl.cam.ac.uk/~mrd45/wcam/c05_design_and_access.pdf#page=41
const eaves = 14.37,
  wall = 'metal:#919ba6'

export default {
  id: 'w164348339',
  name: 'Forster Court',
  view: [-1935.225, -496.328, -1931.943, -524.86, 6.75],
  eaves,
  roofRise: 0,
  wall,
  roof: felt,
  mass(k, site) {
    return forsterRange(k, site, eaves, 2.67, wall, (face, edge) => {
      if (edge === 0 || edge === 2) {
        endLights(k, face, edge === 0 ? 1 : -1)
        if (edge === 0) lowerBay(k, face, -4.07, 7.3, 'enamel:#327ea7')
        return
      }
      const canal = edge === 3
      apartments(k, face, [-11.47, -4.65, 4.65, 11.47], canal ? 0 : 3)
      stair(k, face, 0, true)
      if (canal) {
        roofHead(k, eaves, 1.2, 4.2, 2.4, 2.4, 0.5)
        roofHead(k, eaves, -0.2, 13.1, 2.21, 2.26, 1.06)
        lowerBay(k, face, -11.45, 6.74, 'glass:#526570')
        lowerBay(k, face, -4.64, 6.79, 'glass:#384b54', 'glass')
        lowerBay(k, face, 4.68, 6.62, 'enamel:#86bed9', 'blue')
        lowerBay(k, face, 11.5, 6.86, 'enamel:#3989b6')
      } else {
        lowerBay(k, face, -8.41, 9.91, 'metal:#8a969d')
        lowerBay(k, face, 8.37, 10.2, 'glass:#67818d')
      }
    })
  },
} satisfies BuildingDetail
