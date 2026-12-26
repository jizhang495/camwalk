import { tallHouse } from '../regional/jesusLaneCorner'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w100357135',
  name: '49 Jesus Lane',
  view: [468.2, -467.7, 465.7, -457, 5.4],
  mass: (k, b) => tallHouse(k, b),
}

export default model
