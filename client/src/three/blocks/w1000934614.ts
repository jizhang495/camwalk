import { lowBar } from '../regional/brackynFlats'
import { bars } from '../regional/brackynPorches'
import type { BuildingDetail } from './types'

// The lower bar beside Brackyn Road. Its front is on two property listings,
// with the lawn, the shrubs and the path. See brackynFlats.ts.
const flats: BuildingDetail = {
  id: 'w1000934614',
  name: 'Brackyn Road flats, two-storey range by the road',
  partOf: 'w1000934611',
  view: [1876.6, 1081.4, 1866.9, 1079.5, 3],
  wall: 'brick:#ad6049',
  roof: 'slate:#594f49',
  mass(k, b) {
    lowBar(k, b, {
      ...bars.w1000934614,
      deep: 6.05,
      joined: 6.38,
      paths: [
        [
          [7.06, -1.2],
          [8.16, -1.2],
          [8.16, -7],
          [7.06, -7],
        ],
      ],
    })
    return true
  },
}
export default flats
