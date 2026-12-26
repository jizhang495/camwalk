import { freePress } from '../regional/pressInn'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171285867',
  name: 'The Free Press',
  view: [866, -85.5, 872.5, -91.5, 3],
  mass: (k, site) => freePress(k, site),
}
export default model
