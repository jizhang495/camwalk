import { eastRow } from '../regional/brunswickGardens'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w158062008',
  name: 'Brunswick Gardens, east row',
  view: [853, -510.5, 863, -511.5, 4],
  mass: (k, site) => eastRow(k, site),
}
export default model
