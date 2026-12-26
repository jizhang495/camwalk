import { fairStreetRow } from '../regional/fairStreetRow'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w137027726',
  name: 'Terrace on Fair Street and Willow Walk',
  view: [806.8, -334, 802, -350, 3],
  mass: (k, site) => fairStreetRow(k, site),
}
export default model
