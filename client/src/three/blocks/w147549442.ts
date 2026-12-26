import { haymarketFront } from '../regional/haymarketPairs'
import { eaves, haymarketHouse, slates, wall } from '../regional/haymarketTerrace'
import type { BuildingDetail } from './types'

// 7 Haymarket Road, the seventh house from Pound Hill. regional/haymarketPairs.ts lists the photographs.
const face = haymarketFront({ window: 1.78, door: 'R', paint: '#1f2b45', amber: true }, 1)
const model: BuildingDetail = {
  id: 'w147549442',
  name: '7 Haymarket Road',
  partOf: 'w147549447',
  view: [-382.04, -822.93, -390.19, -820.37, 3.4],
  wall,
  roof: slates,
  eaves,
  mass(k, site) {
    haymarketHouse(k, site, { front: 3, wing: 'R', door: '', lift: -0.22, face, bare: true })
    return true
  },
}
export default model
