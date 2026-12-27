import type { BuildingDetail } from './types'
import { bridgePair, grey } from './girtonHouses'

// South half with a low rear slate roof beside the office annex. Common
// ridge at 20.782 m over the Cam. August 2026 site plan and aerial, pp. 5, 8.
// https://www.carterjonas.co.uk/commercial-property/to-rent/cambridge/20018307
const wall = 'stock:#f6e3bc',
  eaves = 4.73
export default {
  id: 'w925210920',
  name: 'Girton Road, slate roofs by Wellbrook Court',
  partOf: 'w486142393',
  view: [-2157.509, -3130.762, -2148.892, -3133.065, 2.7],
  wall,
  roof: grey,
  eaves,
  roofRise: 1.51,
  mass(k, site) {
    return bridgePair(
      k,
      site,
      false,
      eaves,
      wall,
      '#424e65',
      [
        [
          [0.22, 1.73, 3],
          [0.53, 1.08, 0],
          [0.8, 1.85, 3],
        ],
        [
          [0.22, 1.56, 2, 2.99, 1.31],
          [0.54, 1.12, 2, 3.16, 1.14],
          [0.8, 1.56, 2, 2.99, 1.31],
        ],
      ],
      [
        [
          [0.18, 1.78, 3],
          [0.435, 1.05, 0],
          [0.683, 1.41, 2],
          [0.883, 0.86, 1, 1.21, 0.93],
        ],
      ],
      [
        [
          [0.227, 1.48, 2, 0.91],
          [0.641, 1.13, 2, 1.11, 1.07],
        ],
      ]
    )
  },
} satisfies BuildingDetail
