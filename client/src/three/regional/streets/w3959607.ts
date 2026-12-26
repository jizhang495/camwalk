import type { HomeOptions, HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Romsey Road from Hemingford Road to the corner of Vinery Road: the south side,
// the north side from 18 to 34, the bungalow in the yard behind the south side
// and the sheds of the back gardens. The rest of the north side is in
// w1033244723.ts.
//
// Measured: eaves, ridges, rear wings, boxes on the rear slopes and the narrower
// main roof of w430376478, from the Environment Agency 1 m height survey flown on
// 11 December 2019. Two wings under one ridge behind w430376403 and a step in its
// roof speak for three homes in that outline. Their party lines are estimates.
//
// Seen: https://www.geograph.org.uk/photo/8248784 (8 February 2026) looks east from
// the middle of the road near (2262, 521). The corners of fourteen fronts fit the
// map from there. It shows w134019856 with its cream bay, the clean front of
// w430376334, the front of w134018348 without a bay, w134018345 with discs on its
// bay, the pink battlements of w430376256, the pole, the lamp and the front walls.
//
// Estimates: doors, bays, paint and gardens of all other homes, after their
// neighbours and the side of their rear wings, all windows at the sides and at the
// back, the whole front of the bungalow, and what the sheds are made of.
const white = '#efede7',
  cream = '#d9cba9',
  pink = '#a98079',
  grey = 'gault:#a59773',
  brown = 'gault:#998c6d',
  warm = 'gault:#a69b80',
  black = '#26282a'

const bay = (paint: `#${string}`, top: 'parapet' | 'battlement' = 'parapet', roundels = false) =>
  ({
    wide: 2.35,
    out: 0.62,
    lights: 2,
    at: 0.64,
    top,
    roundels,
    paint,
    base: `render:${paint}`,
    apron: `render:${paint}`,
  }) as const
/** Fences between the back gardens. */
const plot = (deep: number): HomeOptions['yard'] => ({ deep, kind: 'fence', gate: 'none' })

/** White stone round doors, windows and bays, and brick teeth under the eaves. */
const common = {
  type: 'stoneBayRow',
  lintel: `render:${white}`,
  arch: 'flat',
  sill: white,
  ring: `render:${white}`,
  keystone: white,
  imposts: white,
  cogged: 'eaves',
  bay: bay(white),
  tall: [1.65, 1.7],
  upperWindows: [
    [0.25, 0.86, 1],
    [0.64, 0.86, 1],
  ],
  gutter: black,
  pots: 6,
  stack: 'door',
  gardenWall: 'gault:#b3a27e',
} satisfies Partial<HomeRow>

const north = {
  ...common,
  edge: 3,
  depth: 7.7,
  eaves: 6.6,
  ridge: 8.8,
  heads: [2.45, 5.55],
  wall: grey,
  stackWall: grey,
  dentil: 'gault:#ab9c79',
  yard: plot(25),
} satisfies Partial<HomeRow>
const south = {
  ...common,
  edge: 1,
  heads: [2.42, 5.15],
  tall: [1.65, 1.6],
  wall: brown,
  stackWall: brown,
  dentil: 'gault:#a2946f',
  yard: plot(12),
} satisfies Partial<HomeRow>

export default {
  tarmac: true,
  posts: [
    [1, -1, 39.6, 'pole'],
    [1, -1, 37.5, 'lamp'],
    [1, 1, 88, 'lamp'],
  ],
  parking: [
    [1, 14.5, 1.9, 3],
    [1, 20.6, 1.9, 1],
    [1, 27.2, 1.9, 4],
    [1, 33.4, 1.9, 4],
    [1, 44.8, 1.9, 2],
    [1, 51.2, 1.9, 0],
    [1, 62.8, 1.9, 5],
    [1, 69.4, 1.9, 1],
    [1, 80.6, 1.9, 6],
    [1, 22.4, -1.9, 1],
    [1, 28.4, -1.9, 0],
    [1, 35.2, -1.9, 5],
    [1, 47.4, -1.9, 2],
    [1, 53.6, -1.9, 1],
    [1, 72.2, -1.9, 6],
    [1, 87.6, -1.9, 3],
    [1, 94, -1.9, 0],
  ],
  homes: [
    // North side, four pairs and a single house. Seen from the street, west is on the left.
    {
      ...north,
      homes: [
        // The room over its rear wing is raised to the height of the box beside it.
        [
          'w430376470',
          'R',
          {
            paint: '#2f4f4a',
            loft: ['box'],
            add: [
              { at: [1.9, 5, 7.7, 12.6], wing: 7.6 },
              { at: [1.9, 5, 12.6, 13.6], wing: 2.4 },
            ],
          },
        ],
        [
          'w134019854',
          'L',
          { paint: '#7a2f2c', bay: bay(white, 'battlement'), outrigger: { two: 4.3, one: 3 } },
        ],
        ['w430376435', 'R', { paint: black, bay: bay(white, 'parapet', true), outrigger: { two: 4, one: 1 } }],
        [
          'w134019848',
          'L',
          {
            paint: '#35557f',
            bay: bay('#e8e0cb', 'parapet', true),
            garden: 'privet',
            outrigger: { two: 3.7, one: 1 },
          },
        ],
      ],
    },
    {
      ...north,
      eaves: 6.5,
      ridge: 8.6,
      heads: [2.45, 5.5],
      loft: ['box'],
      homes: [
        ['w430376408', 'R', { paint: '#5b6b5a', outrigger: { two: 3.7, one: 3 } }],
        ['w134019849', 'L', { paint: '#e9e7df', garden: 'privet', outrigger: { two: 3.6, one: 2.5 } }],
        [
          'w430376368',
          'R',
          {
            depth: 7.6,
            paint: '#2d3138',
            bay: bay(white, 'battlement'),
            add: [
              { at: [2.2, 5.3, 7.6, 11.1], wing: 7.1 },
              { at: [2.2, 5.3, 11.1, 14], wing: 3 },
            ],
          },
        ],
        [
          'w134019855',
          'L',
          { depth: 7.6, paint: '#6d2f2a', bay: bay(white, 'battlement'), outrigger: { two: 4.8 } },
        ],
      ],
    },
    {
      ...north,
      edge: 5,
      eaves: 6.3,
      ridge: 8.4,
      depth: 8.7,
      heads: [2.5, 5.4],
      wall: 'gault:#a89b76',
      lintel: `render:${cream}`,
      sill: cream,
      ring: `render:${cream}`,
      keystone: cream,
      imposts: cream,
      upperWindows: [
        [0.31, 0.9, 1],
        [0.62, 0.9, 1],
      ],
      homes: [
        [
          'w134019856',
          'R',
          {
            door: 1.02,
            paint: '#8e2c33',
            potColour: '#c39a72',
            bay: { ...bay(cream), wide: 2.7, at: 0.62, lights: 1, pier: 0.34, moulded: true },
            rear: [5.4, 6.4, 'shed'],
          },
        ],
      ],
    },
    // South side from the corner of Hemingford Road. Seen from the street, east is on the left.
    {
      ...south,
      eaves: 6.1,
      ridge: 8.4,
      depth: 9.2,
      homes: [
        // The survey has open ground at the west end of its outline. The small
        // `setBack` lets walkers in there.
        [
          'w430376478',
          'R',
          {
            stretch: [0, -2.45],
            setBack: 0.01,
            stack: 'far',
            loft: ['box'],
            paint: '#2f4f6d',
            outrigger: { two: 2.5, one: 2.5 },
          },
        ],
        [
          'w134018342',
          'L',
          {
            eaves: 5.7,
            ridge: 7.6,
            depth: 9,
            heads: [2.42, 4.95],
            tall: [1.65, 1.5],
            stack: 'far',
            paint: black,
            outrigger: false,
          },
        ],
      ],
    },
    {
      ...south,
      eaves: 6.2,
      ridge: 8.8,
      depth: 10,
      heads: [2.42, 5.25],
      wall: grey,
      stackWall: grey,
      homes: [
        [
          'w430376428',
          'L',
          { paint: '#59313a', bay: bay('#e8e0cb', 'battlement'), outrigger: { two: 5, one: 1 } },
        ],
        ['w134018344', 'R', { paint: '#3f5b48', bay: bay(white, 'battlement'), outrigger: { two: 5, one: 1 } }],
      ],
    },
    {
      ...south,
      eaves: 6.1,
      ridge: 8.3,
      depth: 8.4,
      wall: warm,
      stackWall: warm,
      yard: plot(24),
      homes: [
        [
          'w430376403',
          'RLR',
          {
            at: [5.4, 10],
            paint: '#2f4f4a',
            bay: bay(white, 'parapet', true),
            garden: 'privet',
            outrigger: { two: 4 },
            each: {
              1: { paint: '#7a2f2c', outrigger: { two: 5.4, one: 1.2 } },
              2: {
                eaves: 6.5,
                ridge: 8.8,
                heads: [2.45, 5.5],
                loft: ['box'],
                pots: 4,
                paint: black,
                bay: { ...bay('#e8e0cb'), lights: 1 },
                garden: 'wall',
                outrigger: { two: 5.8 },
              },
            },
          },
        ],
        [
          'w134018347',
          'L',
          {
            eaves: 5.8,
            ridge: 7.8,
            heads: [2.42, 5],
            tall: [1.65, 1.5],
            stack: 'far',
            loft: ['box'],
            paint: '#35557f',
            outrigger: { one: 1 },
          },
        ],
      ],
    },
    // Two doors side by side under stone beams, and no bays.
    {
      ...south,
      type: 'lintelRow',
      eaves: 5.9,
      ridge: 7.9,
      depth: 7.9,
      yard: plot(24),
      reveals: white,
      bay: false,
      lower: [[0.64, 1.5, 2]],
      upperWindows: [
        [0.24, 0.9, 1],
        [0.64, 0.9, 1],
      ],
      stackRows: 2,
      pots: 8,
      garden: 'wall',
      divider: 'wall',
      homes: [
        [
          'w430376334',
          'L',
          {
            wall: 'gault:#c5b592',
            stackWall: brown,
            dentil: 'gault:#c5b592',
            paint: '#33363a',
            outrigger: { two: 4.5 },
          },
        ],
        ['w134018348', 'R', { paint: '#2b3f94', outrigger: { two: 4.5, one: 1 } }],
      ],
    },
    {
      ...south,
      edge: 3,
      eaves: 5.9,
      ridge: 8,
      depth: 7.9,
      stack: 'far',
      upperWindows: [
        [0.23, 0.9, 1],
        [0.6, 0.9, 1],
      ],
      homes: [
        [
          'w134018345',
          'R',
          {
            paint: '#e6dfe0',
            bay: { ...bay(white, 'parapet', true), wide: 2.6, at: 0.6, lights: 1, pier: 0.32 },
            gardenWall: 'brick:#8a5f50',
            garden: 'privet',
            rear: [5.2, 6.3, 'shed'],
          },
        ],
      ],
    },
    {
      ...south,
      eaves: 6,
      ridge: 8.2,
      depth: 7.8,
      wall: warm,
      stackWall: warm,
      dentil: warm,
      lintel: 'gault:#97886d',
      sill: '#8f8069',
      trim: '#9a8e73',
      upperWindows: [
        [0.31, 0.86, 1],
        [0.62, 0.86, 1],
      ],
      homes: [
        [
          'w430376256',
          'L',
          {
            main: [0, 5.3],
            paint: '#3a3230',
            bay: { ...bay(pink, 'battlement'), wide: 2.4, at: 0.58 },
            garden: 'privet',
            rear: [
              [5.6, [5.5, 6.7, 'shed']],
              [9, 2.9],
            ],
          },
        ],
      ],
    },
    // South side from 11 to the corner of Vinery Road.
    {
      type: 'gaultBay',
      eaves: 6,
      ridge: 8.2,
      depth: 8.1,
      wall: 'gault:#a69b80',
      stackWall: 'gault:#a69b80',
      dentil: 'gault:#a69b80',
      bay: { top: 'parapet', lights: 2, base: 'render:#eceae3', paint: '#e9e6dc' },
      divider: 'wall',
      homes: [
        [
          'w134018343',
          'R',
          { edge: 3, depth: 7.8, main: [1.7, 7.1], side: 3, rear: [5.2, 6.4, 'shed'], stack: 'none' },
        ],
        [
          'w430376626',
          'R',
          {
            edge: 1,
            rear: [
              [4.8, [5.6, 7.6, 'shed']],
              [9, 3],
            ],
          },
        ],
        [
          'w134018353',
          'L',
          {
            edge: 3,
            rear: [
              [4.8, [5.6, 7.6, 'shed']],
              [9, 2.6],
            ],
          },
        ],
      ],
    },
    {
      type: 'lowSemi',
      eaves: 5.6,
      ridge: 7.1,
      depth: 9.1,
      homes: [
        ['w430376433', 'L', { edge: 3, side: { eaves: 2.5, garage: true }, rear: 2.5 }],
        // The left wall leans out by a hand's breadth towards the back. `main` keeps
        // that sliver out of the low addition.
        ['w1504752010', 'R', { edge: 7, main: [-0.13, 6.24], side: 2.5, rear: [4.6, 5.7, 'gable'] }],
      ],
    },
    {
      type: 'infill',
      ridges: 'across',
      eaves: 3.8,
      ridge: 6.1,
      wall: 'brick:#a07661',
      lower: [
        [0.2, 1.3, 2],
        [0.8, 1.3, 2],
      ],
      upperWindows: [[0.5, 1.3, 2]],
      homes: [['w134018341', 'C', { edge: 1 }]],
    },
    // Bungalow in the yard behind the south side. No photograph shows it.
    {
      type: 'lowBungalow',
      road: 'w134018349',
      edge: 1,
      eaves: 3.1,
      ridge: 5.1,
      depth: 8.8,
      wall: 'gault:#b3a27e',
      cover: 'concrete:#6b5a50',
      lower: [
        [0.34, 1.2, 2],
        [0.6, 1.8, 3],
        [0.86, 1.2, 2],
      ],
      garden: 'none',
      homes: [['w134018354', 'L']],
    },
    // Sheds at the ends of the back gardens. Their doors look at the houses. The four
    // with a `depth` are 1.6 to 1.9 m deep on the map, less than the kit builds.
    {
      type: 'shed',
      homes: [
        ['w1504751980', 'L', { edge: 3, eaves: 1.8, ridge: 2.2 }],
        ['w1504751966', 'R', { edge: 0, eaves: 2.3, ridge: 2.6, wall: 'plank:#7d6a52' }],
        ['w1504751970', 'C', { edge: 3, depth: 2.05, eaves: 2, ridge: 2.2 }],
        ['w1504751969', 'L', { edge: 1, eaves: 2, ridge: 2.4 }],
        ['w1504751967', 'C', { edge: 1, eaves: 2, ridge: 2 }],
        ['w1504751968', 'C', { edge: 1, eaves: 2.1, ridge: 2.4, ridges: 'each', wall: 'board:#7b7f74' }],
        ['w1504752028', 'L', { edge: 1, depth: 2.05, eaves: 1.8, ridge: 2.2 }],
        ['w1504752029', 'L', { edge: 1, eaves: 1.9, ridge: 1.9, wall: 'board:#5f6a5c' }],
        // The largest one, with a flat roof and a window. Its use is not known.
        [
          'w1504752027',
          'L',
          {
            edge: 1,
            eaves: 3.1,
            ridge: 3.1,
            wall: 'render:#cfc6b2',
            trim: '#4a4c4d',
            frame: '#4a4c4d',
            paint: '#4a4c4d',
            lower: [[0.62, 1.8, 3]],
          },
        ],
        ['w1504752030', 'L', { edge: 3, depth: 2.05, eaves: 1.8, ridge: 2 }],
        ['w1504752031', 'C', { edge: 3, depth: 2.05, eaves: 1.7, ridge: 2 }],
        ['w1504752032', 'L', { edge: 3, eaves: 2, ridge: 2.5, wall: 'board:#7a6248' }],
        ['w1504752033', 'C', { edge: 3, eaves: 1.8, ridge: 2.2 }],
      ],
    },
  ],
} satisfies StreetStudy
