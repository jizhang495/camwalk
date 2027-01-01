import { street } from '../regional/places/plans/sloaneCourt'
import { stoneCross, tiles, wall } from '../regional/stoneCross'
import type { BuildingDetail } from './types'

export default {
  id: 'w150907269',
  name: 'S&W',
  view: [-344.862, 3189.957, -340.428, 3218.601, 1.565],
  wall,
  roof: tiles,
  eaves: 3.337,
  roofRise: 6.745,
  mass(k) {
    k.at(street.origin[0], 0, street.origin[1], street.yaw, () => stoneCross(k))
    return true
  },
} satisfies BuildingDetail
