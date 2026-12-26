import { radegundHouse } from '../regional/radegundHouses'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w100355808',
  name: '61 Jesus Lane',
  view: [569.7, -440.4, 564.7, -433.1, 4.2],
  mass: (k, b) => radegundHouse(k, b),
}

export default model
