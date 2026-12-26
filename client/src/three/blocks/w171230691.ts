import { yardBlock } from '../regional/edenWorks'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171230691',
  name: 'The building behind 25 City Road',
  view: [864.6, -126, 867.3, -129.9, 2.4],
  mass: (k, site) => yardBlock(k, site),
}
export default model
