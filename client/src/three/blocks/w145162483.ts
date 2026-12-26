import { clarendonEarl } from '../regional/clarendonEarl'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w145162483',
  name: '25 to 37 Earl Street',
  view: [701, -141.5, 692, -139.2, 3],
  mass: (k, site) => clarendonEarl(k, site),
}
export default model
