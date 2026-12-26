import { rustatHalf } from './rustatPairs'
import type { BuildingDetail } from './types'

// Outer cross gable nearest Regency Square. Keep the ridge of w172506975
// level over the 19 mm rise to this foundation.
// https://www.geograph.org.uk/photo/2283537
export default {
  id: 'w172506962',
  name: 'Rustat Road south cross gable',
  partOf: 'w172506975',
  view: [1603.2, 1254.7, 1618.809, 1258.012, 3.5],
  ...rustatHalf({
    north: false,
    crossGable: true,
    eaves: 5.691,
    roofRise: 2.5,
    wall: 'stock:#cbb997',
    roof: 'slate:#878483',
    frame: '#efede6',
    paint: '#efece2',
    entrance: -0.82,
    backDoor: -2.83,
    front: [
      [-3.09, 1.3, 2.04, 3],
      [2.37, 0.85, 2.38, 3, true],
      [-3.11, 4.09, 2.02, 2, true],
      [-0.84, 4.16, 0.93, 2],
      [2.37, 3.91, 2.14, 3, true],
    ],
    rear: [
      [-0.04, 1.08, 1.93, 3],
      [2.99, 0.91, 2.08, 3],
      [-2.45, 3.93, 2.24, 3],
      [0.55, 4.08, 1.14, 2],
      [3.01, 3.99, 1.87, 2],
    ],
    flank: [
      [1.47, 1.26, 1.42, 2, true],
      [0.87, 4.13, 0.84, 1],
    ],
  }),
} satisfies BuildingDetail
