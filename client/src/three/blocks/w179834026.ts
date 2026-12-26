import { marina, type MarinaFront } from './eightsMarina'
import type { BuildingDetail } from './types'

// East block, clockwise in the river view from the gap with West block.
// Two runs of attic windows meet in the bend by the marina. The gallery
// overlooking the river has darker corner posts and double top rails.
const fronts: MarinaFront[] = [
  { openings: [[1.95, 1.54]] },
  {
    openings: [
      [1.98, 1.54],
      [5.28, 3.47, 'loggia'],
    ],
    pipe: 0.43,
  },
  {
    openings: [
      [3.59, 3.84, 'loggia'],
      [7.88, 1.8],
    ],
    vents: [4.98],
  },
  { openings: [[3.21, 1.29]] },
  {
    openings: [
      [2.48, 3.35, 'loggia'],
      [7.01, 3.48, 'loggia'],
    ],
    dormers: [1.73, 4.83, 7.94],
    pipe: 9.26,
  },
  {
    openings: [
      [2.71, 3.21, 'loggia'],
      [6.41, 1.73],
      [9.58, 1.54],
      [12.02, 1.64],
    ],
    dormers: [2.5, 5.94, 9.32],
    pipe: 7.96,
  },
  {},
  {
    openings: [
      [1.21, 1.14],
      [3.88, 2.94, 'iron'],
    ],
  },
  { openings: [[3.4, 3.43, 'iron']], vents: [2.9] },
  {},
  {
    openings: [
      [1.67, 1.71],
      [4.58, 1.84],
      [7.87, 1.8],
      [10.96, 1.64],
    ],
    dormers: [4.5, 7.75],
    pipe: 6.11,
  },
  {
    openings: [
      [1.69, 1.44],
      [4.92, 1.76],
    ],
  },
  {},
  {
    openings: [
      [1.93, 1.54],
      [5.12, 1.53, 'door'],
      [8.58, 1.18],
      [12.39, 1.84],
    ],
    pipe: 10.47,
    vents: [6.9],
  },
  {
    openings: [
      [1.57, 1.44],
      [4.03, 1.02],
    ],
  },
  {
    openings: [
      [1.94, 1.46],
      [5.02, 0.84],
      [7.85, 1.71, 'door'],
      [11.75, 1.74],
    ],
    dormers: [4.28, 7.88],
    pipe: 13.74,
  },
  {
    openings: [
      [1.86, 1.52],
      [5.39, 1.13],
      [8.98, 2.14],
      [12.25, 1.66],
      [15.72, 0.97],
      [18.66, 1.85],
      [21.68, 1.29],
    ],
    dormers: [6.02, 9.24, 15.88, 19.09],
    pipe: 13.87,
  },
  {},
  {
    openings: [
      [1.65, 1.73, 'door'],
      [5.29, 1.15],
      [9.29, 1.85],
    ],
    vents: [6.09],
    pipe: 10.92,
  },
  {
    openings: [
      [2.31, 1.57],
      [6.85, 1.41],
      [12.04, 1.27],
      [15.91, 1.85],
    ],
    pipe: 8.81,
  },
]

export default {
  id: 'w179834026',
  name: 'Eights Marina, Elizabeth Way end',
  partOf: 'w179834041',
  view: [1289.3, -740.8, 1285.773, -783.154, 6.1],
  eaves: 9.32,
  roofRise: 5.18,
  mass(k, site) {
    return marina(
      k,
      site,
      'stock:#fcd0b5',
      fronts,
      [
        [[-0.03, -18.29, 11.54, 0], 13.35],
        [[3.87, -11.46, 13.64, 7.8], 13.1],
        [[5.8, -15.86, 35.1, 2.44], 14.5],
        [[23.34, -1.33, 40.98, 13.41], 14.01],
        [[23.37, 3.1, 39.95, 20.02], 14.38],
        [[21.59, 15.94, 27.4, 22.03], 11.84],
      ],
      [
        [12.58, -7.15, 11.62, 15.17],
        [30.27, 9.13, 10.35, 15.09],
      ]
    )
  },
} satisfies BuildingDetail
