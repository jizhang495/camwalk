import { cornerPair } from '../regional/jesusLaneCorner'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w100355797',
  name: '47 Jesus Lane',
  view: [433.5, -474, 440.2, -463.6, 4.2],
  mass: (k, b) => cornerPair(k, b),
}

export default model
