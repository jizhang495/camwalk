import { thirteen } from '../regional/fairStreetPair'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171900529',
  name: '13 Fair Street',
  view: [799.9, -385.6, 805.7, -389.2, 2.8],
  mass: (k, site) => thirteen(k, site),
}
export default model
