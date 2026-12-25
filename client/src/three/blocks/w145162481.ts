import { orchardStreetRow } from '../regional/orchardStreetRow'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w145162481',
  name: '32 to 41 Orchard Street',
  view: [661.7, -217.4, 663.7, -210.2, 3],
  mass: (k, site) => orchardStreetRow(k, site),
}
export default model
