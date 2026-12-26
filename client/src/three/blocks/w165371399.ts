import { scanOf } from '../regional/tramYardParts'
import { guestBrick, guestEaves, warkworthHouse } from '../regional/warkworthHouse'
import type { BuildingDetail } from './types'

const model: BuildingDetail = {
  id: 'w165371399',
  name: 'Warkworth House',
  view: [902.4, -7.6, 893.6, -12, 4.2],
  wall: scanOf(guestBrick),
  roof: scanOf('slates:#73767b'),
  eaves: guestEaves,
  mass: (k, site) => warkworthHouse(k, site),
}
export default model
