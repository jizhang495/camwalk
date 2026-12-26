import { freePress } from '../regional/pressInn'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171285867',
  name: 'The Free Press',
  view: [867, -83.5, 874.6, -86.6, 2.8],
  mass: (k, site) => freePress(k, site),
}
export default model
