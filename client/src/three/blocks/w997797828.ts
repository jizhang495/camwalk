import { apartments, eaves, gault } from '../regional/croftGardensParts'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w997797828',
  name: 'Stephen Taylor Court · Building A',
  partOf: 'w997797829',
  view: [-790.6, 809.9, -807.95, 816.85, 4.8],
  wall: gault,
  eaves,
  roofRise: 4.81,
  mass: (k, site) => apartments(k, site, true),
}
export default model
