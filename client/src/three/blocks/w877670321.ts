import { foundationLevel } from '../foundations'
import { townHouse } from '../regional/baileyMews'
import type { BuildingDetail } from './types'

export default {
  id: 'w877670321',
  name: '45 Bailey Mews',
  partOf: 'w171887771',
  view: [1043.3, -497.4, 1035.2, -493.3, 3.5],
  mass: (k, site) => {
    townHouse(k, 0, foundationLevel(site))
    return true
  },
} satisfies BuildingDetail
