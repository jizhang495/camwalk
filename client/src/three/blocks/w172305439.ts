import { newSquareCorner } from '../regional/newSquareNorth'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w172305439',
  name: '35 New Square',
  tenantUnverified: true,
  partOf: 'w172305442',
  view: [811.5, -300.5, 803, -309.8, 3.4],
  mass: (k, site) => newSquareCorner(k, site),
}
export default model
