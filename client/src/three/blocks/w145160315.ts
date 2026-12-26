import { orchardLodge } from '../regional/elmHomes'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w145160315',
  name: '16a Orchard Street',
  view: [748.5, -154.2, 757.6, -147.4, 4],
  mass: (k, site) => orchardLodge(k, site),
}
export default model
