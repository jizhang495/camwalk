import { shortStreetHouse } from '../regional/willowWalkNew'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w303098379',
  name: '9 Short Street',
  partOf: 'w303098380',
  view: [667.2, -359.5, 671.75, -360.9, 3],
  mass: (k, site) => shortStreetHouse(k, site),
}
export default model
