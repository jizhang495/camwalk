import type { BuildingDetail } from './types'
import { bridgePair, grey } from './girtonHouses'

// Carter Jonas and BTG Eddisons, August 2026, pp. 5 and 8. Two rear
// gables in pale brick below slate, with several pairs of red chimney pots.
// https://www.carterjonas.co.uk/commercial-property/to-rent/cambridge/20018307
const wall = 'stock:#ffebc4',
  eaves = 5.22
export default {
  id: 'w486142393',
  name: 'Girton Road, bridge approach',
  view: [-2160.4, -3140.4, -2151.542, -3142.966, 2.8],
  wall,
  roof: grey,
  eaves,
  roofRise: 1.51,
  mass(k, site) {
    return bridgePair(
      k,
      site,
      true,
      eaves,
      wall,
      '#395753',
      [
        [
          [0.18, 1.75, 3],
          [0.425, 1.11, 0],
          [0.73, 1.98, 3],
        ],
        [
          [0.18, 1.55, 2, 3.41],
          [0.47, 0.91, 1, 3.57, 1.18],
          [0.735, 1.55, 2, 3.41],
        ],
      ],
      [
        [
          [0.135, 1.08, 2],
          [0.362, 1.05, 0],
          [0.603, 1.5, 2],
          [0.815, 1.14, 2],
        ],
        [
          [0.135, 1.08, 2, 3.49],
          [0.517, 1.21, 2, 3.42],
          [0.815, 0.97, 2, 3.57, 1.48],
        ],
      ],
      [
        [
          [0.28, 1.46, 2],
          [0.627, 0.76, 1, 1.22, 1.02],
        ],
        [[0.31, 1.25, 2, 3.39]],
      ]
    )
  },
} satisfies BuildingDetail
