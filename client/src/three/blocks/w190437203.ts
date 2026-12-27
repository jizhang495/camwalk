import { tavistockHouse } from './tavistockHouses'
import type { BuildingDetail } from './types'

// Shared ridge with w162923902. The side entry is an estimate facing the long public approach.
const shell = { wall: 'stock:#ffead1', roof: 'slate:#c7ad9e', eaves: 5.36, roofRise: 1.414 }

export default {
  id: 'w190437203',
  name: 'Cliveden Close return of the Tavistock Road gable',
  partOf: 'w162923944',
  view: [-639.094, -2168.32, -648.049, -2174.534, 2.58],
  ...shell,
  mass: tavistockHouse({
    ...shell,

    frontEdge: 1,
    ridge: 'right',
    front: {
      windows: [
        [-0.14, 0.746, 2.83, 1.528, 4, 'both'],
        [-0.14, 3.513, 2.83, 1.4, 4, 'left'],
      ],
      boards: [-0.14, 2.84, 2.294, 3.439, '#e5e0d6'],
    },
    right: null,
    back: {
      windows: [
        [0.83, 3.91, 1.36, 0.99, 2, 'left'],
        [-1.04, 3.57, 1.41, 1.33, 2],
      ],
    },
    left: {
      entry: [1.69, 'enamel:#364858', 1.57],
      windows: [
        [-2.54, 1.074, 1.78, 1.16, 3, 'right'],
        [-2.54, 3.62, 1.78, 1.29, 3],
        [0.05, 2.52, 0.76, 1.69, 1],
        [2.68, 3.92, 0.91, 0.99, 1, 'left'],
      ],
      pipe: 4.24,
    },
    extension: {
      back: { windows: [[-0.19, 0.162, 2.89, 2.1, 3]], pipe: 1.86 },
      side: { windows: [[0.05, 0.83, 1.99, 1.43, 3, 'both']] },
    },
  }),
} satisfies BuildingDetail
