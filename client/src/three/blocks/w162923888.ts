import { tavistockHouse } from './tavistockHouses'
import type { BuildingDetail } from './types'

// A cross-ridge beside the longer terrace. The external wall against the narrow gap is blind.
const shell = { wall: 'brick:#f1c5ac', roof: 'slate:#cdc1b7', eaves: 3.29, roofRise: 2.81 }

export default {
  id: 'w162923888',
  name: 'Cliveden Close end gable by the western terrace',
  partOf: 'w162923944',
  view: [-651.56, -2158.404, -656.649, -2162.085, 2.63],
  ...shell,
  mass: tavistockHouse({
    ...shell,

    frontEdge: 0,
    ridge: 'across',
    front: {
      entry: [1.65, 'enamel:#39504b', 1.37],
      windows: [[-0.98, 0.69, 2.37, 1.53, 3, 'both']],
      boards: [-0.98, 2.37, 2.24, 2.87, '#dcd4c4'],
    },
    right: {
      windows: [
        [-0.48, 1.42, 0.94, 0.75, 1, 'left'],
        [1.91, 1.075, 1.24, 1.1, 2],
      ],
      pipe: -3.53,
    },
    back: {
      windows: [
        [-1.67, 1.05, 1.49, 1.16, 2, 'right'],
        [0.98, 0.14, 2.48, 2.07, 2],
      ],
    },
    left: { pipe: 3.47 },
  }),
} satisfies BuildingDetail
