import { bowedShops } from '../regional/newnhamShops'
import type { BuildingDetail } from './types'

// Two salons with separate doors to the rooms above. The camera is
// fitted to the view of No. 45 in the Darwin handbook, 2023–24, p.15.
const model: BuildingDetail = {
  id: 'w143469325',
  name: 'Fresh Cut and Lamonica Salon, Newnham Road',
  view: [-290.194, 560.078, -281.24, 565.868, 4.36],
  eaves: 7.46,
  roofRise: 2.44,
  mass(k, b) {
    bowedShops(k, b, 2)
    return true
  },
}
export default model
