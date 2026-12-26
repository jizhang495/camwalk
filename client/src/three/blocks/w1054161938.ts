import { parksidePediment } from '../regional/parksideFronts'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w1054161938',
  name: '22 Parkside',
  view: [687.2, 2.6, 694.5, -8.9, 4],
  mass: (k, site) => {
    parksidePediment(k, site)
    return true
  },
}
export default model
