import { garage } from '../regional/honeyMewsGarages'
import type { BuildingDetail } from './types'

// Garage with a slate roof and a green roller door. The photograph and its limits are listed in regional/honeyMewsGarages.ts.
const model: BuildingDetail = {
  id: 'w146623244',
  name: 'Slate-roofed garage, Honey Hill Mews',
  partOf: 'w146351814',
  view: [-315.8, -795.4, -311.6, -800.9, 2.2],
  wall: 'stock:#d9c79b',
  eaves: 2.7,
  roofRise: 0,
  mass(k, site) {
    garage(k, site, { sea: 8.8, piers: [0.36, 0.46], doors: [[2.87, 1.98]], slated: true })
    return true
  },
}
export default model
