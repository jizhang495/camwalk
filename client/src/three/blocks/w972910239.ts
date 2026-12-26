import { maidsRow } from '../regional/maidsRow'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w972910239',
  name: '32 to 50 Maids Causeway',
  view: [838, -422.8, 857, -416.1, 5],
  mass: (k, site) => maidsRow(k, site),
}
export default model
