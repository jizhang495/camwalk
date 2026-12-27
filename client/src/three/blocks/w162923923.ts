import { tavistockHouse } from './tavistockHouses'
import type { BuildingDetail } from './types'

// The long axis follows the shallow crest in TL4060, as at the adjacent w162923951.
const shell = { wall: 'brick:#f2d3c0', roof: 'slate:#c9b5a7', eaves: 5.38, roofRise: 1.02 }

export default {
  id: 'w162923923',
  name: 'West gable on Tavistock Road by Fontwell Avenue',
  partOf: 'w162923944',
  view: [-661.531, -2198.089, -665.434, -2192.35, 2.78],
  ...shell,
  mass: tavistockHouse({
    ...shell,

    frontEdge: 1,
    ridge: 'across',
    front: {
      entry: [-1.7, 'enamel:#304d4c', 1.46],
      windows: [
        [0.98, 0.62, 2.83, 1.6, 3, 'right'],
        [-1.69, 3.46, 1.43, 1.37, 2, 'left'],
        [0.98, 3.46, 2.4, 1.37, 3],
      ],
      boards: [0.98, 2.81, 2.22, 3.4, '#ddd7c4'],
    },
    right: {
      pipe: 4.12,
      windows: [
        [-0.35, 1.36, 0.88, 0.82, 1, 'left'],
        [0.81, 3.95, 1.06, 0.87, 2],
      ],
    },
    back: {
      windows: [
        [-1.28, 0.145, 2.47, 2.07, 2],
        [1.62, 1.02, 1.74, 1.2, 2, 'left'],
        [-1.1, 3.49, 2.32, 1.33, 3, 'both'],
        [1.62, 3.49, 1.64, 1.33, 2],
      ],
    },
    left: {
      pipe: 4.06,
      windows: [
        [-2.45, 1.06, 1.29, 1.13, 2, 'right'],
        [1.62, 2.35, 0.77, 1.61, 1],
      ],
    },
  }),
} satisfies BuildingDetail
