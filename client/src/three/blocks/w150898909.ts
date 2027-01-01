import { agency, tiles, wall } from '../regional/cookeCurtis'
import { street } from '../regional/places/plans/sloaneCourt'
import type { BuildingDetail } from './types'

export default {
  id: 'w150898909',
  name: 'Cooke Curtis & Co',
  view: [-333.352, 3273.504, -335.96, 3271.67, 1.63],
  wall,
  roof: tiles,
  eaves: 5.695,
  roofRise: 3.345,
  mass(k) {
    k.at(street.origin[0], 0, street.origin[1], street.yaw, () => agency(k))
    return true
  },
} satisfies BuildingDetail
