import { manorHouse } from '../regional/jesusLaneCorner'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w104112880',
  name: 'Manor Street House, 47 Jesus Lane',
  partOf: 'w100355797',
  view: [424.6, -451.3, 433.3, -449.4, 5],
  mass: (k, b) => manorHouse(k, b),
}

export default model
