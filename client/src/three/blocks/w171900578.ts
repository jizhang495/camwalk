import { mansardHouse } from '../regional/parsonageMansards'
import { thirtyFive, thirtyThree } from '../regional/parsonagePlan'
import type { BuildingDetail } from './types'

export default {
  id: thirtyThree.id,
  name: '33 Parsonage Street',
  partOf: thirtyFive.id,
  view: [969.3, -565.2, 964, -559.2, 4],
  mass: (k, b) => {
    mansardHouse(k, b)
    return true
  },
} satisfies BuildingDetail
