import { eastHouse } from '../regional/jesusLaneEast'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w100355817',
  name: '66 Jesus Lane',
  view: [606.3, -430.8, 599.8, -424.8, 5.2],
  mass: (k, b) => eastHouse(k, b),
}

export default model
