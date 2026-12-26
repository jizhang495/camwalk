import { thirtyThree } from '../regional/maidsNorth'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w172310006',
  name: '33 Maids Causeway',
  view: [840, -433.4, 836, -440.4, 3.4],
  mass: (k, site) => thirtyThree(k, site),
}
export default model
