import { tavistockHouse } from './tavistockHouses'
import type { BuildingDetail } from './types'

// The adjacent w190437201 sets the continuous eave and ridge over a 23 mm lower foundation.
const shell = { wall: 'stock:#fff1d5', roof: 'slate:#cdb8ae', eaves: 3.927, roofRise: 3.55 }

export default {
  id: 'w162923905',
  name: 'Dormer pair across Cliveden Close on Tavistock Road',
  partOf: 'w162923944',
  view: [-618.5, -2169.475, -621.983, -2164.25, 3.08],
  ...shell,
  mass: tavistockHouse({
    ...shell,

    frontEdge: 1,
    ridge: 'along',
    dormer: true,
    front: {
      entry: [1.98, 'enamel:#684741', 1.54],
      windows: [[-1.03, 0.675, 2.86, 1.535, 4, 'both']],
      pipe: 3.08,
    },
    right: {
      windows: [
        [-0.85, 1.23, 0.86, 0.92, 1, 'left'],
        [2.39, 0.99, 1.28, 1.16, 2],
      ],
    },
    back: {
      windows: [
        [-1.72, 1.03, 1.84, 1.19, 3, 'right'],
        [1.09, 0.15, 2.74, 2.07, 3],
      ],
      pipe: -3.06,
    },
    left: null,
  }),
} satisfies BuildingDetail
