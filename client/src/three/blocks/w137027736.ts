import { willowWalk } from '../regional/willowWalk'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w137027736',
  name: '2 to 17 Willow Walk',
  view: [712, -355.3, 725, -359.8, 3],
  mass: (k, site) => willowWalk(k, site),
}
export default model
