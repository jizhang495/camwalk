import { haymarketFront } from '../regional/haymarketPairs'
import { eaves, haymarketHouse, slates, wall } from '../regional/haymarketTerrace'
import type { BuildingDetail } from './types'

// One house of the terrace. regional/haymarketPairs.ts lists the photographs.
const face = haymarketFront({ window: 3.15, door: 'L', paint: '#33383d' })
const model: BuildingDetail = {
  id: 'w147549435',
  name: 'Haymarket Road, fourth house from Pound Hill',
  partOf: 'w147549447',
  view: [-371.3, -816.9, -377.2, -809.4, 4],
  wall,
  roof: slates,
  eaves,
  mass(k, site) {
    haymarketHouse(k, site, { front: 1, wing: 'L', door: '#33383d', face })
    return true
  },
}
export default model
