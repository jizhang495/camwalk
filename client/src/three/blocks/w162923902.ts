import { tavistockHouse } from './tavistockHouses'
import type { BuildingDetail } from './types'

// The two halves meet at 16.366 m above the Cam. Use the continuous crest in the raw DSM where this footprint has no fitted height.
const shell = { wall: 'stock:#ffead1', roof: 'slate:#c7ad9e', eaves: 5.286, roofRise: 1.414 }

export default {
  id: 'w162923902',
  name: 'Tavistock Road corner gable, west slope',
  partOf: 'w162923944',
  view: [-645.715, -2189.269, -650.084, -2183.051, 3.04],
  ...shell,
  mass: tavistockHouse({
    ...shell,

    frontEdge: 1,
    ridge: 'left',
    front: {
      entry: [1.07, 'enamel:#364946', 1.36],
      windows: [
        [-0.87, 0.87, 1.74, 1.33, 2, 'left'],
        [-0.68, 3.439, 2.13, 1.4, 3, 'right'],
        [1.26, 3.82, 0.84, 1.02, 1],
      ],
      boards: [-0.85, 1.87, 2.22, 3.368, '#e5e0d6'],
    },
    right: {
      windows: [
        [-1.66, 1.34, 1.14, 0.86, 2],
        [1.44, 3.9, 1.26, 0.93, 2, 'left'],
      ],
      pipe: 4.17,
    },
    back: { windows: [[-0.23, 3.54, 2.64, 1.29, 3, 'left']] },
    left: null,
    extension: {
      back: { windows: [[0.37, 0.177, 2.59, 2.06, 3]], pipe: -1.97 },
      side: { windows: [[0, 1.067, 1.67, 1.16, 2, 'right']] },
    },
  }),
} satisfies BuildingDetail
