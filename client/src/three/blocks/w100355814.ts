import { eastHouse } from '../regional/jesusLaneEast'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w100355814',
  name: '69 Jesus Lane',
  view: [614.1, -429.1, 617.4, -420.9, 5.2],
  mass: (k, b) => eastHouse(k, b),
}

export default model
