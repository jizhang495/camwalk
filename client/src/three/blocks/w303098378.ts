import { shortStreetHouse } from '../regional/willowWalkNew'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w303098378',
  name: '8 Short Street',
  partOf: 'w303098380',
  view: [666.6, -363.6, 671.1, -364.75, 3],
  mass: (k, site) => shortStreetHouse(k, site),
}
export default model
