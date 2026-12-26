import { pairHouse } from '../regional/midsummerPlace'
import { above, stand } from '../regional/parsonageParts'
import { long, three } from '../regional/parsonagePlan'
import type { BuildingDetail } from './types'

/** Nos. 3 and 4 share one floor level, over the Cam. */
export const pairFloor = 4.6
export default {
  id: three.id,
  name: '3 and 4 Midsummer Place',
  view: [1052.6, -566, 1041, -561.4, 3.4],
  mass: (k, b) => {
    stand(k, three, above(b, pairFloor), () => pairHouse(k, long(three), true))
    return true
  },
} satisfies BuildingDetail
