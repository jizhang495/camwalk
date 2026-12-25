import { radegundHouse } from '../regional/radegundHouses'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w100355798',
  name: '50 Jesus Lane',
  view: [482.1, -464.4, 479.5, -453.8, 4.2],
  mass: (k, b) => radegundHouse(k, b),
}

export default model
