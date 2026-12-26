import { cricketers } from '../regional/cricketersInn'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171421239',
  name: 'The Cricketers',
  view: [829, -112, 833.5, -106.5, 3],
  mass: (k, site) => cricketers(k, site),
}
export default model
