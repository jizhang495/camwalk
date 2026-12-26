import { fiftyTwo } from '../regional/maidsEast'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171900572',
  name: '52 Maids Causeway',
  view: [903.5, -431.1, 897.5, -426.3, 3.2],
  mass: (k, site) => fiftyTwo(k, site),
}
export default model
