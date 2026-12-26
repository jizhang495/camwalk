import { infillHouse } from '../regional/willowWalkNew'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w172306876',
  name: '1B Willow Walk',
  partOf: 'w137027733',
  view: [688.2, -353.3, 690.2, -357.5, 3],
  mass: (k, site) => infillHouse(k, site),
}
export default model
