import { infillHouse } from '../regional/willowWalkNew'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w137027733',
  name: '1A Willow Walk',
  view: [684.5, -353, 686.3, -357.15, 3],
  mass: (k, site) => infillHouse(k, site),
}
export default model
