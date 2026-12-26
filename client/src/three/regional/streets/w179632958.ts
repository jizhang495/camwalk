import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Humberstone Road south and north sides at the access to the back plots.
// De Freville appraisal §5.73, 2020. Red and buff bays, red arches, slate,
// terracotta cresting, tiled thresholds. Use the outline steps for the
// changes to lean-tos and two-storey rear wings along the street.
// https://www.greatercambridgeplanning.org/media/etxlayzq/de-freville-2020.pdf
// The EA 2022 surface gives the pitches and OSM Dec 2026 the party lines.
// Door colours, handing, upper lights and individual boundary types inferred.
const red = 'brick:#9e5742'
const common = {
  road: 'w3994649',
  edge: 3,
  wall: 'gault:#bca87d',
  cover: 'slate:#62666c',
  crest: '#ab5839',
  stackBand: red,
  stackWall: 'gault:#a39069',
  pots: 6,
  heads: [2.56, 5.33],
  band: red,
  bandAt: [2.9],
  doorStyle: 'stained',
  paving: 'tiles',
  gardenWall: red,
  garden: 'wall',
  drive: 'none',
  outrigger: false,
} satisfies HomeChange
export default {
  homes: [
    {
      type: 'redBayRow',
      ...common,
      depth: 9.8,
      eaves: 5.76,
      ridge: 8.77,
      wall: 'gault:#b9a27b',
      bay: { wide: 2.61, out: 0.77 },
      heads: [2.48, 5.13],
      rear: [
        [6.0, [5.06, 6.3, 'shed']],
        [8, [2.53, 3.19, 'lean']],
      ],
      homes: [
        ['w671819084', 'R', { paint: '#2a504d', loft: ['light'] }],
        ['w671819083', 'L', { paint: '#5a2a31', loft: ['lights'] }],
      ],
    },
    {
      type: 'stoneBayRow',
      ...common,
      depth: 10.7,
      eaves: 5.87,
      ridge: 8.12,
      heads: [2.53, 5.23],
      wall: 'brick:#a4684f',
      band: 'gault:#c0a47c',
      gardenWall: 'gault:#ab9672',
      bay: { top: 'hip', out: 0.7 },
      rear: [4.89, 6.18, 'shed'],
      homes: [
        ['w671819082', 'R', { paint: '#3a4149', doorStyle: 'long' }],
        [
          'w671819081',
          'L',
          {
            paint: '#5c302e',
            rear: [
              [4.95, [4.89, 6.18, 'shed']],
              [2.9, 2.89],
            ],
          },
        ],
      ],
    },
    {
      type: 'redBayRow',
      ...common,
      depth: 7.8,
      eaves: 6.24,
      ridge: 8.3,
      wall: 'gault:#c5ad80',
      porch: 'round',
      keystone: true,
      bay: { wide: 2.45, top: 'hip' },
      dentil: red,
      rear: [
        [4.1, [5.55, 6.8, 'shed']],
        [4.3, [2.61, 3.3, 'lean']],
      ],
      homes: [
        ['w671819080', 'R', { paint: '#2e4050' }],
        ['w671819079', 'L', { edge: 1, paint: '#786555', bay: { top: 'parapet' } }],
        ['w671819078', 'R', { paint: '#30493e', garden: 'privet' }],
      ],
    },
    {
      type: 'stoneBayRow',
      ...common,
      edge: 1,
      depth: 9.4,
      eaves: 5.95,
      ridge: 7.65,
      bay: { wide: 2.6, out: 0.68, top: 'parapet', moulded: true },
      rear: [5.15, 6.19, 'shed'],
      homes: [
        ['w671819121', 'L', { paint: '#2e4347' }],
        ['w671819122', 'R', { edge: 5, paint: '#6a302f' }],
      ],
    },
    {
      type: 'redBayRow',
      ...common,
      edge: 9,
      depth: 10.2,
      eaves: 5.34,
      ridge: 7.5,
      heads: [2.33, 4.87],
      rear: [
        [4.75, [4.7, 5.9, 'shed']],
        [4.7, [2.51, 3.07, 'lean']],
      ],
      homes: [['w671819123', 'L', { paint: '#3e4b55' }]],
    },
    {
      type: 'tallBayRow',
      ...common,
      edge: 5,
      depth: 10.28,
      eaves: 5.4,
      ridge: 8.32,
      heads: [2.36, 4.9],
      porch: 'round',
      bay: { wide: 2.73, out: 0.78, top: 'hip', moulded: true },
      garden: 'beds',
      rear: [
        [4.7, [4.9, 6.1, 'shed']],
        [4.65, 2.95],
      ],
      homes: [['w671819124', 'R', { paint: '#2b5245', loft: ['light'] }]],
    },
    {
      type: 'redBayRow',
      ...common,
      edge: 5,
      depth: 6.1,
      eaves: 5.4,
      ridge: 8.5,
      heads: [2.35, 4.89],
      upperWindows: [
        [0.16, 1.05, 1],
        [0.47, 1.04, 1],
        [0.78, 1.06, 1],
      ],
      bay: { wide: 3.11, lights: 2, top: 'hip' },
      rear: [5.02, 6.7, 'gable'],
      walls: {
        left: {
          lower: [[0.52, 0.93, 1]],
          upper: [
            [0.32, 0.82, 1],
            [0.7, 0.92, 1],
          ],
        },
      },
      homes: [['w170216473', 'R', { paint: '#743532', loft: ['lights'], garden: 'open' }]],
    },
  ],
  // Last front steps twice at the south corner. Each return follows the
  // actual outline, avoiding a bay across the mouth of the side path.
  blocks: [
    [
      'w671819076',
      'gardenCourt',
      {
        front: 3,
        floors: 2,
        eaves: 6.32,
        ridge: 8.23,
        wall: 'gault:#baa577',
        cover: 'slate:#615f63',
        lintel: red,
        bands: [[3.0, 0.14, red]],
        walls: { 0: ['.'], 1: ['n'], 2: ['s'], 3: ['ww', 'wd'], 4: ['.'], 5: ['W'], 6: ['s'], 7: ['wnwn'] },
        stacks: [[1.6, 3, 4]],
        paths: false,
      },
    ],
    [
      'w671819077',
      'gardenCourt',
      {
        front: 1,
        floors: 2,
        eaves: 6.8,
        ridge: 8.1,
        wall: 'gault:#b29a70',
        cover: 'slate:#656266',
        lintel: red,
        bands: [[3.1, 0.14, red]],
        walls: { 0: ['.'], 1: ['wWnw', 'wWdw'], 2: ['.'], 3: ['n'], 4: ['.'], 5: ['.'] },
        stacks: [[6.6, 3.2, 4]],
        paths: false,
      },
    ],
  ],
} satisfies StreetStudy
