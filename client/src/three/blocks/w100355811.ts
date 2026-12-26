import { eastHouse } from '../regional/jesusLaneEast'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w100355811',
  name: '64 Jesus Lane',
  view: [594.6, -433.4, 588.1, -427.4, 5.2],
  mass: (k, b) => eastHouse(k, b),
}

export default model
