import { cityRoadB } from '../regional/cityRoadSouth'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w172019941',
  name: '25b City Road',
  view: [894.5, -110.6, 889.1, -113.8, 2.8],
  mass: (k, site) => cityRoadB(k, site),
}
export default model
