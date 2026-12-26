import { cornerPair } from '../regional/jesusLaneCorner'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w100355823',
  name: '48 Jesus Lane',
  view: [451.3, -472.7, 448.6, -462, 4.2],
  mass: (k, b) => cornerPair(k, b),
}

export default model
