import { numberFour, pale, redTile } from '../regional/poundHillHouses'
import { poundGround } from '../regional/poundGround'
import type { BuildingDetail } from './types'

// House of the late 20th century by its style, under red pantiles.
// regional/poundHillHouses.ts lists the photographs.
const model: BuildingDetail = {
  id: 'w147984446',
  name: '4 Pound Hill',
  view: [-335.57, -828.8, -343.43, -833.28, 2.8],
  wall: pale,
  roof: redTile,
  eaves: 4.85,
  mass(k, site) {
    numberFour(k, site)
    poundGround(k, 'four')
    return true
  },
}
export default model
