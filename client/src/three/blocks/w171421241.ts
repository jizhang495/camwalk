import { parksideCorner } from '../regional/parksideFronts'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171421241',
  name: '20 and 21 Parkside',
  view: [667.6, -8.2, 680.3, -16.5, 3],
  mass: (k, site) => {
    parksideCorner(k, site)
    return true
  },
}
export default model
