import { orchardLodge } from '../regional/elmHomes'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w145160315',
  name: '16a Orchard Street',
  view: [741.9, -158.5, 760, -146, 4],
  mass: (k, site) => orchardLodge(k, site),
}
export default model
