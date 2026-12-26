import { parkerTerrace } from '../regional/parkerTerrace'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171463858',
  name: '1 to 6 Parker Street',
  view: [600, -56.5, 593, -65, 3.5],
  mass: (k, site) => parkerTerrace(k, site),
}
export default model
