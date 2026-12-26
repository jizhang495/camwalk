import { foundationLevel } from '../foundations'
import { townHouse } from '../regional/baileyMews'
import type { BuildingDetail } from './types'

export default {
  id: 'w877670322',
  name: '44 Bailey Mews',
  partOf: 'w171887771',
  view: [1041.7, -502.4, 1033.6, -498.3, 3.5],
  mass: (k, site) => {
    townHouse(k, 1, foundationLevel(site))
    return true
  },
} satisfies BuildingDetail
