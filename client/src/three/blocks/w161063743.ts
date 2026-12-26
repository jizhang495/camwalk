import { jesusEastHouse } from '../regional/jesusEastHouse'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w161063743',
  name: 'East House',
  view: [534.5, -514, 543, -523, 4.2],
  mass: (k, site) => jesusEastHouse(k, site),
}
export default model
