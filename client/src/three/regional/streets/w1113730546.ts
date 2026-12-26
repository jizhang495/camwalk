import { estateBrick, estateRoof, porch, storeFirst, storeInside, yard } from '../brackynHouses'
import type { BlockOptions } from '../homeBlocks'
import type { StreetStudy } from '../streetStudies'

// The loop at the east end of Corrie Road: houses of about 1980 in short rows
// and a yard with the 32 garages the city council counted in September 2024.
// Eaves, ridges and the pieces the map lacks come from the 1 m height survey
// flown on 11 December 2019. No photograph of these fronts was found, so doors
// and windows follow the houses of the same build on Brackyn Road
// (https://www.geograph.org.uk/photo/7548878, July 2023). The dark tiles, flat
// roofs and pale walls of the garages are visible from the air in the council
// report on the site.
const dark = '#2b2826'
const pale = 'render:#d9d3c5'
const felt = 'felt:#8d7350'
const shed = { eaves: 1.95, ridge: 2.4, roof: 'gable', cover: 'felt:#5b5148', wall: 'plank:#7d6a52' } as const
/** One of the flat council blocks. Its doors open on the walls named in `walls`. */
const garages: BlockOptions = {
  wall: pale,
  cover: felt,
  trim: '#7b6a55',
  gutter: '#5d5147',
  garageDoor: '#8c9298',
  sizes: { G: [2.12, 2, 1] },
}

export default {
  footway: 2.6,
  tarmac: true,
  verges: [
    [0, -1, 6, 17.4],
    [0, -1, 20, 24.8],
    [0, -1, 27.6, 38],
    [0, -1, 49, 52.9],
    [0, 1, 6, 35.8],
    [0, 1, 47, 52.4],
    [0, 1, 58, 77],
  ],
  posts: [
    [0, -1, 16, 'lamp'],
    [0, 1, 34, 'pole'],
  ],
  parking: [[0, 13, 1.93, 6]],
  homes: [
    // 38, 36 and 34 look north. A flat room lies across the back of the middle roof.
    {
      type: 'estateRow',
      ...storeFirst(4.3),
      edge: 1,
      eaves: 5.4,
      ridge: 7.5,
      homes: [
        ['w173054758', 'L', { fences: yard(4.3, 7.9, 15.5, true) }],
        [
          'w173055031',
          'L',
          {
            loft: ['box'],
            add: [
              ...porch(0.08, 2.3),
              { at: [0.1, 3.4, 7.9, 9.9], wing: { eaves: 2.3, ridge: 3, roof: 'lean', wall: estateBrick } },
            ],
            fences: yard(4.3, 9.9, 15.5, false, 2),
          },
        ],
        ['w172658468', 'L', { paint: '#3d4f63', fences: yard(4.3, 7.9, 15.5, false, 1) }],
      ],
    },
    // 88 with the part added at its south end, then 90. The rooms behind 88 stand on the ground only.
    {
      type: 'estateRow',
      ...storeInside(4.4),
      road: 'w3987151',
      edge: 0,
      eaves: 5.3,
      ridge: 7.4,
      depth: 7.9,
      homes: [
        [
          'w173054751',
          'RR',
          {
            at: [4.1],
            fences: yard(8.5, 10.2, 17),
            each: {
              0: {
                setBack: 0.35,
                doorStyle: 'none',
                door: 0.5,
                lower: [[0.5, 1.9, 3]],
                upperWindows: [[0.5, 1.7, 3]],
                add: [],
                fences: [
                  ['fence', [0, 7.6], [0, 16.6], 1.7, '#8d7d69'],
                  ['fence', [0, 16.6], [4.1, 16.6], 1.7, '#8d7d69'],
                ],
              },
              1: {
                add: [
                  ...porch(1.98),
                  {
                    at: [0.2, 3.9, 7.9, 10.2],
                    wing: { eaves: 2.6, ridge: 3.3, roof: 'lean', wall: estateBrick },
                  },
                ],
                fences: yard(4.4, 10.2, 17, false, 1),
              },
            },
          },
        ],
        ['w172654076', 'R', { fences: yard(4.5, 7.9, 17, false, 2) }],
      ],
    },
    // 92 and 94, a pair of garages, 96 and 98. 100 stands back behind them.
    {
      type: 'estateRow',
      ...storeInside(4.6),
      road: 'w3987151',
      edge: 0,
      eaves: 5.2,
      ridge: 7.1,
      homes: [
        ['w173054759', 'R', { trim: '#dedbd0', fences: yard(4.6, 7.8, 17) }],
        ['w172654079', 'R', { trim: '#dedbd0', paint: '#5a2a26', fences: yard(4.6, 7.8, 17, false, 3) }],
      ],
    },
    {
      type: 'estateRow',
      ...storeInside(4),
      road: 'w3987151',
      edge: 0,
      eaves: 5.2,
      ridge: 7.2,
      homes: [
        ['w173054756', 'R', { fences: yard(4, 8, 15.5, true, 1) }],
        ['w172654080', 'R', { fences: yard(4, 8, 15.5) }],
      ],
    },
    {
      type: 'estateRow',
      ...storeInside(5.7),
      road: 'w3987151',
      edge: 0,
      eaves: 5.4,
      ridge: 7.5,
      upperWindows: [
        [0.2, 0.95, 2],
        [0.7, 1.7, 3],
      ],
      homes: [['w172654081', 'R', { fences: [...yard(5.7, 8, 15.5, false, 2)] }]],
    },
    // 41: its east half comes forward and carries a ridge from front to back.
    {
      type: 'estateRow',
      ...storeInside(4.8),
      edge: [9, 1],
      eaves: 5.1,
      ridge: 6.7,
      depth: 6.4,
      door: 4.08,
      lower: [[0.13, 1.5, 2]],
      upperWindows: [
        [0.12, 1.1, 2],
        [0.36, 1.5, 3],
      ],
      add: porch(2.4, 2.38),
      front: { eaves: 5.1, ridge: 6.7, roof: 'gable', wall: estateBrick, cover: estateRoof },
      rear: { eaves: 5.1, ridge: 6.7, roof: 'gable', wall: estateBrick, cover: estateRoof },
      homes: [['w1000934594', 'L', { paint: '#3f5a4a', fences: yard(9.3, 8, 17) }]],
    },
    // 43 and 45, wide and shallow.
    {
      type: 'estateRow',
      ...storeInside(7.4),
      edge: 3,
      eaves: 5.1,
      ridge: 6.9,
      lower: [
        [0.5, 1.3, 2],
        [0.8, 1.9, 3],
      ],
      upperWindows: [
        [0.13, 0.95, 2],
        [0.48, 1.3, 2],
        [0.82, 1.6, 3],
      ],
      homes: [
        ['w1000934596', 'R', { fences: yard(7.4, 6.2, 15) }],
        ['w1000934595', 'R', { trim: '#dedbd0', fences: yard(7.4, 6.2, 15, false, 1) }],
      ],
    },
    // 51 with the low part at its side, 53 and the bungalow 55.
    {
      type: 'estateRow',
      ...storeInside(4.2),
      edge: 3,
      eaves: 5.1,
      ridge: 7.2,
      homes: [
        [
          'w172658459',
          'R',
          {
            add: [
              ...porch(1.78),
              { at: [-2.5, 0, 4, 9.2], wing: { eaves: 2.3, ridge: 3.6, roof: 'lean', wall: estateBrick } },
            ],
            fences: [
              ...yard(4.2, 8.6, 15.5),
              ['fence', [-2.5, 9.2], [-2.5, 15.5], 1.7, '#8d7d69'],
              ['fence', [-2.5, 15.5], [0, 15.5], 1.7, '#8d7d69'],
            ],
          },
        ],
        ['w173054745', 'R', { fences: yard(4.2, 8.5, 15.5, false, 2) }],
      ],
    },
    {
      type: 'lowBungalow',
      wall: estateBrick,
      cover: estateRoof,
      trim: dark,
      gutter: dark,
      pipe: dark,
      frame: '#eceae4',
      sill: '#8a6a50',
      paint: '#e8e6de',
      edge: 1,
      eaves: 2.8,
      ridge: 4.6,
      homes: [
        [
          'w172658460',
          'L',
          {
            road: 'w1113730546',
            side: { eaves: 2.7, ridge: 3.9, roof: 'cross', wall: estateBrick, cover: estateRoof },
            add: [{ at: [1.4, 4.4, 17.6, 20.4], wing: { ...shed, eaves: 2.3, ridge: 2.9 } }],
            fences: [
              ['fence', [7.2, 9], [7.2, 20.6], 1.7, '#9b8870'],
              ['fence', [-1.6, 20.6], [7.2, 20.6], 1.7, '#9b8870'],
            ],
          },
        ],
      ],
    },
  ],
  blocks: [
    // Two garages under one roof, between 94 and 96.
    [
      'w1000934593',
      'store',
      {
        front: 0,
        roof: 'gable',
        eaves: 2.6,
        ridge: 3.7,
        wall: estateBrick,
        cover: estateRoof,
        trim: dark,
        gutter: dark,
        garageDoor: '#e4e2da',
        sizes: { G: [2.3, 2.05, 1] },
        walls: { 0: ['GG'], 1: ['.'], 2: ['.'], 3: ['.'] },
      },
    ],
    [
      'w172654083',
      'store',
      { ...garages, front: 0, eaves: 2.3, walls: { 0: ['GGGGG'], 1: ['.'], 2: ['.'], 3: ['.'] } },
    ],
    // Ten back to back.
    [
      'w172654078',
      'store',
      { ...garages, front: 0, eaves: 2.3, walls: { 0: ['GGGGG'], 1: ['.'], 2: ['GGGGG'], 3: ['.'] } },
    ],
    [
      'w172654074',
      'store',
      { ...garages, front: 2, eaves: 2.3, walls: { 0: ['.'], 1: ['.'], 2: ['GGGGG'], 3: ['.'] } },
    ],
    [
      'w172654077',
      'store',
      { ...garages, front: 1, eaves: 2.2, walls: { 0: ['.'], 1: ['GGGGGGGGGGGG'], 2: ['.'], 3: ['.'] } },
    ],
    // Store for bins and bicycles.
    [
      'w172658472',
      'store',
      {
        front: 3,
        eaves: 2.2,
        wall: estateBrick,
        trim: dark,
        gutter: dark,
        cover: 'felt:#6b655e',
        door: '#4d4038',
        walls: { 0: ['.'], 1: ['.'], 2: ['.'], 3: ['LL'] },
      },
    ],
  ],
} satisfies StreetStudy
