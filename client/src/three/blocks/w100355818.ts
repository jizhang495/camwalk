import { eastHouse } from '../regional/jesusLaneEast'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w100355818',
  name: '65 Jesus Lane',
  view: [590.6, -434.3, 593.9, -426.1, 5.2],
  mass: (k, b) => eastHouse(k, b),
}

export default model
