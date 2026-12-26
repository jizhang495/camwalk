import { haymarketFront } from '../regional/haymarketPairs'
import { eaves, haymarketHouse, slates, wall } from '../regional/haymarketTerrace'
import type { BuildingDetail } from './types'

// End of the terrace towards Pound Hill, with the pale wall and the broad stack.
const face = haymarketFront({ window: 1.85, door: 'R', paint: '#2f4a3c' })
const model: BuildingDetail = {
  id: 'w147549447',
  name: 'Haymarket Road terrace',
  view: [-352, -801, -365.5, -799.5, 5],
  wall,
  roof: slates,
  eaves,
  mass(k, site) {
    haymarketHouse(k, site, { front: 3, wing: 'R', end: true, door: '#2f4a3c', face })
    return true
  },
}
export default model
