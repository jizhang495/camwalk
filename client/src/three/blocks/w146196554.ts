import { garage } from '../regional/honeyMewsGarages'
import type { BuildingDetail } from './types'

// Low garage at the north-west end of the row. The photograph and its limits are listed in regional/honeyMewsGarages.ts.
const model: BuildingDetail = {
  id: 'w146196554',
  name: 'First garage, Honey Hill Mews',
  partOf: 'w146351814',
  view: [-324.2, -801.6, -320, -807, 1.9],
  wall: 'stock:#d9c79b',
  eaves: 2.7,
  roofRise: 0,
  mass(k, site) {
    garage(k, site, { sea: 8.97, piers: [0.3, 0.3], doors: [[1.76, 2.5]] })
    return true
  },
}
export default model
