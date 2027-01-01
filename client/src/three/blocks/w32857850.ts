import { terminal } from '../regional/places/plans/trumpingtonParkRide'
import { station, aluminium, wall } from '../regional/trumpingtonParkRide'
import type { BuildingDetail } from './types'

export default {
  id: 'w32857850',
  name: 'Trumpington Park & Ride',
  aliases: ['Trumpington Park and Ride'],
  view: [-679.575, 4035.836, -677.886, 4030.127, 1.632],
  wall,
  roof: aluminium,
  eaves: 3.06,
  roofRise: 5.07,
  mass(k) {
    k.at(terminal.origin[0], 0, terminal.origin[1], terminal.yaw, () => station(k))
    return true
  },
} satisfies BuildingDetail
