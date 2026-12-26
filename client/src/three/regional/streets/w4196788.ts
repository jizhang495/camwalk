import type { StreetStudy } from '../streetStudies'

// Cockburn Street from Mill Road to the Argyle junction. Mapped plans
// and roof tags (774e0cc2a), EA 2022 composite, estimated heights at
// the saltbox flats. Compare the adjoining terrace context, 2019
// https://capturingcambridge.org/wp-content/uploads/2024/02/51-53_DAS-191019.pdf#page=5
// and Geograph 4849967. Colours, individual frontages and back rooms
// are inferred. Keep bays away from the houses tight to the footway.
export default {
  homes: [
    {
      type: 'stoneBayRow',
      edge: 0,
      homes: [
        [
          'w133151962',
          'C',
          {
            eaves: 6.1,
            ridge: 8,
            wall: 'gault:#bcab88',
            bay: { twin: true, at: 0.2 },
            stack: 'both',
            upperWindows: [
              [0.2, 1.07, 1],
              [0.5, 0.76, 1],
              [0.8, 1.07, 1],
            ],
            panes: [2, 1],
            garden: 'privet',
            paint: '#354838',
            outrigger: false,
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      edge: 0,
      homes: [
        [
          'w133151968',
          'RL',
          {
            eaves: 5.7,
            ridge: 7.5,
            wall: 'gault:#b8a47f',
            each: { 0: { paint: '#344c57', panes: [2, 1] }, 1: { coat: 'painted:#eae4d9', paint: '#5f303a' } },
          },
        ],
        [
          'w133151982',
          'RLRLRLRLR',
          {
            eaves: 5.8,
            ridge: 7.5,
            wall: 'gault:#b8a583',
            each: {
              0: { doorStyle: 'long', panes: [2, 1], paint: '#57333b' },
              1: { paint: '#294a48', loft: ['light'] },
              2: { coat: 'render:#e3dfd4' },
              3: { paint: '#2d3946', scraper: true },
              4: { wall: 'gault:#9e8967', panes: [1, 1] },
              5: { paint: '#7b4135', doorStyle: 'stained' },
              6: { paint: '#3d554d', loft: ['lights'] },
              7: { coat: 'painted:#e8e2d7', panes: [2, 1] },
              8: { paint: '#434247', scraper: true },
            },
          },
        ],
      ],
    },
    {
      type: 'lowBungalow',
      edge: 0,
      eaves: 4.3,
      ridge: 7.6,
      roof: 'gable',
      ridges: 'across',
      depth: 12.4,
      rear: 3.1,
      wall: 'gault:#ae9c7d',
      cover: 'slate:#64646a',
      garden: 'paved',
      drive: 'none',
      stack: 'far',
      gableWindows: [[0.5, 1.26, 2]],
      lower: [
        [0.22, 1.68, 3],
        [0.79, 1.68, 3],
      ],
      homes: [['w133151957', 'C', { paint: '#4b5243' }]],
    },
    {
      type: 'bandedRow',
      edge: 6,
      heads: [2.54, 5.23],
      homes: [
        [
          'w133151960',
          'RLRLRLR',
          {
            eaves: 6.3,
            ridge: 8,
            depth: 7.65,
            rear: 2.75,
            outrigger: false,
            each: {
              0: { paint: '#374451', panes: [2, 1] },
              1: { paint: '#7b3d31', scraper: true },
              2: { loft: ['light'] },
              3: { coat: 'painted:#dfdbcf', doorStyle: 'long' },
              4: { wall: 'gault:#b3a179' },
              5: { paint: '#25453a', panes: [1, 1] },
              6: { panes: [2, 1], doorStyle: 'stained' },
            },
          },
        ],
      ],
    },
    {
      type: 'redArchRow',
      edge: 4,
      eaves: 6.1,
      ridge: 7.8,
      depth: 7.85,
      outrigger: false,
      rear: [5.4, 7.13, 'gable'],
      homes: [
        [
          'w133151977',
          'RLRLRLRLRLRLR',
          {
            each: {
              0: { paint: '#263c45', panes: [2, 1] },
              1: { paint: '#825043' },
              2: { keys: true, doorStyle: 'stained' },
              3: { loft: ['light'], wall: 'gault:#b4a684' },
              4: { panes: [2, 1], scraper: true },
              5: { coat: 'painted:#e6e4dd', paint: '#324a41' },
              6: { paint: '#512d3d', loft: ['lights'] },
              7: { wall: 'gault:#aa9675', keys: true },
              8: { scraper: true, doorStyle: 'long' },
              9: { paint: '#28323d', panes: [1, 1] },
              10: { coat: 'render:#e1dbca', paint: '#425951' },
              11: { loft: ['light'], paint: '#853b32' },
              12: {
                panes: [2, 1],
                paint: '#2d414b',
                walls: {
                  right: {
                    lower: [
                      [0.33, 1.07, 1],
                      [0.71, 1.07, 1],
                    ],
                    upper: [
                      [0.33, 0.95, 1],
                      [0.71, 0.95, 1],
                    ],
                  },
                },
              },
            },
          },
        ],
      ],
    },
    {
      type: 'plainRow',
      edge: 3,
      road: 'w4196787',
      outrigger: false,
      homes: [
        ['w1447352082', 'R', { eaves: 5.2, ridge: 7.7, panes: [2, 1], paint: '#344743', garden: 'wall' }],
        // The long flank faces Cockburn. Put the principal door and ridge
        // on the return, then step down to the narrow two-storey wing.
        [
          'w133151985',
          'L',
          {
            eaves: 5.9,
            ridge: 7.4,
            depth: 7.65,
            rear: {
              eaves: 5.3,
              ridge: 6.7,
              roof: 'gable',
              walls: {
                right: {
                  lower: [
                    [0.18, 1, 1],
                    [0.5, 1.01, 1],
                    [0.8, 1.03, 1],
                  ],
                  upper: [
                    [0.18, 0.93, 1],
                    [0.5, 0.93, 1],
                    [0.8, 0.93, 1],
                  ],
                },
              },
            },
            wall: 'gault:#beaa82',
            paint: '#364450',
            walls: { right: { lower: [[0.58, 1.1, 1]], upper: [[0.58, 0.96, 1]] } },
          },
        ],
      ],
    },
  ],
  blocks: [
    [
      'w133151970',
      'courtFlats',
      {
        front: 0,
        floors: 2,
        eaves: 5.9,
        ridge: 8.22,
        ridgeAt: 4.6,
        rearEaves: 4.9,
        wall: 'gault:#b8a27a',
        cover: 'slate:#575e65',
        bands: [[2.89, 0.13, 'brick:#945d48']],
        walls: { 0: ['wnW', 'wdW'], 5: ['Wwnww', 'Wwnww'] },
        usual: ['sw'],
        overhang: 0.13,
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
