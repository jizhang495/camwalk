import { radegundHouse } from '../regional/radegundHouses'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w100355799',
  name: '51 Jesus Lane',
  view: [489.8, -462.5, 487.1, -451.9, 4.2],
  mass: (k, b) => radegundHouse(k, b),
}

export default model
