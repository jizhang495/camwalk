import { shortStreetHouse } from '../regional/willowWalkNew'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w303098377',
  name: '7 Short Street',
  partOf: 'w303098380',
  view: [666, -367.4, 670.5, -368.65, 3],
  mass: (k, site) => shortStreetHouse(k, site),
}
export default model
