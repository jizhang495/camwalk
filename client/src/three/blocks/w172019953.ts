import { cityRoadC } from '../regional/cityRoadSouth'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w172019953',
  name: '25c City Road',
  view: [896.2, -114.1, 891, -117.1, 2.8],
  mass: (k, site) => cityRoadC(k, site),
}
export default model
