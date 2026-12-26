import { clarendonNorthRow } from '../regional/clarendonWest'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171887781',
  name: '23 to 27 Clarendon Street',
  view: [733.2, -131.5, 729.9, -140.9, 3],
  mass: (k, site) => clarendonNorthRow(k, site),
}
export default model
