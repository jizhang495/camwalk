import { clarendonStudio } from '../regional/clarendonStudio'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171463864',
  name: '1a Clarendon Street',
  view: [690.5, -41.5, 698.9, -48.2, 2.4],
  mass: (k, site) => clarendonStudio(k, site),
}
export default model
