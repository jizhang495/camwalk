import { haymarketFront } from '../regional/haymarketPairs'
import { eaves, haymarketHouse, slates, wall } from '../regional/haymarketTerrace'
import type { BuildingDetail } from './types'

// One house of the terrace. regional/haymarketPairs.ts lists the photographs.
const face = haymarketFront({ window: 1.95, door: 'R', paint: '#6b2f2a' })
const model: BuildingDetail = {
  id: 'w147549446',
  name: 'Haymarket Road, third house from Pound Hill',
  partOf: 'w147549447',
  view: [-367.3, -813.6, -373.2, -806.1, 4],
  wall,
  roof: slates,
  eaves,
  mass(k, site) {
    haymarketHouse(k, site, { front: 5, wing: 'R', door: '#6b2f2a', face })
    return true
  },
}
export default model
