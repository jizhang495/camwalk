import { orchardRemnant } from '../regional/orchardCottages'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w145160316',
  name: '16 Orchard Street',
  view: [747.3, -157.8, 753.5, -158.4, 3],
  mass: (k, site) => orchardRemnant(k, site),
}
export default model
