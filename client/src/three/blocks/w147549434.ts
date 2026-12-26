import { eaves, haymarketHouse, slates, wall } from '../regional/haymarketTerrace'
import type { BuildingDetail } from './types'

// One house of the terrace. regional/haymarketTerrace.ts lists the photographs.
const model: BuildingDetail = {
  id: 'w147549434',
  name: 'Haymarket Road, second house from Pound Hill',
  partOf: 'w147549447',
  view: [-363.6, -810.4, -369.5, -802.9, 4],
  wall,
  roof: slates,
  eaves,
  mass(k, site) {
    haymarketHouse(k, site, { front: 1, wing: 'L', door: '#2b3a55' })
    return true
  },
}
export default model
