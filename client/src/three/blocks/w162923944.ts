import { tavistockHouse } from './tavistockHouses'
import type { BuildingDetail } from './types'

// At 1 m resolution the shallow pitch resolves across successive sections, despite the flat median in the catalogue.
const shell = { wall: 'stock:#ffeedc', roof: 'slate:#bcaea2', eaves: 5.34, roofRise: 1.01 }

export default {
  id: 'w162923944',
  name: 'Tavistock Road gables opposite Fontwell Avenue',
  view: [-652.884, -2194.267, -657.184, -2188.001, 2.79],
  ...shell,
  mass: tavistockHouse({
    ...shell,

    frontEdge: 1,
    ridge: 'across',
    front: {
      entry: [1.82, 'enamel:#753f34', 1.48],
      windows: [
        [-1.03, 0.74, 2.93, 1.46, 4, 'both'],
        [-1.02, 3.39, 2.86, 1.43, 4],
        [1.79, 3.54, 1.39, 1.28, 2, 'right'],
      ],
      boards: [-1.03, 2.94, 2.21, 3.32, '#746554'],
    },
    right: {
      pipe: 4.31,
      windows: [
        [-2.09, 2.11, 0.81, 1.84, 1],
        [2.15, 1.13, 1.56, 1.09, 2, 'left'],
      ],
    },
    back: {
      windows: [
        [-1.66, 1.04, 1.76, 1.19, 3, 'left'],
        [1.12, 0.16, 2.79, 2.07, 3],
        [-1.58, 3.54, 1.65, 1.27, 2, 'left'],
        [1.13, 3.49, 2.22, 1.32, 3],
      ],
      boards: [1.12, 2.78, 2.25, 3.42, '#e2dbcd'],
    },
    left: {
      pipe: 4.61,
      windows: [
        [-1.21, 1.34, 1.03, 0.85, 2],
        [0.64, 3.93, 1.12, 0.83, 2, 'right'],
      ],
    },
  }),
} satisfies BuildingDetail
