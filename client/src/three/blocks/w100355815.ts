import { eastHouse } from '../regional/jesusLaneEast'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w100355815',
  name: '68 Jesus Lane',
  view: [618.0, -428.2, 611.5, -422.2, 5.2],
  mass: (k, b) => eastHouse(k, b),
}

export default model
