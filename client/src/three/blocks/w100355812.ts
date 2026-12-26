import { eastHouse } from '../regional/jesusLaneEast'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w100355812',
  name: '71 Jesus Lane',
  view: [625.8, -426.5, 629.1, -418.3, 5.2],
  mass: (k, b) => eastHouse(k, b),
}

export default model
