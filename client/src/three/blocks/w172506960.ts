import { rustatHalf } from './rustatPairs'
import type { BuildingDetail } from './types'

// The small outer light and upper return are visible looking north-east.
// https://www.geograph.org.uk/photo/2283525
export default {
  id: 'w172506960',
  name: 'Rustat Road red brick return',
  partOf: 'w172506975',
  view: [1616.773, 1230.644, 1628.008, 1233.364, 3.5],
  ...rustatHalf({
    north: false,
    crossGable: false,
    eaves: 5.607,
    roofRise: 2.41,
    wall: 'brick:#a97769',
    roof: 'slate:#928e8c',
    frame: '#e8e6dc',
    paint: '#ede9df',
    entrance: 1.39,
    backDoor: -0.83,
    front: [
      [-2.06, 0.88, 2.73, 3, true],
      [3.53, 1.2, 1.16, 2],
      [-2.06, 3.91, 2.69, 3],
      [1.36, 3.99, 0.99, 1],
      [3.53, 4.11, 1.23, 2],
    ],
    rear: [
      [-2.64, 1.08, 1.66, 2],
      [2.26, 0.8, 2.72, 3],
      [-2.71, 3.98, 1.63, 2],
      [-0.57, 4.15, 0.93, 1],
      [2.16, 3.95, 2.14, 3],
    ],
    flank: [
      [1.4, 1.28, 0.88, 1],
      [0.28, 4.06, 1.19, 2],
    ],
  }),
} satisfies BuildingDetail
