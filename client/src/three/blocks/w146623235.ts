import { garage } from '../regional/honeyMewsGarages'
import type { BuildingDetail } from './types'

// Low garage with a cream door. The photograph and its limits are listed in regional/honeyMewsGarages.ts.
const model: BuildingDetail = {
  id: 'w146623235',
  name: 'Middle garage, Honey Hill Mews',
  partOf: 'w146351814',
  view: [-321.6, -799.8, -317.1, -805, 1.9],
  wall: 'stock:#d9c79b',
  eaves: 2.7,
  roofRise: 0,
  mass(k, site) {
    garage(k, site, { sea: 8.92, piers: [0.34, 0.42], doors: [[1.82, 2.5]] })
    return true
  },
}
export default model
