import { radegundHouse } from '../regional/radegundHouses'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w100355806',
  name: '58 Jesus Lane',
  view: [543.3, -449.4, 540.6, -438.8, 4.2],
  mass: (k, b) => radegundHouse(k, b),
}

export default model
