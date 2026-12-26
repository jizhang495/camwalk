import { clarendonVet } from '../regional/clarendonVet'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w145162489',
  name: '28 Clarendon Street',
  view: [728.2, -129.8, 717.7, -118.2, 3.2],
  mass: (k, site) => clarendonVet(k, site),
}
export default model
