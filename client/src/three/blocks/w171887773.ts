import { cornerFlats } from '../regional/baileyMews'
import type { BuildingDetail } from './types'

export default {
  id: 'w171887773',
  name: 'Bailey Mews flats on Auckland Road',
  partOf: 'w171887771',
  view: [1084.9, -532.9, 1079.1, -544.6, 4.5],
  mass: (k) => {
    cornerFlats(k)
    return true
  },
} satisfies BuildingDetail
