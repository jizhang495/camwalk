import { fourteenFair } from '../regional/fairStreetPair'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w408936770',
  name: '14 Fair Street',
  view: [799.7, -396.6, 805.4, -393.2, 2.8],
  mass: (k, site) => fourteenFair(k, site),
}
export default model
