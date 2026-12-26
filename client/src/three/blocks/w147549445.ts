import { haymarketFront } from '../regional/haymarketPairs'
import { eaves, haymarketHouse, slates, wall } from '../regional/haymarketTerrace'
import type { BuildingDetail } from './types'

// 8 Haymarket Road, the eighth house from Pound Hill. regional/haymarketPairs.ts lists the photographs.
const face = haymarketFront({ window: 3.45, door: 'L', paint: '#5d2b2d' }, 2)
const model: BuildingDetail = {
  id: 'w147549445',
  name: '8 Haymarket Road',
  partOf: 'w147549447',
  view: [-385.75, -826.05, -393.9, -823.46, 3.4],
  wall,
  roof: slates,
  eaves,
  mass(k, site) {
    haymarketHouse(k, site, { front: 1, wing: 'L', door: '', lift: -0.29, face })
    return true
  },
}
export default model
