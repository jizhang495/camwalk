import { inn } from '../regional/places/plans/soleDuck'
import { restaurant, wall, tiles } from '../regional/soleDuck'
import type { BuildingDetail } from './types'

export default {
  id: 'w178831293',
  name: 'Sole & Duck',
  view: [-317.383, 3041.014, -322.729, 3027.266, 1.641],
  wall,
  roof: tiles,
  eaves: 4.874,
  roofRise: 3.521,
  mass(k) {
    k.at(inn.origin[0], 0, inn.origin[1], inn.yaw, () => restaurant(k))
    return true
  },
} satisfies BuildingDetail
