import type { HomeChange } from '../homeTypes'
import { courtGarage } from '../orchardCourtStores'
import type { StreetStudy } from '../streetStudies'

// East of Stanley Avenue. The weathered upper windows, stock
// masonry and pale frames are visible at the bend by 45 and across
// the lane at 25. Depths and roof groups from TL4060.
const stock = {
  edge: 2,
  wall: 'gault:#d3b98d',
  cover: 'slate:#665e55',
  frame: '#eee9de',
  crest: '#635a50',
  trim: '#e5dfd1',
  gutter: '#38332f',
  pipe: '#353432',
  sill: '#c8b084',
  paint: '#eae5dc',
  porch: 'hood',
  porchSize: [1.651, 0.767],
  porchPaint: '#d3c1a0',
  hood: '#9d8b6c',
  glazing: 'plain',
  door: 1.108,
  doorStyle: 'plank',
  garden: 'hedge',
  paving: 'flags',
  leaves: '#6c7d46',
  screen: false,
  stack: 'none',
  overhang: 0.144,
} satisfies HomeChange
const wide = {
  ...stock,
  floors: 3,
  eaves: 7.24,
  ridge: 9.486,
  wall: 'gault:#d2ba8d',
  upper: 'render:#dfd5bd',
  split: 5.187,
  lower: [
    [0.5, 1.329, 2, 2.157, 1.352],
    [0.808, 1.27, 2, 2.157, 1.352],
  ],
  upperWindows: [
    [0.181, 0.846, 1, 4.589, 1.073],
    [0.513, 1.291, 2, 4.59, 1.176],
    [0.813, 1.298, 2, 4.59, 1.176],
  ],
} satisfies HomeChange

export default {
  // Block paving at Stanley Avenue, photographed on 6 June 2025.
  // https://www.rightmove.co.uk/house-prices/details/4a4673f1-7a49-42d3-bf6d-27c68bdb1405
  surface: 'herringbone:#b49e82',
  homes: [
    {
      type: 'flushRow',
      ...wide,
      depth: 8.031,
      edge: 3,
      door: 1.687,
      rear: 2.775,
      lower: [
        [0.411, 1.461, 2],
        [0.686, 1.34, 2],
        [0.864, 1.228, 2],
      ],
      upperWindows: [
        [0.152, 0.842, 1, 4.641, 1.183],
        [0.41, 1.341, 2, 4.641, 1.134],
        [0.686, 1.27, 2, 4.641, 1.243],
        [0.864, 1.223, 2, 4.641, 1.218],
      ],
      homes: [['w869928300', 'L', { paint: '#e8e3d5', garden: 'open' }]],
    },
    // The footpath, the stepped corner at 23 and the coach house
    // are drawn separately, clear of w206137481 and w205959042.
    {
      type: 'flushRow',
      ...stock,
      cover: 'slate:#7d7064',
      ridge: 8.252,
      eaves: 5.176,
      hood: '#d3c7b4',
      porchSize: [2.173, 0.842],
      door: 1.289,
      lower: [[0.667, 1.453, 2, 2.102, 1.059]],
      upperWindows: [[0.478, 1.79, 3, 4.753, 1.073]],
      homes: [
        [
          'w869928330',
          'L',
          {
            wall: 'gault:#c79f77',
            garden: 'open',
            paint: '#684d3e',
            stack: 'middle',
            pots: 1,
            stackHigh: 0.634,
          },
        ],
        ['w869928329', 'R', { paint: '#655142', leaves: '#6b7a3c', garden: 'open', wall: 'gault:#c4996d' }],
        ['w869928328', 'L', { paint: '#735344', garden: 'open', wall: 'gault:#c59e76' }],
      ],
    },
    {
      type: 'flushRow',
      ...stock,
      wall: 'gault:#ceb384',
      ridge: 8.675,
      eaves: 5.637,
      lower: [[0.667, 1.619, 2]],
      upperWindows: [
        [0.23, 0.753, 1],
        [0.665, 1.473, 2],
      ],
      homes: [['w869928333', 'R', { stack: 'right', pots: 1, stackHigh: 0.672 }]],
    },
  ],
  blocks: [
    // Gault wall and slate roof in the gap to the right of 45.
    [
      'w206161548',
      'store',
      courtGarage(0, 4, 4.538, { ridges: 'along', wall: 'gault:#d3bc8c', cover: 'slate:#676c74' }),
    ],
    ['w206161549', 'store', courtGarage(3, 3, 4.574, { wall: 'gault:#cfb68b', cover: 'slate:#686875' })],
    // The two measured ends stand above 11 m. The centre is poorly
    // sampled in the height survey. Keep a continuous pitched range.
    [
      'w869928322',
      'gardenCourt',
      {
        front: 1,
        floors: 3,
        roof: 'gable',
        glazing: 'plain',
        overhang: 0.186,
        ridges: 'along',
        ridge: 11.246,
        eaves: 8.258,
        wall: 'gault:#cfb389',
        cover: 'slate:#6d6a63',
        frame: '#f2ebe0',
        sill: '#c7b183',
        trim: '#e0d5bf',
        gutter: '#393b3c',
        door: '#f1eee4',
        walls: {
          0: ['ww', 'ww'],
          1: ['wWwgWww', 'wWwgwWw', 'WwwDwWw'],
          2: ['ww', 'ww'],
          3: ['WwwwwW'],
        },
      },
    ],
  ],
} satisfies StreetStudy
