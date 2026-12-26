import { clarendonEast } from '../regional/clarendonEast'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w172298669',
  name: '1 to 19 Clarendon Street',
  view: [720.3, -119, 729.7, -118.6, 4],
  mass: (k, site) => clarendonEast(k, site),
}
export default model
