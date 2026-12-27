import { miltonPair } from './miltonRoadPairs'
import type { BuildingDetail } from './types'

// The survey shows a weaker projection at the front and a distinct
// central return towards the George Street gardens.
const fabric = { wall: 'stock:#c5b28f', roof: 'slate:#868484', eaves: 6.3, roofRise: 2.4 }
export default {
  id: 'w166364344',
  name: 'Milton Road low bays towards George Street',
  partOf: 'w166364369',
  view: [758.257, -1502.762, 764.535, -1493.851, 2.835],
  ...fabric,
  mass(k, site) {
    return miltonPair(k, site, { ...fabric, paint: ['#485667', '#3e433c'], rear: 'cross' })
  },
} satisfies BuildingDetail
