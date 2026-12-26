import { garage } from '../regional/honeyMewsGarages'
import type { BuildingDetail } from './types'

// Low garage at the south-east end of the row. The photograph and its limits are listed in regional/honeyMewsGarages.ts.
const model: BuildingDetail = {
  id: 'w146623234',
  name: 'End garage, Honey Hill Mews',
  partOf: 'w146351814',
  view: [-312.4, -792.6, -307.6, -798.2, 1.9],
  wall: 'stock:#d9c79b',
  eaves: 2.7,
  roofRise: 0,
  mass(k, site) {
    garage(k, site, { sea: 8.73, piers: [0.1, 0.34], doors: [[1.3, 2.1], [3.36, 1.9]] })
    return true
  },
}
export default model
