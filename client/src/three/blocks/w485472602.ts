import { pairHouse } from '../regional/midsummerPlace'
import { above, stand } from '../regional/parsonageParts'
import { four, long, three } from '../regional/parsonagePlan'
import { pairFloor } from './w485472603'
import type { BuildingDetail } from './types'

export default {
  id: four.id,
  name: '4 Midsummer Place',
  partOf: three.id,
  view: [1053.6, -553.2, 1042.6, -556, 3.4],
  mass: (k, b) => {
    stand(k, four, above(b, pairFloor), () => pairHouse(k, long(four), false))
    return true
  },
} satisfies BuildingDetail
