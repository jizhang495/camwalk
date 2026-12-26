import {
  councilFlats,
  estateBrick,
  estateRoof,
  porch,
  quarter,
  storeFirst,
  storeInside,
  yard,
} from '../brackynHouses'
import type { StreetStudy } from '../streetStudies'

// Brackyn Road off Coleridge Road. Four pairs of two-storey council flats line
// its first part. Behind them stands an estate of about 1980: short rows with a
// tiled lean-to over every door, and three square blocks of four houses back to
// back. Eaves and ridges come from the height survey of 2019.
const dark = '#2b2826'
const flatsRight = { each: { 0: { stack: 'none' }, 1: { stack: 'middle' } } } as const
const flatsLeft = { each: { 0: { stack: 'middle' }, 1: { stack: 'none' } } } as const

export default {
  footway: 4,
  tarmac: true,
  // Grass between the kerb and the path, open at the drives. The trees are in places/plans/brackynGreen.ts.
  // The new wing of 78 Coleridge Road reaches up to the first strip, which begins behind it.
  verges: [
    [0, 1, 22, 33],
    [0, 1, 36, 62],
    [0, 1, 65, 76],
    [0, 1, 80.5, 92],
    [0, 1, 95, 99.5],
    [0, 1, 104, 117],
    [0, 1, 120, 134],
    [0, -1, 9, 36],
    [0, -1, 39, 54.8],
    [0, -1, 63, 68.8],
    [0, -1, 82.5, 85.4],
    [0, -1, 89.3, 92.1],
    [0, -1, 105.6, 108.4],
    [0, -1, 112.6, 136],
  ],
  posts: [
    [0, 1, 8, 'lamp'],
    [0, 1, 61, 'lamp'],
    [0, 1, 115, 'lamp'],
  ],
  // Few cars stand on this road. Which places are taken is illustrative.
  parking: [
    [0, 73, 1.93, 3],
    [0, 90, 1.93, 5],
  ],
  homes: [
    // 14 and 12, then 18 and 16, close to the main arm.
    {
      type: 'estateRow',
      ...storeInside(4.5),
      edge: 3,
      eaves: 5.1,
      ridge: 7.2,
      homes: [
        [
          'w172649764',
          'R',
          {
            add: [
              ...porch(2.08),
              {
                at: [-2.9, 0, 1.5, 7.8],
                wing: { eaves: 2.6, wall: estateBrick, garage: true, walls: { right: {} } },
              },
            ],
            fences: yard(4.5, 8.5, 17, true),
          },
        ],
        [
          'w172649765',
          'R',
          {
            add: [
              ...porch(2.08),
              {
                at: [5.3, 8, 4.7, 10.2],
                wing: {
                  eaves: 2.2,
                  ridge: 3.1,
                  roof: 'gable',
                  wall: estateBrick,
                  cover: estateRoof,
                  garage: true,
                },
              },
            ],
            fences: yard(4.5, 8.5, 17, false, 1),
          },
        ],
      ],
    },
    {
      type: 'estateRow',
      ...storeInside(4.3),
      edge: 3,
      eaves: 5.1,
      ridge: 7.3,
      homes: [
        ['w172649505', 'R', { road: 'w1113730549', fences: yard(4.3, 8.4, 15.5, true, 2) }],
        [
          'w172649511',
          'R',
          {
            road: 'w1113730549',
            add: [
              ...porch(1.88),
              {
                at: [4.4, 7.4, 0.8, 10.6],
                wing: {
                  eaves: 2.5,
                  ridge: 3.4,
                  roof: 'gable',
                  wall: estateBrick,
                  cover: estateRoof,
                  garage: true,
                },
              },
              { at: [1.4, 4.4, 8.4, 10.6], wing: { eaves: 2.9, wall: estateBrick } },
            ],
          },
        ],
      ],
    },
    // 24, 22 and 20 face the link road, 30, 28 and 26 the green of the north-west arm.
    {
      type: 'estateRow',
      ...storeFirst(4.3),
      edge: 2,
      eaves: 5.1,
      ridge: 7.2,
      homes: [
        [
          'w1000934631',
          'L',
          {
            trim: '#dedbd0',
            add: [
              ...porch(0.08, 2.3),
              { at: [2, 4.1, 8.2, 10.4], wing: { eaves: 2.2, ridge: 2.9, roof: 'lean', wall: estateBrick } },
            ],
            fences: yard(4.3, 8.2, 16, true),
          },
        ],
        ['w1000934632', 'L', { paint: '#5a2a26', fences: yard(4.3, 8.2, 16, false, 1) }],
        [
          'w172649499',
          'L',
          {
            trim: '#dedbd0',
            lower: [[0.77, 1.65, 3]],
            add: [
              ...porch(0.08, 2.3),
              {
                at: [4.3, 7.3, 1.5, 7.7],
                wing: {
                  eaves: 2.15,
                  ridge: 3.8,
                  roof: 'cross',
                  wall: estateBrick,
                  cover: estateRoof,
                  garage: true,
                  paint: '#8c3a30',
                  trim: dark,
                },
              },
              { at: [0.9, 3.4, 8.2, 10], wing: { eaves: 2, ridge: 2.6, roof: 'lean', wall: estateBrick } },
            ],
            fences: yard(4.3, 8.2, 16, false, 2),
          },
        ],
      ],
    },
    {
      type: 'estateRow',
      ...storeFirst(4.1),
      edge: 2,
      eaves: 5.1,
      ridge: 7.3,
      plot: 4,
      homes: [
        ['w172649498', 'L', { fences: yard(4.1, 8.1, 15.5, true, 3) }],
        ['w1000934630', 'L', { fences: yard(4.1, 8.1, 15.5) }],
        // The footway of the north-east arm cuts the garden off at an angle.
        [
          'w1000934629',
          'L',
          {
            fences: [
              ['fence', [2.9, 8.1], [1.8, 15.5], 1.7, '#8d7d69'],
              ['fence', [0, 15.5], [1.8, 15.5], 1.7, '#8d7d69'],
            ],
          },
        ],
      ],
    },
    // 40 to 32. The front slope runs down over the ground floor, with two floors only behind.
    {
      type: 'estateRow',
      ...storeInside(4.7),
      edge: 0,
      eaves: 3.4,
      ridge: 6,
      ridgeAt: 5.4,
      rearEaves: 5.3,
      plot: 4,
      upperWindows: [],
      loft: ['light'],
      homes: [
        ['w1000934625', 'R', { fences: yard(4.7, 8.3, 15, true) }],
        ['w1000934626', 'R', { fences: yard(4.7, 8.3, 15, false, 1) }],
        ['w1000934627', 'R', { fences: yard(4.7, 8.3, 15, false, 2) }],
        ['w1000934628', 'R', { fences: yard(4.7, 8.3, 15) }],
        ['w172649497', 'R', { fences: yard(4.7, 8.3, 15, false, 3) }],
      ],
    },
    // 82 to 76 and 29 to 35 stand either side of a parking court.
    {
      type: 'estateRow',
      ...storeInside(4.2),
      edge: 0,
      eaves: 5.1,
      ridge: 7.2,
      plot: 4,
      homes: [
        ['w1000934618', 'R', { fences: yard(4.2, 8.3, 17, true) }],
        ['w1000934619', 'R', { fences: yard(4.2, 8.3, 17, false, 2) }],
        ['w1000934620', 'R', { fences: yard(4.2, 8.3, 17, false, 1) }],
        ['w172649506', 'R', { fences: yard(4.2, 8.3, 17, false, 3) }],
      ],
    },
    {
      type: 'estateRow',
      ...storeFirst(4.3),
      edge: 2,
      eaves: 5.1,
      ridge: 7.3,
      plot: 4,
      homes: [
        ['w172649508', 'L', { fences: yard(4.3, 8.4, 14.5, true, 1) }],
        ['w1000934617', 'L', { fences: yard(4.3, 8.4, 14.5, false, 3) }],
        [
          'w1000934616',
          'L',
          {
            add: [...porch(0.08, 2.3), { at: [0.7, 3.4, 8.4, 10.3], wing: { eaves: 2.7, wall: estateBrick } }],
            fences: yard(4.3, 8.4, 14.5),
          },
        ],
        ['w1000934615', 'L', { fences: yard(4.3, 8.4, 14.5, false, 2) }],
      ],
    },
    // 42 to 48, 11 to 19 and 21 to 27: two houses on each front of a block.
    {
      type: 'estateRow',
      ...quarter(5.4, 4.8),
      edge: 3,
      plot: 4,
      homes: [
        ['w1000934623', 'L'],
        ['w1000934621', 'L', { plot: 2.4 }],
      ],
    },
    {
      type: 'estateRow',
      ...quarter(5.4, 4.8),
      edge: 1,
      plot: 4,
      homes: [
        ['w1000934622', 'L'],
        ['w1000934624', 'L'],
      ],
    },
    {
      type: 'estateRow',
      ...quarter(5.3, 4.8),
      edge: 1,
      plot: 2.5,
      homes: [
        ['w1000934633', 'L'],
        ['w1000934636', 'L'],
      ],
    },
    {
      type: 'estateRow',
      ...quarter(5.3, 4.8),
      edge: 3,
      plot: 1.6,
      homes: [
        ['w1000934635', 'L'],
        ['w1000934634', 'L'],
      ],
    },
    {
      type: 'estateRow',
      ...quarter(5.7, 4.8),
      edge: 0,
      plot: 3,
      homes: [
        ['w1000934638', 'L'],
        ['w1000934639', 'L'],
      ],
    },
    {
      type: 'estateRow',
      ...quarter(5.7, 4.8),
      edge: 2,
      plot: 3,
      homes: [
        ['w1000934640', 'L'],
        ['w1000934637', 'L'],
      ],
    },
    // Council flats, two in each outline.
    {
      type: 'postWarSemi',
      ...councilFlats,
      edge: 3,
      eaves: 5.2,
      ridge: 7.75,
      garden: 'fence',
      drive: 'none',
      homes: [
        ['w172649501', 'LR', flatsRight],
        ['w172649496', 'LR', flatsLeft],
      ],
    },
    {
      type: 'postWarSemi',
      ...councilFlats,
      edge: 3,
      eaves: 5.2,
      ridge: 7.8,
      garden: 'fence',
      drive: 'none',
      homes: [
        ['w172649507', 'LR', flatsRight],
        ['w172649500', 'LR', flatsLeft],
      ],
    },
    {
      type: 'postWarSemi',
      ...councilFlats,
      edge: 1,
      eaves: 5.2,
      ridge: 7.7,
      garden: 'fence',
      drive: 'front',
      homes: [
        ['w172644874', 'LR', flatsRight],
        ['w172644875', 'LR', flatsLeft],
      ],
    },
    {
      type: 'postWarSemi',
      ...councilFlats,
      edge: 1,
      eaves: 5.1,
      ridge: 7.6,
      garden: 'hedge',
      drive: 'front',
      homes: [
        ['w172644878', 'LR', flatsRight],
        ['w172644879', 'LR', flatsLeft],
      ],
    },
    // Garages of the estate north of 76, and four more behind the tall flats.
    {
      type: 'garage',
      wall: estateBrick,
      cover: estateRoof,
      trim: dark,
      gutter: dark,
      paint: '#e4e2da',
      roof: 'gable',
      homes: [
        // The service way passes below the roof between these two and the end of 76.
        [
          'w172654075',
          'CC',
          {
            edge: 2,
            eaves: 2.4,
            ridge: 3.4,
            depth: 5.75,
            side: {
              eaves: 2.6,
              ridge: 3.1,
              roof: 'cross',
              open: 2.3,
              posts: true,
              cover: estateRoof,
              wall: estateBrick,
            },
          },
        ],
        ['w172654071', 'CCCC', { edge: 0, eaves: 2.6, ridge: 3.9 }],
      ],
    },
  ],
} satisfies StreetStudy
