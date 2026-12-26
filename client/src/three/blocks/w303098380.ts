import { shortStreetHouse } from '../regional/willowWalkNew'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w303098380',
  name: '1 Willow Walk',
  view: [666.6, -350.9, 673.6, -356.5, 3],
  mass: (k, site) => shortStreetHouse(k, site),
}
export default model
