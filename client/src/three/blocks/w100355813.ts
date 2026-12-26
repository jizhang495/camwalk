import { eastHouse } from '../regional/jesusLaneEast'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w100355813',
  name: '70 Jesus Lane',
  view: [629.7, -425.7, 623.2, -419.6, 5.2],
  mass: (k, b) => eastHouse(k, b),
}

export default model
