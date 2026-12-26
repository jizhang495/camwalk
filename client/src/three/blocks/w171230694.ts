import { cornerShop } from '../regional/prospectRow'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171230694',
  name: '1 Prospect Row',
  view: [824, -113, 829.5, -119, 2.6],
  mass: (k, site) => cornerShop(k, site),
}
export default model
