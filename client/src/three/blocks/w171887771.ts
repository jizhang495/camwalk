import { northFlats } from '../regional/baileyMews'
import type { BuildingDetail } from './types'

export default {
  id: 'w171887771',
  name: 'Bailey Mews',
  view: [1048.5, -519.3, 1039.8, -529.0, 4.5],
  mass: (k) => {
    northFlats(k)
    return true
  },
} satisfies BuildingDetail
