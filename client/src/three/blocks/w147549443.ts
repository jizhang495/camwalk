import { haymarketFront } from '../regional/haymarketPairs'
import { eaves, haymarketHouse, slates, wall } from '../regional/haymarketTerrace'
import type { BuildingDetail } from './types'

// One house of the terrace. regional/haymarketPairs.ts lists the photographs.
const face = haymarketFront({ window: 1.75, door: 4.2, paint: '#3d5a4a' })
const model: BuildingDetail = {
  id: 'w147549443',
  name: 'Haymarket Road, fifth house from Pound Hill',
  partOf: 'w147549447',
  view: [-375.6, -820.5, -381.5, -813, 4],
  wall,
  roof: slates,
  eaves,
  mass(k, site) {
    haymarketHouse(k, site, { front: 3, wing: 'R', door: '#3d5a4a', face })
    return true
  },
}
export default model
