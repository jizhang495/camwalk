import type { StreetStudy } from '../streetStudies'

// Alpha Road and both ends of East Hertford Street. The 2013 Castle &
// Victoria Road appraisal, pp 25–26, places cream brick infill on the
// south side of the link and villa pairs and terraces on the older street.
// https://greatercambridgeplanning-uat.azurewebsites.net/media/4eqbltno/castle-and-victoria-road-conservation-area-appraisal-2012_with-addendum-2013.pdf#page=26
// OpenStreetMap and EA regional 1 m composite at 774e0cc2a, read 26 Dec 2026.
// Fit each pair to the range of both halves. Door sides, the number of
// doors in the long outlines, render, rear additions and boundaries estimated.
export default {
  homes: [
    // Upper end on the east side, looking north-east.
    {
      type: 'stoneBayRow',
      edge: 3,
      road: 'w3994576',
      eaves: 6.95,
      ridge: 8.75,
      depth: 8.3,
      heads: [2.85, 5.95],
      tall: [1.85, 1.72],
      panes: [2, 1],
      garden: 'paved',
      bay: { out: 0.46, wide: 2.22, moulded: true },
      outrigger: false,
      homes: [
        ['w430553305', 'R', { wall: 'gault:#ac9c7c', paint: '#2c464f' }],
        ['w136107231', 'L', { paint: '#365b54', loft: ['light'] }],
        ['w430553291', 'R', { eaves: 6.73, ridge: 8.43, paint: '#693f37', coat: 'painted:#e9e1d4' }],
        ['w136107239', 'L', { eaves: 6.73, ridge: 8.43, wall: 'gault:#b4a17b', paint: '#262b30' }],
      ],
    },
    {
      type: 'lintelRow',
      edge: 3,
      road: 'w3994576',
      eaves: 6.4,
      ridge: 8.6,
      depth: 7.5,
      heads: [2.64, 5.5],
      tall: [1.76, 1.57],
      panes: [2, 1],
      porch: 'round',
      scraper: true,
      outrigger: false,
      homes: [
        ['w430553271', 'R', { paint: '#193c4d', roofLights: [0.32] }],
        ['w136107237', 'L', { paint: '#405645', lintel: 'render:#d4c7b2' }],
        ['w430553232', 'R', { eaves: 6.88, ridge: 8.8, depth: 8.68, paint: '#702d2a', heads: [2.89, 6] }],
        [
          'w136107257',
          'L',
          { eaves: 6.88, ridge: 8.8, depth: 8.68, paint: '#454d51', heads: [2.89, 6], panes: [1, 1] },
        ],
        [
          'w136107255',
          'R',
          {
            edge: 5,
            eaves: 5.9,
            ridge: 8.2,
            depth: 7.67,
            rear: [4.85, 6.3, 'gable'],
            wall: 'gault:#b1a284',
            paint: '#46655c',
          },
        ],
      ],
    },
    {
      type: 'bandedRow',
      road: 'w3994576',
      garden: 'paved',
      panes: [2, 1],
      outrigger: false,
      homes: [
        [
          'w136107256',
          'RLRL',
          {
            edge: 3,
            eaves: 6.1,
            ridge: 7.5,
            heads: [2.6, 5.33],
            each: {
              0: { paint: '#4d5e52' },
              1: { paint: '#386273', coat: 'painted:#e8e0d5' },
              2: { paint: '#7a3730', porch: 'round' },
              3: { paint: '#27272a', cogged: 'eaves' },
            },
          },
        ],
        [
          'w136107267',
          'R',
          {
            edge: 5,
            floors: 3,
            eaves: 7.6,
            ridge: 9.1,
            depth: 9.6,
            paint: '#292d37',
            heads: [2.26, 4.67],
            tall: [1.47, 1.33],
          },
        ],
      ],
    },
    // Reversed frontage across the road, then the corner seen end-on
    // from East Hertford Street. The side walls there have no entrances.
    {
      type: 'stoneBayRow',
      road: 'w3994576',
      edge: 1,
      outrigger: false,
      heads: [2.67, 5.55],
      garden: 'wall',
      homes: [
        [
          'w136107244',
          'R',
          { edge: 2, eaves: 6.9, ridge: 8.9, paint: '#62513f', loft: ['light'], paving: 'tiles' },
        ],
        ['w136107234', 'L', { eaves: 6.3, ridge: 8.2, paint: '#364a5a', garden: 'rail' }],
        [
          'w136107272',
          'LRL',
          {
            eaves: 6.5,
            ridge: 8.2,
            paint: '#294153',
            panes: [2, 1],
            each: { 1: { coat: 'render:#eddcc3', paint: '#742e27' }, 2: { paint: '#374b41' } },
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      road: 'w3994576',
      edge: 1,
      outrigger: false,
      stack: 'none',
      homes: [
        [
          'w136107270',
          'L',
          {
            eaves: 5.6,
            ridge: 6.8,
            wall: 'gault:#c8b588',
            garden: 'open',
            paint: '#856147',
            lower: [[0.62, 2.72, 3]],
            upperWindows: [
              [0.23, 1.3, 2],
              [0.7, 2, 3],
            ],
            glazing: 'top',
            porch: 'hood',
          },
        ],
      ],
    },
    {
      type: 'lintelRow',
      edge: 2,
      wall: 'gault:#d5bf92',
      cover: 'concrete:#655452',
      glazing: 'top',
      heads: [2.52, 5.45],
      stack: 'none',
      outrigger: false,
      porch: 'hood',
      doorStyle: 'half',
      lower: [[0.66, 1.67, 2]],
      upperWindows: [
        [0.21, 1, 1],
        [0.66, 1.62, 2],
      ],
      homes: [
        ['w175419994', 'L', { floors: 3, eaves: 8.2, ridge: 9.2, paint: '#584434' }],
        ['w175420012', 'RL', { eaves: 6.7, ridge: 9.6, paint: '#3b5a52', each: { 0: { paint: '#2d495a' } } }],
        [
          'w175420011',
          'RLRL',
          {
            edge: 3,
            road: 'w3994572',
            eaves: 6.7,
            ridge: 8.9,
            paint: '#5a3b34',
            each: { 1: { paint: '#294539' }, 3: { paint: '#516479' } },
          },
        ],
      ],
    },
  ],
  blocks: [
    [
      'w175420010',
      'store',
      {
        front: 4,
        floors: 2,
        roof: 'gable',
        eaves: 5.2,
        ridge: 7.5,
        wall: 'gault:#d3b786',
        cover: 'concrete:#60534f',
        walls: { 4: ['Ww', 'WD'], 6: ['w', 'D'], 2: ['ww', 'wF'], 0: ['n'] },
        door: '#504438',
      },
    ],
    [
      'w136107271',
      'store',
      {
        front: 1,
        floors: 2,
        roof: 'hip',
        eaves: 5.6,
        ridge: 6.9,
        wall: 'gault:#c8b185',
        cover: 'concrete:#74655d',
        frame: '#fbf6e9',
        door: '#3d5662',
        walls: { 1: ['WwnwW', 'WwDwW'], 3: ['WwWwW'], 0: ['ss'], 2: ['w.'] },
        canopy: 'slab',
      },
    ],
  ],
} satisfies StreetStudy
