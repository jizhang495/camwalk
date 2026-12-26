import { haymarketFront } from '../regional/haymarketPairs'
import { eaves, haymarketHouse, slates, wall } from '../regional/haymarketTerrace'
import type { BuildingDetail } from './types'

// 9 Haymarket Road, the ninth house from Pound Hill. regional/haymarketPairs.ts lists the photographs.
const face = haymarketFront({ window: 1.7, door: 4, paint: '#3d5a4a' }, 3)
const model: BuildingDetail = {
  id: 'w147549438',
  name: '9 Haymarket Road',
  partOf: 'w147549447',
  view: [-389.88, -829.44, -398.07, -827.0, 3.4],
  wall,
  roof: slates,
  eaves,
  mass(k, site) {
    haymarketHouse(k, site, { front: 3, wing: 'R', door: '', lift: -0.37, face, bare: true })
    return true
  },
}
export default model
