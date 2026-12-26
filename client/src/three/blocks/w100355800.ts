import { radegundHouse } from '../regional/radegundHouses'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w100355800',
  name: '52 Jesus Lane',
  view: [497.3, -460.7, 494.8, -450.0, 4.2],
  mass: (k, b) => radegundHouse(k, b),
}

export default model
