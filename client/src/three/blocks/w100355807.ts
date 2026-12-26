import { radegundHouse } from '../regional/radegundHouses'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w100355807',
  name: '59 Jesus Lane',
  view: [553.3, -444.5, 548.4, -437.1, 4.2],
  mass: (k, b) => radegundHouse(k, b),
}

export default model
