import { lowBar } from '../regional/brackynFlats'
import { east } from '../regional/brackynPorches'
import type { BuildingDetail } from './types'

// The lower bar on the west side of the Brackyn Road group. It has the front of
// w1000934614 turned to the footpath. An older listing shows its south end and
// the corner porch beside it. The north gable is an estimate.
const flats: BuildingDetail = {
  id: 'w1000934612',
  name: 'Brackyn Road flats, two-storey range by the footpath',
  partOf: 'w1000934611',
  view: [1846.6, 1040.3, 1855.8, 1044.1, 3],
  wall: 'brick:#ad6049',
  roof: 'slate:#594f49',
  mass(k, b) {
    lowBar(k, b, {
      group: east,
      front: [
        [-5.83, 40.07],
        [-5.83, 26.45],
      ],
      deep: 5.98,
      joined: 7.84,
      paths: [
        [
          [6.62, -1.2],
          [7.72, -1.2],
          [7.72, -6.2],
          [5.4, -6.2],
          [5.4, -5.1],
          [6.62, -5.1],
        ],
      ],
      shrubs: [
        [4.9, -0.6, 0.7],
        [12.9, -0.75, 0.9, '#7b8a58'],
      ],
    })
    return true
  },
}
export default flats
