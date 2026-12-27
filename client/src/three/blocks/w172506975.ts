import { rustatHalf } from './rustatPairs'
import type { BuildingDetail } from './types'

// Public street view of both pairs. Use the cross-gabled pattern further
// south for this deeper pair. Identification is approximate.
// https://www.geograph.org.uk/photo/2283537
export default {
  id: 'w172506975',
  name: 'Paired gables along Rustat Road',
  view: [1605.6, 1244.5, 1620.959, 1248.013, 3.5],
  ...rustatHalf({
    north: true,
    crossGable: true,
    eaves: 5.71,
    roofRise: 2.5,
    wall: 'stock:#d0bb97',
    roof: 'slate:#878483',
    frame: '#ece9dc',
    paint: '#e0ddd2',
    entrance: 0.82,
    backDoor: 2.67,
    front: [
      [-2.38, 0.88, 2.23, 3],
      [3.05, 1.27, 1.99, 3],
      [-2.38, 3.94, 2.11, 3],
      [0.82, 4.19, 0.93, 2],
      [3.08, 4.13, 1.96, 2, true],
    ],
    rear: [
      [-2.75, 1.05, 1.97, 3],
      [0.18, 0.83, 2.21, 3],
      [-2.95, 4.06, 1.59, 2],
      [-0.57, 4.22, 0.87, 1],
      [2.34, 3.85, 2.27, 3, true],
    ],
    flank: [
      [-1.39, 1.28, 1.25, 2],
      [-1.46, 4.15, 0.86, 1],
    ],
  }),
} satisfies BuildingDetail
