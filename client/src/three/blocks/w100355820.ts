import { cornerHouse } from '../regional/jesusLaneEastCorner'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w100355820',
  name: '72 Jesus Lane',
  view: [649.1, -423.3, 637.0, -416.5, 5.8],
  mass: (k, b) => cornerHouse(k, b),
}

export default model
