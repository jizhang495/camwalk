import type { StreetStudy } from '../streetStudies'

// The old alignment of Chesterton Road at Elizabeth Way. Footprints
// from OSM, roof ranges from the EA metre composite where present.
// The committee's description of this side in 2019, pp.1–2
// https://democracy.cambridge.gov.uk/mgConvert2PDF.aspx?ID=46252
// The projecting gables and bays carry on towards the roundabout.
// Positions of openings, exact finishes, rear heights and garden
// divisions are estimates. Use the adjoining ridge where the survey
// misses the narrow guest house immediately west of the corner.
const red = 'brick:#995f49'
const buff = 'gault:#b7a27a'
const stone = 'render:#e3d8c0'
const slate = 'slate:#636467'
export default {
  homes: [
    {
      type: 'gabledVilla',
      edge: 6,
      eaves: 5.7,
      ridge: 9.4,
      depth: 10.85,
      wall: buff,
      band: red,
      stack: 'both',
      pots: 4,
      bay: { twin: true, wide: 3, at: 0.77, lights: 2 },
      upperWindows: [[0.5, 1.25, 1]],
      rear: [
        [10.6, [5.2, 6.96, 'gable']],
        [5.6, [4.7, 6.2, 'cross']],
        [4.3, 2.9],
      ],
      garden: 'wall',
      paving: 'gravel',
      drive: 'front',
      crested: false,
      porch: 'none',
      homes: [['w166372187', 'C', { paint: '#344958' }]],
    },
    {
      type: 'gabledVilla',
      edge: 6,
      eaves: 6.7,
      ridge: 9.3,
      depth: 12.1,
      wall: buff,
      band: red,
      stackWall: buff,
      bay: { shape: 'square', wide: 3.1, at: 0.68, lights: 2 },
      upperWindows: [[0.22, 1.13, 1]],
      garden: 'privet',
      piers: 'cap',
      rear: [5.3, 6.92, 'gable'],
      homes: [
        ['w166372155', 'RL', { each: { 0: { paint: '#30594f' }, 1: { paint: '#743b32', garden: 'wall' } } }],
      ],
    },
    {
      type: 'stoneBayVilla',
      edge: 2,
      eaves: 7.6,
      ridge: 9.5,
      depth: 10.2,
      wall: buff,
      band: red,
      heads: [3.14, 6.73],
      tall: [1.92, 1.85],
      bandAt: [3.5, 4.32, 6.89],
      bay: { wide: 3.1, at: 0.68, lights: 2 },
      upperWindows: [[0.22, 1.05, 1]],
      rear: [5.46, 6.8, 'cross'],
      garden: 'wall',
      paving: 'tiles',
      homes: [['w166372157', 'R', { paint: '#293d44' }]],
    },
    {
      type: 'battlementVilla',
      edge: 2,
      eaves: 6.6,
      ridge: 9.1,
      depth: 10.45,
      wall: 'painted:#e8e2d4',
      band: stone,
      stackWall: red,
      upperWindows: [
        [0.2, 1.05, 1],
        [0.69, 1.96, 2],
      ],
      bay: { at: 0.69, wide: 3.1 },
      rear: [
        [5.5, [5.52, 6.85, 'cross']],
        [4.1, 3],
      ],
      garden: 'beds',
      drive: 'front',
      paving: 'block',
      homes: [['w166372200', 'L', { paint: '#3d5458' }]],
    },
  ],
  blocks: [
    // Crossways, at the eastern end of the row. Two floors of painted
    // brick under slate, two-storey addition, low link, newer two-storey
    // return and store. Low wall with rails on the Chesterton Road side.
    // https://democracy.cambridge.gov.uk/documents/s70830/25-03201-FUL%20Crossways%20House%20Final.pdf
    // Site description §2.2 (2025). Estimate the heights and the position
    // of each roof break from the steps in the plan. No use or name signs.

    [
      'w166372205',
      'courtFlats',
      {
        front: 10,
        floors: 2,
        eaves: 6.55,
        ridge: 9.16,
        wall: 'painted:#ece5d6',
        cover: slate,
        lintel: stone,
        bands: [],
        canopy: 'hood',
        door: '#354548',
        glazing: 'bars',
        usual: ['w'],
        pitch: 3.5,
        head: 2.64,
        walls: {
          10: ['CnC', 'CDC'],
          9: ['wwwwwww.....', 'wwwwwwwwsssw'],
          13: ['wwwww', 'wnwww'],
          1: ['....', 'sLss'],
          3: ['....ww', 'G.wdww'],
          4: ['....', 'GLLG'],
          7: ['www', 'wnw'],
        },
        widths: { 10: [1.2, 0.9, 1.2] },
        bay: [2.57, 0.72],
        bars: [
          { at: [-0.7, 10.6, -0.35, 10.8], ridges: 'along' },
          { at: [-1.3, 12.65, 7.25, 23.55], ridges: 'across', eaves: 5.65, ridge: 7.72, roof: 'hip' },
          { at: [-1.93, 4.13, 22.7, 39.1], roof: 'flat', eaves: 3.21, ridge: 3.21 },
          { at: [-1.55, 11.3, 36.62, 50.45], roof: 'hip', eaves: 5.62, ridge: 7.45 },
          { at: [-3.77, 10.6, 50.12, 57.3], roof: 'flat', eaves: 2.84, ridge: 2.84 },
        ],
        stacks: [
          [0.89, 5.26, 3],
          [9.42, 5.26, 3],
        ],
        stackWall: red,
        fences: [
          ['rail', [0, -1.4], [4.27, -1.4], 0.85],
          ['rail', [6.25, -1.4], [8.96, -1.4], 0.85],
        ],
        paths: [
          [
            [5.24, 0],
            [5.24, -2.83],
          ],
        ],
      },
    ],
    [
      'w166372201',
      'courtFlats',
      {
        front: 2,
        floors: 3,
        eaves: 8.4,
        ridge: 10.6,
        wall: buff,
        cover: slate,
        lintel: stone,
        bands: [
          [2.87, 0.15, red],
          [5.64, 0.15, red],
        ],
        gablets: [
          [2, 0.16, 3.8],
          [2, 0.84, 3.8],
        ],
        walls: { 2: ['WwnwW', 'WwnwW', 'WwDwW'], 0: ['wwnww'] },
        widths: { 2: [1.45, 1, 0.92, 1, 1.45] },
        usual: ['w'],
        stacks: [
          [1.3, 5.2, 3],
          [12.3, 5.2, 3],
        ],
        stackWall: buff,
        canopy: 'hood',
        glazing: 'bars',
        door: '#374f48',
      },
    ],
    // Recessed threshold flanked by two shallow front gables.
    [
      'w166372163',
      'courtFlats',
      {
        front: 4,
        floors: 2,
        eaves: 6.8,
        ridge: 8.9,
        wall: red,
        cover: slate,
        bands: [
          [3.3, 0.16, buff],
          [4.02, 0.15, buff],
        ],
        lintel: stone,
        glazing: 'bars',
        head: 2.72,
        walls: { 4: ['ww'], 6: ['n', 'D'], 8: ['ww'], 2: ['wwww'] },
        gablets: [
          [4, 0.5, 4.6, 1.8],
          [8, 0.5, 4.25, 1.8],
        ],
        canopy: 'none',
        door: '#394759',
        usual: ['w'],
      },
    ],
  ],
} satisfies StreetStudy
