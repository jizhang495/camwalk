import { haymarketFront } from '../regional/haymarketPairs'
import { eaves, haymarketHouse, slates, wall } from '../regional/haymarketTerrace'
import type { BuildingDetail } from './types'

// One house of the terrace. regional/haymarketPairs.ts lists the photographs.
const face = haymarketFront({ window: 2.95, door: 'L', paint: '#2b3a55', amber: true })
const model: BuildingDetail = {
  id: 'w147549434',
  name: 'Haymarket Road, second house from Pound Hill',
  partOf: 'w147549447',
  view: [-363.6, -810.4, -369.5, -802.9, 4],
  wall,
  roof: slates,
  eaves,
  mass(k, site) {
    haymarketHouse(k, site, { front: 1, wing: 'L', door: '#2b3a55', face })
    return true
  },
}
export default model
