import { haymarketFront } from '../regional/haymarketPairs'
import { eaves, haymarketHouse, slates, wall } from '../regional/haymarketTerrace'
import type { BuildingDetail } from './types'

// 6 Haymarket Road, the sixth house from Pound Hill. regional/haymarketPairs.ts lists the photographs.
const face = haymarketFront({ window: 4.05, door: 1.85, small: true, passage: 0.62, paint: '#2f4a63' }, 0)
const model: BuildingDetail = {
  id: 'w147549440',
  name: '6 Haymarket Road',
  partOf: 'w147549447',
  view: [-377.47, -818.93, -385.66, -816.5, 3.4],
  wall,
  roof: slates,
  eaves,
  mass(k, site) {
    haymarketHouse(k, site, { front: 1, wing: 'L', door: '', lift: -0.13, face })
    return true
  },
}
export default model
