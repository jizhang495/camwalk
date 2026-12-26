import { lowBar } from '../regional/brackynFlats'
import { bars } from '../regional/brackynPorches'
import type { BuildingDetail } from './types'

// The lower bar beside Corrie Road: four studio flats behind one small porch.
// Its south end meets the tall bar at the corner porch. The front and that end
// follow the property listing in brackynFlats.ts. The north gable is an estimate.
const flats: BuildingDetail = {
  id: 'w1000934606',
  name: 'Red-brick flats on Corrie Road, two-storey front',
  partOf: 'w1000934605',
  view: [1811.9, 1011, 1819.4, 1011.1, 3],
  wall: 'brick:#ad6049',
  roof: 'slate:#594f49',
  mass(k, b) {
    lowBar(k, b, {
      ...bars.w1000934606,
      deep: 6.14,
      joined: 8,
      paths: [
        [
          [8.2, -1.2],
          [9.3, -1.2],
          [9.3, -4.6],
          [8.2, -4.6],
        ],
      ],
    })
    return true
  },
}
export default flats
