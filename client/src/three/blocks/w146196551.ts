import { bricks, cornerShop, slates } from '../regional/poundHillShop'
import { poundGround } from '../regional/poundGround'
import type { BuildingDetail } from './types'

// Shop on the corner of Pound Hill and St Peter's Street, late Victorian by its style.
// regional/poundHillShop.ts lists the photographs.
const model: BuildingDetail = {
  id: 'w146196551',
  name: 'Eve Waldron Design, 6 Pound Hill',
  aliases: ['6 Pound Hill'],
  view: [-320.03, -853.98, -317.3, -844.85, 2.6],
  wall: bricks,
  roof: slates,
  eaves: 5.5,
  mass(k, site) {
    cornerShop(k, site)
    poundGround(k, 'shop')
    return true
  },
}
export default model
