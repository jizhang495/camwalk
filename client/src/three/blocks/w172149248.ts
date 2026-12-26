import { gabledHouse } from '../regional/parsonageGables'
import { twentyThree } from '../regional/parsonagePlan'
import type { BuildingDetail } from './types'

export default {
  id: twentyThree.id,
  name: '23 and 25 Parsonage Street',
  view: [981.8, -523.5, 970.6, -532.8, 5.6],
  mass: (k, b) => {
    gabledHouse(k, b, true)
    return true
  },
} satisfies BuildingDetail
