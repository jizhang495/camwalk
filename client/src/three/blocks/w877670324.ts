import { foundationLevel } from '../foundations'
import { townHouse } from '../regional/baileyMews'
import type { BuildingDetail } from './types'

export default {
  id: 'w877670324',
  name: '42 Bailey Mews',
  partOf: 'w171887771',
  view: [1039.4, -509.6, 1030.4, -508.3, 3.5],
  mass: (k, site) => {
    townHouse(k, 3, foundationLevel(site))
    return true
  },
} satisfies BuildingDetail
