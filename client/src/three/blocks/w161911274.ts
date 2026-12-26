import { whiteHouse } from '../regional/churchRateWalk'
import type { BuildingDetail } from './types'

// White house on the corner of Malting Lane and Church Rate Walk. The map
// divides it between this outline and w161911279.
const model: BuildingDetail = {
  id: 'w161911274',
  name: 'Malting Lane west house',
  view: [-390.5, 500.5, -396.6, 511.1, 4.4],
  eaves: 8.65,
  roofRise: 1.3,
  mass(k, b) {
    whiteHouse(k, b)
    return true
  },
}
export default model
