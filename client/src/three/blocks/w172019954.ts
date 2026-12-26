import { cityRoadA } from '../regional/cityRoadSouth'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w172019954',
  name: '25a City Road',
  view: [892, -106.5, 887.3, -110.8, 2.8],
  mass: (k, site) => cityRoadA(k, site),
}
export default model
