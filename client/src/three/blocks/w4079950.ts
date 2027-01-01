import { warehouse, cladding, roof } from '../regional/johnLewisDepot'
import { depot } from '../regional/places/plans/johnLewisDepot'
import type { BuildingDetail } from './types'

export default {
  id: 'w4079950',
  name: 'John Lewis Distribution Centre',
  aliases: ['John Lewis Delivery Hub', 'John Lewis Customer Collections'],
  view: [-654.82, 3881.076, -655.052, 3870.872, 1.612],
  wall: cladding,
  roof,
  eaves: 7.945,
  roofRise: 2.965,
  mass(k) {
    k.at(depot.origin[0], 0, depot.origin[1], depot.yaw, () => warehouse(k))
    return true
  },
} satisfies BuildingDetail
