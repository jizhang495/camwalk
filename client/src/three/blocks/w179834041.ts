import { marina, type MarinaFront } from './eightsMarina'
import type { BuildingDetail } from './types'

// West block. The short returns between the successive river fronts expose
// the backs of the upper hips. The two entrances are on the drive behind.
const fronts: MarinaFront[] = [
  {
    openings: [
      [1.75, 1.65],
      [5.73, 3.45, 'loggia'],
    ],
    pipe: 0.36,
  },
  { openings: [[2.43, 1.45]] },
  {
    openings: [
      [2.7, 2.12],
      [7.54, 4.1, 'loggia'],
    ],
    vents: [5.1],
  },
  {
    openings: [
      [2.98, 2.7, 'loggia'],
      [6.92, 1.07],
    ],
    pipe: 8.45,
  },
  {},
  {
    openings: [
      [1.92, 1.82],
      [6.03, 3.37, 'loggia'],
    ],
    vents: [3.44],
  },
  {
    openings: [
      [2.39, 3.15, 'loggia'],
      [6.68, 2.34],
    ],
    dormers: [2.98, 6.45],
  },
  { openings: [[2.23, 1.36]] },
  {
    openings: [
      [2.16, 1.88],
      [6.52, 3.76, 'loggia'],
    ],
    vents: [4.55],
    pipe: 0.39,
  },
  {
    openings: [
      [2.97, 2.84, 'loggia'],
      [5.94, 1.04],
    ],
  },
  {},
  {
    openings: [
      [1.66, 1.52],
      [5.8, 3.32, 'loggia'],
      [9.17, 1.39],
      [13.46, 1.07],
    ],
    vents: [5.8],
    pipe: 15.95,
  },
  {
    openings: [
      [2.22, 1.69],
      [5.87, 1.43],
      [8.3, 1.64, 'door'],
    ],
    pipe: 0.58,
  },
  {},
  {
    openings: [
      [2.11, 1.7],
      [4.86, 0.97],
      [8.74, 2.04],
    ],
    dormers: [3.14, 7.79],
  },
  {
    openings: [
      [3.13, 1.11],
      [6.79, 1.78],
    ],
    pipe: 0.66,
  },
  {
    openings: [
      [1.94, 1.65],
      [5.33, 1.34],
      [7.79, 1.65, 'door'],
    ],
  },
  {},
  {
    openings: [
      [2.07, 1.68],
      [5.52, 1.14],
      [8.33, 1.57],
    ],
    vents: [5.49],
    pipe: 9.72,
  },
  {
    openings: [
      [1.93, 1.25],
      [5.64, 1.85],
      [9.3, 0.91],
      [13.1, 1.14],
      [17.02, 1.75],
    ],
    dormers: [5.6, 9.24],
    pipe: 11.67,
  },
]

export default {
  id: 'w179834041',
  name: 'Eights Marina from Midsummer Common',
  view: [1246, -716, 1237.323, -754.304, 5.9],
  eaves: 9.32,
  roofRise: 4.88,
  mass(k, site) {
    return marina(
      k,
      site,
      'stock:#ffd4bd',
      fronts,
      [
        [[0, -19.29, 18.03, 0], 14.2],
        [[7.91, -13.8, 18.04, 4.99], 13.14],
        [[10.34, -20.83, 20.05, -3.97], 13.39],
        [[19.49, -29.98, 37.9, -12.66], 14.16],
        [[30.87, -32.7, 40.59, -15.39], 13.32],
        [[28.92, -25.76, 37.89, -8.29], 12.97],
      ],
      [
        [12.71, -12.84, 10.3, 14.83],
        [27.96, -23.3, 11.3, 15.08],
      ]
    )
  },
} satisfies BuildingDetail
