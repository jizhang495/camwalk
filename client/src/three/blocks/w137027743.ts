import { coachHouse } from '../regional/willowWalkNew'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w137027743',
  name: 'Coach house behind Willow Walk',
  view: [687.5, -375.2, 684, -375.9, 2],
  mass: (k, site) => coachHouse(k, site),
}
export default model
