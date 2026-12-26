import type { StreetStudy } from '../streetStudies'

// Chesterton Hall Crescent, from Chantry Close round the bend to the cycleway.
// OSM outlines at b4224293. EA 1 m regional composite (2022 edition, flight
// unknown) for the roof ranges. Match each pair above the Cam, taking the
// other half's height for w190914673, w190914668 and w166372182.
//
// Cambridge North Area Committee, 28 August 2014, p. 23, plot sizes and mix.
// https://democracy.cambridge.gov.uk/documents/g2644/Public%20reports%20pack%2028th-Aug-2014%2018.00%20North%20Area%20Committee.pdf
// West side precedents, sale particulars viewed 26 December 2026. No. 19
// has gault with red dressings, paired doors, tiled path and a slate roof.
// No. 25 has red brick, a dark timbered gable and a low bay behind a wall.
// https://alto2-live.s3.amazonaws.com/LIBBrc2QFTr1GA5MGOIsOxYcJeg/xfnrP-ePUKEGHkydjjNIuLF7Xu4/Brochure/%5B0%5D/bj972r_870KVunFBxBhYZg.pdf
// https://alto3-alto-media.s3.amazonaws.com/Hc9BvD_P1m36BO2-QHtP1xHU5mI/SqgNf124z7v6SQ83kYcFM5BNnPE/Brochure/%5B0%5D/ahc2sDi7bEi1_EMON52eCQ.pdf
// Square bays and slate on a semi: https://www.onthemarket.com/details/13550734/
// The map gives no house numbers. Bay and porch patterns, lofts, individual
// doors, driveways and planting are estimates, as are the rear roof breaks.
const red = 'brick:#995946'
const buff = 'gault:#bea97e'
const lime = 'render:#e3dece'

export default {
  homes: [
    // West side, looking up the road. Its next half to the south is in e6n10.
    {
      type: 'stoneBayVilla',
      edge: 0,
      eaves: 6.4,
      ridge: 8.9,
      depth: 9.5,
      rear: [5.5, 6.8, 'gable'],
      bay: { shape: 'square', wide: 3, lights: 2, at: 0.69 },
      garden: 'privet',
      homes: [['w190914669', 'L', { paint: '#33453f' }]],
    },
    {
      type: 'verandaVilla',
      levels: [9, 11.5],
      depth: 9.5,
      wall: 'brick:#a5664d',
      gardenWall: red,
      quoins: false,
      porch: 'lean',
      bay: { wide: 3.2, at: 0.7, lights: 3 },
      upperWindows: [
        [0.2, 1.05, 1],
        [0.67, 2.05, 2],
      ],
      homes: [
        [
          'w190914668',
          'R',
          {
            edge: 0,
            rear: [
              [4.5, [5.1, 6.4, 'gable']],
              [5, 2.85],
            ],
            drive: 'side',
            paint: '#486471',
          },
        ],
        ['w190914665', 'L', { edge: 2, garden: 'hedge', rear: [5.2, 6.5, 'gable'], paint: '#56332d' }],
      ],
    },
    {
      type: 'stoneBayVilla',
      levels: [10, 12.1],
      depth: 9.55,
      wall: buff,
      garden: 'privet',
      piers: 'cap',
      bay: { shape: 'square', wide: 3.4, at: 0.7, lights: 2, out: 1 },
      upperWindows: [[0.25, 1.75, 2]],
      crested: true,
      bandAt: [3.25, 3.95, 5.95],
      porch: 'recess',
      doorHead: lime,
      homes: [
        [
          'w190914672',
          'R',
          { edge: 2, paint: '#336280', drive: 'side', rear: [5.5, 6.9, 'gable'], loft: ['lights'] },
        ],
        [
          'w190914671',
          'L',
          {
            edge: 0,
            paint: '#30393a',
            rear: [
              [5.2, [5.65, 6.9, 'gable']],
              [4, [2.55, 3.35, 'lean']],
            ],
          },
        ],
      ],
    },
    // The recessed north part of the L has an elevation to the street too.
    {
      type: 'gabledVilla',
      edge: 1,
      eaves: 6.6,
      ridge: 9.1,
      depth: 15.2,
      crown: 3.7,
      roof: 'hip',
      side: {
        eaves: 6.25,
        ridge: 8.6,
        roof: 'hip',
        walls: {
          front: {
            lower: [
              [0.26, 1.55, 2],
              [0.74, 1.55, 2],
            ],
            upper: [
              [0.26, 1.4, 2],
              [0.74, 1.4, 2],
            ],
          },
        },
      },
      bay: false,
      lower: [[0.66, 2.15, 3]],
      upperWindows: [
        [0.19, 0.8, 1],
        [0.66, 1.75, 2],
      ],
      gables: [{ wide: 3.55, wall: buff }],
      crested: false,
      porch: 'recess',
      doorStyle: 'panel',
      pots: 3,
      drive: 'front',
      paving: 'gravel',
      garden: 'open',
      divider: 'wall',
      bins: false,
      homes: [['w166372191', 'R', { paint: '#703b32' }]],
    },
    {
      type: 'stoneBayVilla',
      levels: [9.9, 11.9],
      depth: 11.4,
      bay: { wide: 2.95, at: 0.68, shape: 'square', lights: 2 },
      rear: [
        [6, [5.6, 6.75, 'gable']],
        [5, 2.8],
      ],
      garden: 'wall',
      homes: [
        ['w190914674', 'R', { edge: 3, paint: '#325647', loft: ['light'] }],
        ['w190914673', 'L', { edge: 1, paint: '#333b43', drive: 'side', garden: 'privet' }],
      ],
    },
    // Two separate roofs turn towards the bend.
    {
      type: 'gabledVilla',
      edge: 1,
      wall: red,
      stackWall: red,
      gardenWall: red,
      cover: 'plain:#634c42',
      gables: [{ wide: 4.25, wall: lime, timber: '#44352f' }],
      crested: false,
      porch: 'recess',
      upperWindows: [
        [0.21, 1.1, 2],
        [0.68, 1.95, 3],
      ],
      bay: { storeys: 1, wide: 3, at: 0.68, lights: 3 },
      drive: 'front',
      paving: 'gravel',
      homes: [
        ['w166372185', 'R', { eaves: 6.6, ridge: 8.7, paint: '#303838' }],
        [
          'w166372175',
          'L',
          {
            eaves: 6.7,
            ridge: 8.9,
            paint: '#2c4849',
            bay: { shape: 'square' },
            garden: 'privet',
            footway: 6.15,
            crossing: 5.23,
          },
        ],
      ],
    },
    {
      type: 'gabledVilla',
      edge: 1,
      levels: [10.5, 13.25],
      depth: 9.8,
      rear: [5.65, 7.25, 'gable'],
      bay: { at: 0.68, shape: 'square', wide: 3.35, lights: 2, top: 'flat' },
      gables: [{ wide: 4.3, out: 0.8, wall: buff, window: [1.2, 2, 1] }],
      upperWindows: [[0.25, 1.6, 2]],
      garden: 'privet',
      piers: 'cap',
      drive: 'side',
      homes: [
        ['w190914675', 'R', { paint: '#244060', loft: ['light'] }],
        ['w166372197', 'L', { paint: '#50352f', garden: 'rail' }],
      ],
    },
    {
      type: 'stoneBayVilla',
      levels: [10.65, 12.9],
      depth: 10,
      rear: [5.6, 6.8, 'gable'],
      bay: { at: 0.7, wide: 3.15, lights: 2 },
      doorStyle: 'panel',
      garden: 'hedge',
      homes: [
        ['w190914676', 'R', { edge: 1, paint: '#333e32', drive: 'front' }],
        ['w190914654', 'L', { edge: 3, paint: '#774337', garden: 'wall', loft: ['lights'] }],
      ],
    },
    {
      type: 'verandaVilla',
      edge: 3,
      depth: 11,
      eaves: 6.4,
      ridge: 8.6,
      rear: [5.4, 6.8, 'gable'],
      bay: { at: 0.72, wide: 3.1 },
      upperWindows: [
        [0.19, 1.1, 1],
        [0.69, 2.15, 2],
      ],
      garden: 'privet',
      homes: [['w166372198', 'R', { paint: '#4d4339' }]],
    },

    // East side, from the north back to Chantry Close.
    {
      type: 'stoneBayVilla',
      edge: 5,
      depth: 10.4,
      eaves: 6.3,
      ridge: 8.7,
      roof: 'hip',
      rear: [5.4, 6.9, 'gable'],
      bay: { twin: true, wide: 2.9, at: 0.78, shape: 'square', lights: 2 },
      upperWindows: [[0.5, 1.05, 1]],
      garden: 'privet',
      drive: 'side',
      paving: 'gravel',
      homes: [['w166372193', 'C', { paint: '#394b3e' }]],
    },
    {
      type: 'battlementVilla',
      levels: [9.8, 11.7],
      depth: 9.95,
      bay: { at: 0.69, top: 'parapet' },
      garden: 'wall',
      homes: [
        [
          'w166372182',
          'R',
          {
            edge: 9,
            paint: '#2a475f',
            rear: [
              [4, 2.8],
              [12, [2.6, 3.9, 'hip']],
            ],
          },
        ],
        ['w190914069', 'L', { edge: 3, paint: '#683934', rear: [5.4, 6.8, 'gable'], garden: 'hedge' }],
      ],
    },
    {
      type: 'verandaVilla',
      levels: [9.45, 11.65],
      depth: 10.7,
      garden: 'privet',
      bay: { at: 0.69, wide: 2.75 },
      upperWindows: [
        [0.21, 0.92, 1],
        [0.69, 1.7, 2],
      ],
      rear: [
        [5.4, [5.35, 6.45, 'gable']],
        [4, 2.7],
      ],
      homes: [
        ['w166372179', 'R', { edge: 5, paint: '#536765' }],
        ['w190914070', 'L', { edge: 3, paint: '#533638', drive: 'front', paving: 'block' }],
      ],
    },
    {
      type: 'stoneBayVilla',
      edge: 3,
      levels: [9.85, 12.3],
      depth: 9.9,
      rear: [5.5, 6.7, 'gable'],
      wall: buff,
      bay: { shape: 'square', at: 0.68, lights: 2 },
      garden: 'wall',
      homes: [
        ['w166372166', 'R', { paint: '#433c35' }],
        ['w190914071', 'L', { paint: '#2c4a5b', garden: 'privet', loft: ['light'] }],
      ],
    },
    {
      type: 'battlementVilla',
      levels: [9.6, 11.6],
      depth: 9.4,
      rear: [5.3, 6.5, 'gable'],
      garden: 'hedge',
      bay: { top: 'hip', shape: 'square', at: 0.68 },
      homes: [
        ['w166372194', 'R', { edge: 5, paint: '#354639', loft: ['light'] }],
        ['w190914072', 'L', { edge: 3, paint: '#734034', garden: 'wall' }],
      ],
    },
    {
      type: 'stoneBayVilla',
      levels: [9.75, 11.75],
      depth: 9.05,
      rear: [
        [6.1, [5.4, 6.6, 'gable']],
        [5, 2.8],
      ],
      bay: { shape: 'square', wide: 2.45, at: 0.69, lights: 2 },
      garden: 'wall',
      homes: [
        ['w166372158', 'R', { edge: 3, paint: '#404755' }],
        ['w190914068', 'L', { edge: 5, paint: '#395855', garden: 'privet', bay: { wide: 3 } }],
      ],
    },
  ],
} satisfies StreetStudy
