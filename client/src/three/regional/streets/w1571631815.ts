import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// West side of Elizabeth Way from Montague to Lovers Walk. See the De
// Freville appraisal §5.77 (2020) on narrowing plots, buff brick with
// red dressings, plain ridges, slate roofs and replacement windows.
// https://www.greatercambridgeplanning.org/media/etxlayzq/de-freville-2020.pdf
// Heights follow the EA 2022 composite, front widths and rear steps the
// Dec 2026 map. Openings, rear slopes and garden boundaries estimated.
const red = 'brick:#975640'
const west = {
  edge: 0,
  road: 'w3994624',
  wall: 'gault:#b29e7b',
  cover: 'slate:#656970',
  crest: '#636161',
  stackBand: red,
  stackWall: 'gault:#a89777',
  pots: 6,
  band: red,
  bandAt: [2.93],
  lintel: red,
  doorStyle: 'fan',
  garden: 'wall',
  gardenWall: 'gault:#af9973',
  drive: 'none',
  paving: 'flags',
  outrigger: false,
} satisfies HomeChange
export default {
  homes: [
    {
      type: 'gaultTallBay',
      ...west,
      eaves: 5.43,
      ridge: 7.83,
      depth: 13.55,
      bay: { wide: 2.72, top: 'hip', moulded: true },
      lower: [[0.44, 1.1, 1]],
      upperWindows: [
        [0.18, 0.87, 1],
        [0.44, 1.1, 1],
      ],
      rear: [4.83, 6.48, 'gable'],
      garden: 'privet',
      porch: 'round',
      keystone: true,
      homes: [['w179632996', 'R', { paint: '#334852' }]],
    },
    {
      type: 'stoneBayRow',
      ...west,
      edge: 2,
      eaves: 6.05,
      ridge: 8.17,
      depth: 8.22,
      bay: { wide: 2.67, top: 'parapet', moulded: true },
      glazing: 'plain',
      rear: [
        [7.5, [5.31, 6.64, 'gable']],
        [11.6, [2.58, 3.48, 'lean']],
      ],
      homes: [['w179632974', 'L', { paint: '#5c332e' }]],
    },
    {
      type: 'redBayRow',
      ...west,
      eaves: 6.1,
      ridge: 8.35,
      depth: 9.19,
      heads: [2.52, 5.32],
      rear: [5.35, 6.49, 'shed'],
      bay: { top: 'hip' },
      homes: [
        ['w179632997', 'R', { paint: '#485853', doorStyle: 'panel', garden: 'privet' }],
        ['w179632979', 'L', { edge: 2, bay: { wide: 2.71 }, paint: '#55473e', glazing: 'plain' }],
      ],
    },
    {
      type: 'bandedRow',
      ...west,
      road: 'w1571631815',
      eaves: 6.25,
      ridge: 8.03,
      depth: 8.12,
      lower: [[0.66, 1.47, 2]],
      upperWindows: [
        [0.2, 0.76, 1],
        [0.67, 1.28, 2],
      ],
      heads: [2.5, 5.41],
      rear: [5.35, 6.51, 'shed'],
      glazing: 'top',
      homes: [
        ['w179632983', 'L', { paint: '#263f4b', garden: 'hedge' }],
        ['w179632957', 'R', { edge: 2, paint: '#372d2b' }],
      ],
    },
    {
      type: 'redArchRow',
      ...west,
      road: 'w1571631815',
      eaves: 6.32,
      ridge: 8.5,
      depth: 8.1,
      rear: [
        [5.4, [5.2, 6.4, 'shed']],
        [2.6, 2.84],
      ],
      homes: [['w179632991', 'L', { paint: '#355344', doorStyle: 'long' }]],
    },
    {
      type: 'plainRow',
      ...west,
      road: 'w1571631815',
      eaves: 6.23,
      ridge: 8.5,
      depth: 8.1,
      heads: [2.43, 5.2],
      rear: [
        [5.4, [5.2, 6.4, 'shed']],
        [2.6, 2.84],
      ],
      homes: [['w179632985', 'R', { paint: '#773831', glazing: 'plain' }]],
    },
  ],
  blocks: [
    [
      'w179632960',
      'gardenCourt',
      {
        front: 0,
        floors: 3,
        eaves: 7.5,
        ridge: 9.4,
        roof: 'gable',
        ridges: 'along',
        cover: 'slate:#61636a',
        lintel: red,
        wall: 'gault:#b29e77',
        bands: [
          [2.51, 0.14, red],
          [5.06, 0.14, red],
        ],
        canopy: 'hood',
        paths: false,
        walls: { 0: ['wgw', 'wDw'], 1: ['.sn.s'], 2: ['wnw'], 3: ['.ns.s'] },
        stacks: [[6.8, 8, 4]],
      },
    ],
    // Return behind the last two plots on Humberstone. Allow the party
    // walls to meet without opening windows onto the neighbour.
    [
      'w170216444',
      'gardenCourt',
      {
        front: 6,
        floors: 2,
        eaves: 6.2,
        ridge: 8.3,
        wall: 'gault:#b8a27b',
        cover: 'slate:#5d6067',
        lintel: red,
        bands: [[3.07, 0.16, red]],
        paths: false,
        usual: ['.'],
        walls: {
          1: ['nw'],
          2: ['wn'],
          3: ['W'],
          5: ['Wnw'],
          6: ['wnwwnww', 'wdwwdww'],
          7: ['nwn'],
          11: ['.ss.'],
        },
        stacks: [
          [5, 4, 4],
          [16, 4, 4],
        ],
        stackWall: 'gault:#ac9670',
      },
    ],
  ],
} satisfies StreetStudy
