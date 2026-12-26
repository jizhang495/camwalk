import { maidsEastRow } from '../regional/maidsBrunswick'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171900569',
  name: '55 to 71 Maids Causeway',
  view: [930, -446.6, 942, -456.4, 4.5],
  mass: (k, site) => maidsEastRow(k, site),
}
export default model
