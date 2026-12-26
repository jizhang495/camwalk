import { sixty } from '../regional/maidsEast'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171900576',
  name: '58 to 62 Maids Causeway',
  view: [929.4, -436.7, 922, -430.6, 5],
  mass: (k, site) => sixty(k, site),
}
export default model
