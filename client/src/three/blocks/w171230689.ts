import { yardRange } from '../regional/edenWorks'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171230689',
  name: '25 City Road',
  view: [866.2, -117.5, 862.1, -120.3, 2.4],
  mass: (k, site) => yardRange(k, site),
}
export default model
