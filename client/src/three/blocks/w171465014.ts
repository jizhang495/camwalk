import { seventeen } from '../regional/cricketersInn'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171465014',
  name: '17 Melbourne Place',
  view: [822.5, -98, 828, -94, 3],
  mass: (k, site) => seventeen(k, site),
}
export default model
