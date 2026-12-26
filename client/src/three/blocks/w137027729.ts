import { fairStreetHostel } from '../regional/fairStreetWest'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w137027729',
  name: 'Former Church Army hostel and 18 Willow Walk',
  view: [803.8, -356.8, 798.2, -368, 3.2],
  mass: (k, site) => fairStreetHostel(k, site),
}
export default model
