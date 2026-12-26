import { bricks, shopWing, slates } from '../regional/poundHillShop'
import type { BuildingDetail } from './types'

// House beside the corner shop. Its edge appears in the photographs that
// regional/poundHillShop.ts lists. The openings are an estimate.
const model: BuildingDetail = {
  id: 'w146196548',
  name: '8 Pound Hill',
  view: [-330.94, -837.52, -323.24, -833.92, 3],
  wall: bricks,
  roof: slates,
  eaves: 6.15,
  mass(k, site) {
    shopWing(k, site)
    return true
  },
}
export default model
