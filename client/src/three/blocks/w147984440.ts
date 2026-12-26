import { buff, numberOne, slates } from '../regional/poundHillHouses'
import { doorway, poundGround } from '../regional/poundGround'
import type { BuildingDetail } from './types'

// House at the corner of Haymarket Road. regional/poundHillHouses.ts lists the photographs.
const model: BuildingDetail = {
  id: 'w147984440',
  name: '1 Pound Hill',
  view: [-353.27, -804.05, -358.19, -813.06, 3.2],
  wall: buff,
  roof: slates,
  eaves: 5.95,
  mass(k, site) {
    numberOne(k, site)
    poundGround(k, 'one')
    doorway(k)
    return true
  },
}
export default model
