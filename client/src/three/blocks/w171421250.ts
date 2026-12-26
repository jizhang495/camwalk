import { cityRoadRow } from '../regional/cityRoadSouth'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171421250',
  name: '26 to 30 City Road',
  view: [901.5, -123.5, 896.6, -128, 2.8],
  mass: (k, site) => cityRoadRow(k, site),
}
export default model
