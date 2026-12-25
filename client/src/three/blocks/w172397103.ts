import { earlStreetNorth } from '../regional/earlStreetNorth'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w172397103',
  name: '2 to 30 Earl Street',
  view: [639, -169.2, 646, -171.7, 4],
  mass: (k, site) => earlStreetNorth(k, site),
}
export default model
