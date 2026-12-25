import { tallWing } from '../regional/jesusLaneCorner'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w100357131',
  name: 'West Wing, 49 Jesus Lane',
  partOf: 'w100357135',
  view: [457.6, -468.4, 457.2, -455.2, 5.2],
  mass: (k, b) => tallWing(k, b),
}

export default model
