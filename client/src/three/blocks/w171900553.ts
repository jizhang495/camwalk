import { cornerHouse } from '../regional/parsonageMansards'
import { thirtyFive } from '../regional/parsonagePlan'
import type { BuildingDetail } from './types'

export default {
  id: thirtyFive.id,
  name: '33 and 35 Parsonage Street',
  view: [969.8, -571.6, 960.4, -563.4, 4],
  mass: (k, b) => {
    cornerHouse(k, b)
    return true
  },
} satisfies BuildingDetail
