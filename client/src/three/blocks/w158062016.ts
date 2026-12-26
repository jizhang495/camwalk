import { northRow } from '../regional/brunswickGardens'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w158062016',
  name: 'Brunswick Gardens, north row',
  view: [834.6, -512, 841.6, -518, 4.6],
  mass: (k, site) => northRow(k, site),
}
export default model
