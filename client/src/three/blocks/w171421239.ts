import { cricketers } from '../regional/cricketersInn'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171421239',
  name: 'The Cricketers',
  view: [829.5, -114.5, 825.8, -109.4, 2.8],
  mass: (k, site) => cricketers(k, site),
}
export default model
