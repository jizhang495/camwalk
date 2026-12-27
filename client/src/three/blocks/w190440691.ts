import { tavistockHouse } from './tavistockHouses'
import type { BuildingDetail } from './types'

// Align the ridge and gutters with the adjoining w162797844 on its 55 mm higher foundation.
const shell = { wall: 'stock:#fff1d8', roof: 'slate:#d3b9ad', eaves: 5.305, roofRise: 1.8 }

export default {
  id: 'w190440691',
  name: 'Tavistock Road paired roofs near Stratfield Close',
  partOf: 'w162923944',
  view: [-696.779, -2285.826, -698.364, -2293.032, 2.86],
  ...shell,
  mass: tavistockHouse({
    ...shell,

    frontEdge: 0,
    ridge: 'along',
    front: {
      windows: [
        [-1.12, 0.63, 2.87, 1.57, 4, 'both'],
        [-1.14, 3.44, 2.52, 1.39, 3, 'left'],
        [1.77, 3.57, 1.48, 1.26, 2],
      ],
      boards: [-1.12, 2.87, 2.22, 3.38, '#e9e5d8'],
      entry: [1.82, 'enamel:#385267', 1.56],
      pipe: 3.14,
    },
    right: {
      windows: [
        [-1.47, 1.18, 1.07, 0.95, 2, 'right'],
        [1.62, 3.63, 0.76, 1.04, 1],
      ],
    },
    back: {
      windows: [
        [-1.68, 1.02, 1.91, 1.14, 3, 'right'],
        [1.12, 0.14, 2.47, 2.03, 2],
        [-1.73, 3.78, 1.15, 0.96, 2],
        [1.13, 3.43, 2.23, 1.31, 3, 'both'],
      ],
      pipe: -3.06,
    },
    left: null,
  }),
} satisfies BuildingDetail
