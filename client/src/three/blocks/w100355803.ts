import { radegundHouse } from '../regional/radegundHouses'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w100355803',
  name: '55 Jesus Lane',
  view: [520.4, -455.0, 517.7, -444.4, 4.2],
  mass: (k, b) => radegundHouse(k, b),
}

export default model
