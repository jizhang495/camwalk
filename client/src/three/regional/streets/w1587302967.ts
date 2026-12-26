import type { StreetStudy } from '../streetStudies'

// Milton Road west side, between the student courts and Westbrook Drive.
// OSM gives paired rear wings and gabled and side-hipped ends, with
// Environment Agency 1 m regional roof ranges (774e0cc2a, 26 Dec 2026).
// The bayed Edwardian house and deep drives on this street are also seen
// in https://www.onthemarket.com/details/16583320/ . Use as a local type
// only. Paired ridge levels adjusted together. Finishes, doors, drive
// positions, loft conversions, garden edges and rear rooflines estimated.
export default {
  homes: [
    {
      type: 'tallBaySemi',
      roof: 'hip',
      depth: 7.95,
      eaves: 5.47,
      ridge: 7.86,
      edge: 2,
      wall: 'brick:#9b6452',
      upper: 'render:#e6dcc7',
      split: 2.93,
      heads: [2.43, 4.94],
      drive: 'front',
      paving: 'gravel',
      garden: 'open',
      rear: [4.95, 6.02, 'hip'],
      flatBacks: true,
      bay: { wide: 2.23, out: 0.73, lights: 3 },
      porch: 'arch',
      homes: [
        ['w176772097', 'R', { edge: 0, paint: '#51504b' }],
        ['w176772101', 'L', { paint: '#293b39', paving: 'block' }],
      ],
    },
    {
      type: 'stoneBayVilla',
      edge: 2,
      eaves: 6.18,
      ridge: 8.28,
      depth: 8.6,
      drive: 'front',
      garden: 'wall',
      rear: [5.13, 6.41, 'gable'],
      paving: 'gravel',
      roof: 'gable',
      flatBacks: true,
      homes: [
        ['w176772094', 'L', { paint: '#264052', bay: { wide: 2.85 }, garden: 'privet', loft: ['light'] }],
        ['w176772103', 'R', { edge: 0, paint: '#5d3829', wall: 'gault:#b29a71', paving: 'block' }],
      ],
    },
    {
      type: 'roofedBayRow',
      edge: 2,
      depth: 8.65,
      eaves: 5.9,
      ridge: 8.2,
      heads: [2.57, 5.18],
      garden: 'wall',
      drive: 'front',
      outrigger: false,
      rear: [4.98, 6.12, 'gable'],
      paving: 'gravel',
      wall: 'gault:#bba984',
      stack: 'door',
      bay: { wide: 2.65, out: 0.75, lights: 2 },
      homes: [
        ['w176772090', 'L', { paint: '#603335', garden: 'privet', sideLight: true }],
        [
          'w176772102',
          'R',
          {
            edge: 0,
            paint: '#193c39',
            rear: [
              [7, [5.1, 6.15, 'gable']],
              [8, [2.67, 3.24, 'lean']],
            ],
            loft: ['light'],
          },
        ],
        ['w176772099', 'L', { paint: '#283545', depth: 8.2, paving: 'block', eaves: 5.84, ridge: 8.12 }],
        [
          'w176772095',
          'R',
          { edge: 0, depth: 8.2, paint: '#693a2e', eaves: 5.84, ridge: 8.12, garden: 'open' },
        ],
      ],
    },
    {
      type: 'quoinedSemi',
      edge: 0,
      eaves: 5.7,
      ridge: 7.7,
      depth: 9.59,
      roof: 'hip',
      rear: [4.65, 5.78, 'hip'],
      garden: 'open',
      drive: 'front',
      paving: 'block',
      stack: 'both',
      homes: [
        [
          'w176772098',
          'L',
          { paint: '#254835', wall: 'gault:#b9a484', bay: { wide: 3.08, out: 0.91 }, loft: ['light'] },
        ],
      ],
    },
    // Two pairs on the south side of Westbrook Drive. The third level
    // in the map is treated as an attic in view of the low ridge returns.
    {
      type: 'lintelRow',
      edge: 1,
      road: 'w439772853',
      eaves: 7.28,
      ridge: 8.25,
      wall: 'brick:#a5765d',
      frame: '#383f43',
      glazing: 'plain',
      stack: 'none',
      porch: 'hood',
      heads: [2.86, 5.97],
      tall: [2.03, 1.97],
      lower: [[0.66, 2.26, 3]],
      upperWindows: [
        [0.22, 1.04, 1],
        [0.67, 1.92, 2],
      ],
      drive: 'front',
      garden: 'open',
      paving: 'block',
      outrigger: false,
      loft: ['lights'],
      homes: [
        ['w485473185', 'L', { paint: '#31483e', eaves: 6.86, ridge: 8.24 }],
        ['w485473184', 'R', { paint: '#344b60', eaves: 6.86, ridge: 8.24 }],
        ['w485473187', 'L', { paint: '#473c35', upper: 'render:#ddcfb6', split: 3.32 }],
        ['w485473188', 'R', { paint: '#623b22', upper: 'render:#ddcfb6', split: 3.32 }],
      ],
    },
  ],
  blocks: [
    [
      'w485473186',
      'store',
      {
        front: 1,
        floors: 2,
        roof: 'hip',
        eaves: 6.4,
        ridge: 8.8,
        cover: 'slate:#645f5a',
        wall: 'gault:#bdae8b',
        frame: '#ebe8da',
        canopy: 'gable',
        door: '#375445',
        walls: { 1: ['WwgWw', 'WwDWw'], 0: ['WwwW'], 2: ['s..s'], 3: ['wwWww'] },
      },
    ],
  ],
} satisfies StreetStudy
