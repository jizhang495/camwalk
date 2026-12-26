import { mottled, numberTwo, plain } from '../regional/poundHillHouses'
import { poundGround } from '../regional/poundGround'
import type { BuildingDetail } from './types'

// House with a tiled mansard roof. regional/poundHillHouses.ts lists the photographs.
// Its outline takes in the end of the low red roof of No. 4.
const model: BuildingDetail = {
  id: 'w192248561',
  name: '2 Pound Hill',
  view: [-346.43, -811.66, -353.79, -818.46, 3.6],
  wall: mottled,
  roof: plain,
  eaves: 5.8,
  mass(k, site) {
    numberTwo(k, site)
    poundGround(k, 'two')
    return true
  },
}
export default model
