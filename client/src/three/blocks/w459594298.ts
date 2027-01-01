import { barn } from '../regional/places/plans/wildlifeTrustOffice'
import { office, boards, roof } from '../regional/wildlifeTrustOffice'
import type { BuildingDetail } from './types'

export default {
  id: 'w459594298',
  name: 'Wildlife Trust Office',
  aliases: ['Trumpington Meadows Wildlife Trust'],
  view: [-799.409, 3422.065, -805.606, 3416.507, 1.592],
  wall: boards,
  roof,
  eaves: 3.784,
  roofRise: 2.69,
  mass(k) {
    k.at(barn.origin[0], 0, barn.origin[1], barn.yaw, () => office(k))
    return true
  },
} satisfies BuildingDetail
