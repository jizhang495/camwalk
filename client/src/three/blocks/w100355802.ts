import { radegundHouse } from '../regional/radegundHouses'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w100355802',
  name: '54 Jesus Lane',
  view: [512.7, -456.9, 510.0, -446.2, 4.2],
  mass: (k, b) => radegundHouse(k, b),
}

export default model
