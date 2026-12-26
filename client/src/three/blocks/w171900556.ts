import { gabledHouse } from '../regional/parsonageGables'
import { twentyFive, twentyThree } from '../regional/parsonagePlan'
import type { BuildingDetail } from './types'

export default {
  id: twentyFive.id,
  name: '25 Parsonage Street',
  partOf: twentyThree.id,
  view: [976.6, -546.5, 968.8, -538, 5.2],
  mass: (k, b) => {
    gabledHouse(k, b, false)
    return true
  },
} satisfies BuildingDetail
