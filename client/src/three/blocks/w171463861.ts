import { parkerYard } from '../regional/parkerYard'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171463861',
  name: 'Yard row behind 1 to 6 Parker Street',
  partOf: 'w171463858',
  view: [611, -81.5, 608.6, -77.6, 1.5],
  mass: (k, site) => parkerYard(k, site),
}
export default model
