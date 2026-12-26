import { brunswickWalk } from '../regional/brunswickWalk'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w158062015',
  name: '1 to 10 Brunswick Walk',
  view: [809.6, -526, 818.9, -526.5, 3.4],
  mass: (k, site) => brunswickWalk(k, site),
}
export default model
