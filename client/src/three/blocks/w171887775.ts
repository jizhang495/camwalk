import { commonFlats } from '../regional/baileyMews'
import type { BuildingDetail } from './types'

export default {
  id: 'w171887775',
  name: 'Bailey Mews flats above the common',
  partOf: 'w171887771',
  view: [1048.4, -610.7, 1057.5, -600.3, 5],
  mass: (k) => {
    commonFlats(k)
    return true
  },
} satisfies BuildingDetail
