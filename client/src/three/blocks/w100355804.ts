import { radegundHouse } from '../regional/radegundHouses'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w100355804',
  name: '56 Jesus Lane',
  view: [527.9, -453.2, 525.4, -442.5, 4.2],
  mass: (k, b) => radegundHouse(k, b),
}

export default model
