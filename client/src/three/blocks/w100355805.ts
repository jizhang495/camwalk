import { radegundHouse } from '../regional/radegundHouses'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w100355805',
  name: '57 Jesus Lane',
  view: [535.7, -451.3, 533.0, -440.6, 4.2],
  mass: (k, b) => radegundHouse(k, b),
}

export default model
