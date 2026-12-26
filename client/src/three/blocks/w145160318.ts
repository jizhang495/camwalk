import { orchardCourt } from '../regional/elmHomes'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w145160318',
  name: 'Orchard Court',
  view: [799.4, -130.2, 794, -135.7, 3],
  mass: (k, site) => orchardCourt(k, site),
}
export default model
