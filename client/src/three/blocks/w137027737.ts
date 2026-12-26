import { fairStreetHouses } from '../regional/fairStreetWest'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w137027737',
  name: '1 to 5 Fair Street',
  view: [803.6, -379.5, 797.5, -387, 3],
  mass: (k, site) => fairStreetHouses(k, site),
}
export default model
