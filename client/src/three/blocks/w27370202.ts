import { radegundHouse } from '../regional/radegundHouses'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w27370202',
  name: '60 Jesus Lane',
  view: [560.8, -442.7, 556.0, -435.3, 4.2],
  mass: (k, b) => radegundHouse(k, b),
}

export default model
