import { radegundHouse } from '../regional/radegundHouses'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w100355801',
  name: '53 Jesus Lane',
  view: [505.1, -458.8, 502.4, -448.1, 4.2],
  mass: (k, b) => radegundHouse(k, b),
}

export default model
