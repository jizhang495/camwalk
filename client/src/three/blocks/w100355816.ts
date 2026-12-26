import { eastHouse } from '../regional/jesusLaneEast'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w100355816',
  name: '67 Jesus Lane',
  view: [602.4, -431.7, 605.7, -423.5, 5.2],
  mass: (k, b) => eastHouse(k, b),
}

export default model
