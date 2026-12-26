import { lowStore } from '../regional/newSquareSheds'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w161063771',
  name: 'Store beside Jesus Lane',
  partOf: 'w161063743',
  view: [551.3, -450.5, 556, -452, 2],
  mass: (k, site) => lowStore(k, site),
}
export default model
