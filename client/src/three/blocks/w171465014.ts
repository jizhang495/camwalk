import { seventeen } from '../regional/cricketersInn'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171465014',
  name: '17 Melbourne Place',
  view: [811.9, -96.3, 811.2, -86.5, 2.8],
  mass: (k, site) => seventeen(k, site),
}
export default model
