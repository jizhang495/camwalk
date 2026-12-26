import { fiftyFour } from '../regional/maidsEast'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w172309998',
  name: '54 Maids Causeway',
  view: [909.6, -432.4, 904.6, -427.2, 3.2],
  mass: (k, site) => fiftyFour(k, site),
}
export default model
