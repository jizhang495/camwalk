import { bethShalom } from '../regional/aucklandRoad'
import type { BuildingDetail } from './types'

export default {
  id: 'w171887755',
  name: 'Beth Shalom Reform Synagogue',
  view: [1086.0, -557.5, 1097.8, -559.8, 3.5],
  mass: (k) => {
    bethShalom(k)
    return true
  },
} satisfies BuildingDetail
