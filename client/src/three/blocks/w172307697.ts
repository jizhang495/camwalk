import { twentyEight } from '../regional/maidsCorner'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w172307697',
  name: '26 and 28 Maids Causeway',
  view: [821.4, -421.5, 818, -415.6, 4],
  mass: (k, site) => twentyEight(k, site),
}
export default model
