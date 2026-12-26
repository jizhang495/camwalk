import { clarendonMiddle } from '../regional/clarendonWest'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171887777',
  name: '29 to 34 Clarendon Street',
  view: [712, -92, 700.6, -99.6, 3],
  mass: (k, site) => clarendonMiddle(k, site),
}
export default model
