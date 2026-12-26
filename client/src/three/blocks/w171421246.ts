import { parksideTall } from '../regional/parksideTall'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w171421246',
  name: '23 to 25 Parkside',
  view: [699.6, 6.9, 710.4, -1.7, 5],
  mass: (k, site) => {
    parksideTall(k, site)
    return true
  },
}
export default model
