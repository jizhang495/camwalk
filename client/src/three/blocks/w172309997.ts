import { fiftySix } from '../regional/maidsEast'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w172309997',
  name: '56 Maids Causeway',
  view: [916.2, -433.9, 911, -428.5, 3.4],
  mass: (k, site) => fiftySix(k, site),
}
export default model
