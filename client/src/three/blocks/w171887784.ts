import { parkingShelter } from '../regional/baileyMews'
import type { BuildingDetail } from './types'

export default {
  id: 'w171887784',
  name: 'Parking shelter, Bailey Mews',
  partOf: 'w171887771',
  view: [1071.0, -562.1, 1061.0, -568.9, 2],
  mass: (k) => {
    parkingShelter(k)
    return true
  },
} satisfies BuildingDetail
