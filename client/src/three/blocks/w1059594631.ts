import { lowStore } from '../regional/newSquareSheds'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w1059594631',
  name: 'Garages on Willow Walk',
  partOf: 'w172305442',
  view: [720.6, -356.6, 719.7, -352.7, 2.2],
  mass: (k, site) => lowStore(k, site),
}
export default model
