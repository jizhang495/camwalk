import { foundationLevel } from '../foundations'
import { townHouse } from '../regional/baileyMews'
import type { BuildingDetail } from './types'

export default {
  id: 'w877670325',
  name: '41 Bailey Mews',
  partOf: 'w171887771',
  view: [1037.9, -514.4, 1028.9, -513.3, 3.5],
  mass: (k, site) => {
    townHouse(k, 4, foundationLevel(site))
    return true
  },
} satisfies BuildingDetail
