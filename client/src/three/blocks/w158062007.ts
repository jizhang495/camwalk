import { southRow } from '../regional/brunswickGardens'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w158062007',
  name: 'Brunswick Gardens, south row',
  view: [835.5, -508, 842.1, -500, 4.6],
  mass: (k, site) => southRow(k, site),
}
export default model
