import { maidsWest } from '../regional/maidsBrunswick'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171900560',
  name: '39 to 53 Maids Causeway',
  view: [871, -436.4, 884, -444.5, 4.5],
  mass: (k, site) => maidsWest(k, site),
}
export default model
