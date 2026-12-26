import { lowStore } from '../regional/newSquareSheds'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w137027727',
  name: 'Garage on Willow Walk',
  partOf: 'w172305442',
  view: [731, -358.2, 730.3, -353.7, 2],
  mass: (k, site) => lowStore(k, site),
}
export default model
