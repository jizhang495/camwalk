import { foundationLevel } from '../foundations'
import { townHouse } from '../regional/baileyMews'
import type { BuildingDetail } from './types'

export default {
  id: 'w877670323',
  name: '43 Bailey Mews',
  partOf: 'w171887771',
  view: [1040.1, -507.4, 1032.0, -503.3, 3.5],
  mass: (k, site) => {
    townHouse(k, 2, foundationLevel(site))
    return true
  },
} satisfies BuildingDetail
