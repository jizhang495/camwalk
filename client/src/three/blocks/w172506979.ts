import { rustatHalf } from './rustatPairs'
import type { BuildingDetail } from './types'

// Northern end of the longer red brick frontage. Match the eaves of
// w172506960 across the 27 mm difference in foundation level.
// https://www.geograph.org.uk/photo/2283525
export default {
  id: 'w172506979',
  name: 'Rustat Road north brick gable',
  partOf: 'w172506975',
  view: [1619.073, 1221.144, 1630.308, 1223.864, 3.5],
  ...rustatHalf({
    north: true,
    crossGable: false,
    eaves: 5.58,
    roofRise: 2.41,
    wall: 'brick:#ad7d6e',
    roof: 'slate:#928e8c',
    frame: '#ebe9df',
    paint: '#dddcd6',
    entrance: -1.35,
    backDoor: 1.39,
    front: [
      [-3.57, 1.18, 1.13, 2],
      [2.02, 0.84, 2.79, 3, true],
      [-3.57, 4.07, 1.21, 2],
      [-1.34, 3.97, 0.92, 1],
      [2.02, 3.87, 2.76, 3, true],
    ],
    rear: [
      [-2.24, 0.79, 2.47, 3, true],
      [3.11, 1.08, 1.45, 2],
      [-2.2, 3.95, 2.31, 3],
      [1.16, 4.12, 0.88, 1],
      [3.11, 3.97, 1.46, 2],
    ],
    flank: [
      [-1.46, 1.31, 0.83, 1],
      [0.14, 4.19, 1.22, 2],
    ],
  }),
} satisfies BuildingDetail
