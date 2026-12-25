import { lowBar } from '../regional/brackynFlats'
import { east } from '../regional/brackynPorches'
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
      group: east,
      front: [
        [12.5, -6.38],
        [12.5, 7.68],
      ],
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
      shrubs: [
        [4.3, -0.6, 0.9, '#6f8a52'],
        [5.6, -0.5, 0.55, '#7d8f6a'],
        [9.4, -0.5, 0.5],
        [12.4, -0.8, 1.15, '#5f8247'],
        [13.4, -0.7, 0.8, '#6d8b4a'],
      ],
    })
    return true
  },
}
export default flats
