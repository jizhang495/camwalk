import { parkLodge } from '../regional/parkLodge'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w161131064',
  name: 'Park Lodge, Emmanuel College',
  view: [676, -2, 659.6, -8.1, 4.5],
  mass: (k, site) => parkLodge(k, site),
}
export default model
