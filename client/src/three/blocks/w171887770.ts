import { foundationLevel } from '../foundations'
import { townHouse } from '../regional/baileyMews'
import type { BuildingDetail } from './types'

export default {
  id: 'w171887770',
  name: '40 Bailey Mews',
  partOf: 'w171887771',
  view: [1036.3, -519.6, 1027.3, -518.3, 3.5],
  mass: (k, site) => {
    townHouse(k, 5, foundationLevel(site))
    return true
  },
} satisfies BuildingDetail
