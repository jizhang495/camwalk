import type { StreetStudy } from '../streetStudies'

// South Gwydir Street, both sides looking towards Dales Brewery. The
// 2024 assessment §4.100 records gault brick, slate, two storeys and
// segmental and square fanlights. The street tour locates garden fronts
// and projecting bays at this end. Bay positions, finish, door handing
// and garden walls are estimates. No house numbers or occupants inferred.
// https://greatercambridgeplanning.org/media/seqfhqfu/cd240a-heritage-assessment-part-1.pdf#page=30
// https://www.theedkins.co.uk/jo/gwydir/tour.htm
//
// Use shared eave and ridge levels (metres over the Cam) near the median
// of the adjacent LiDAR estimates plus each foundation. Leave the taller
// plots and the mapped three-storey house w860363180 independent.
export default {
  // Towards the bollards at Hooper. Continue the pale brick and slate past
  // both junctions, but bring the west doors straight onto the footway.
  // Mill Road Conservation Area Appraisal (2011), pp. 39–40. Adjust the
  // lowest LiDAR eaves up to the neighbours' line on continuous ridges.
  // The exact repainting and positions of doors and roof lights are estimates.
  homes: [
    {
      type: 'plainRow',
      edge: 0,
      depth: 10.5,
      eaves: 5.25,
      ridge: 7.45,
      wall: 'gault:#b8a47d',
      garden: 'none',
      panes: [2, 1],
      scraper: true,
      outrigger: false,
      flatBacks: true,
      homes: [
        ['w860363268', 'L', { depth: 11, ridge: 8.2, paint: '#34423e' }],
        ['w860363269', 'R', { depth: 11, eaves: 5.75, ridge: 7.8, coat: 'painted:#e7e0d6' }],
        ['w860363270', 'L', { paint: '#416270' }],
        ['w860363271', 'R', { loft: ['light'], paint: '#804338' }],
        ['w860363272', 'L', { coat: 'painted:#eae4d8' }],
        ['w860363273', 'R', { eaves: 5.1, ridge: 7.2, paint: '#363944' }],
      ],
    },
    {
      type: 'lintelRow',
      edge: 2,
      depth: 9.55,
      eaves: 5.4,
      ridge: 7.65,
      wall: 'gault:#c3af88',
      motif: true,
      garden: 'open',
      paving: 'flags',
      flatBacks: true,
      outrigger: false,
      panes: [2, 1],
      homes: [
        ['w860363212', 'L', { paint: '#516354' }],
        ['w860363213', 'R', { paint: '#3d4651' }],
        ['w134412983', 'L', { coat: 'render:#e6e0d5' }],
        ['w134255446', 'R', { edge: 3, paint: '#6a3837', garden: 'none' }],
        [
          'w134255447',
          'L',
          {
            edge: 3,
            road: 'w3987056',
            depth: 4.35,
            paint: '#455259',
            garden: 'none',
            lower: [
              [0.42, 1.2, 1],
              [0.8, 1.15, 1],
            ],
            upperWindows: [
              [0.16, 0.9, 1],
              [0.44, 1.12, 1],
              [0.8, 1.12, 1],
            ],
          },
        ],
      ],
    },
    {
      type: 'stoneBayRow',
      edge: 2,
      depth: 7.9,
      eaves: 5.25,
      ridge: 7.2,
      wall: 'gault:#c6b48f',
      garden: 'wall',
      gardenWall: 'gault:#bda984',
      paving: 'tiles',
      flatBacks: true,
      outrigger: false,
      panes: [2, 1],
      rear: [4.9, 6.1],
      homes: [
        [
          'w134412950',
          'R',
          { garden: 'none', bins: false, bay: false, lower: [[0.65, 1.21, 2]], paint: '#3a4142' },
        ],
        ['w134412957', 'L', { paint: '#405147' }],
        ['w134412947', 'R', { eaves: 6.1, ridge: 8.5, depth: 8.1, coat: 'painted:#e9e6dc' }],
      ],
    },
    {
      type: 'lintelRow',
      edge: 2,
      depth: 8.2,
      eaves: 8.1,
      ridge: 9.9,
      floors: 3,
      wall: 'gault:#ae9c78',
      band: 'brick:#955c48',
      bandAt: [2.7, 5.4],
      garden: 'open',
      paving: 'flags',
      flatBacks: true,
      outrigger: false,
      homes: [['w134412979', 'RL', { each: { 1: { paint: '#7f443c' } } }]],
    },
  ],

  // The two narrow shops south of Dale’s Brewery. Keith Edkins,
  // 2008, shows a stock-brick pair of windows and a broad transomed
  // casement under a red gable. The 11.1 m survey return includes
  // the adjacent tower. Shop use, stock and exact heights are estimates.
  // https://www.geograph.org.uk/photo/664222
  parade: [
    ['w134415817', { edge: 0, wall: 'stock:#dfcd9e', heights: [6.3, 7.4], shops: ['pine'] }],
    [
      'w134415814',
      {
        edge: 0,
        wall: 'brick:#cd927a',
        heights: [6.41, 8.16],
        casements: true,
        frontGable: true,
        shops: ['gallery'],
      },
    ],
  ],
  terraces: {
    fenceOffset: 4.68, // road half width 2.95 + footway 1.48 + 0.25 m
    rows: [
      {
        edge: 0,
        levels: [16.04, 17.68],
        wall: 'stock:#e1d4bb',
        ids: ['w860363248', 'w860363249', 'w860363250', 'w860363251', 'w860363252', 'w860363253'],
      },
      { edge: 0, levels: [15.47, 17.87], wall: 'stock:#ece0c6', ids: ['w860363254', 'w860363255'] },
      { edge: 0, ids: ['w134415816', 'w860363241'] },
      {
        edge: 0,
        levels: [15.44, 17.62],
        wall: 'stock:#dfd0b3',
        ids: ['w860363238', 'w860363239', 'w860363240'],
      },
      { edge: 0, levels: [15.24, 17.59], wall: 'stock:#ddd0bc', ids: ['w860363242', 'w860363243'] },
      {
        edge: 0,
        levels: [15.6, 18.06],
        wall: 'stock:#e4d5b9',
        ids: ['w860363244', 'w860363245', 'w860363246', 'w860363247', 'w134415819'],
      },
      {
        edge: 2,
        levels: [16.1, 17.92],
        wall: 'stock:#e7d5be',
        ids: ['w860363183', 'w860363182', 'w860363181'],
      },
      { edge: 2, ids: ['w860363180'] },
      { edge: 2, levels: [15.83, 17.83], wall: 'stock:#d9c9b0', ids: ['w860363179', 'w860363178'] },
      {
        edge: 2,
        levels: [16.04, 17.9],
        wall: 'stock:#e6d8c0',
        ids: [
          'w860363177',
          'w860363176',
          'w860363175',
          'w860363174',
          'w860363173',
          'w860363172',
          'w860363171',
          'w860363170',
          'w860363169',
          'w860363168',
          'w860363167',
        ],
      },
      { edge: 2, levels: [15.45, 17.86], wall: 'stock:#d7c8aa', ids: ['w860363166', 'w134412965'] },
      { edge: 2, levels: [16.46, 19.05], wall: 'brick:#d4aa93', ids: ['w860363162', 'w860363161'] },
      {
        edge: 2,
        levels: [15.33, 17.84],
        wall: 'stock:#e5d4ae',
        ids: ['w860363160', 'w860363159', 'w860363158'],
      },
    ],
    bays: [
      'w860363238',
      'w860363239',
      'w860363241',
      'w860363243',
      'w860363244',
      'w860363245',
      'w860363183',
      'w860363182',
      'w860363181',
      'w860363175',
      'w860363174',
      'w860363173',
      'w860363172',
      'w860363171',
      'w860363170',
      'w860363169',
      'w860363168',
      'w134412965',
      'w860363162',
      'w860363161',
    ],
  },
  parking: [
    [1, 11.7, 1.9, 5],
    [1, 32.1, -1.91, 1],
    [1, 38.35, -1.899, 2],
    [1, 62.28, 1.91, 6],
    [1, 74.4, 1.87, 0],
    [1, 80.04, 1.91, 4],
    [2, 17.34, -1.92, 3],
    [2, 34.67, -1.897, 2],
  ],
} satisfies StreetStudy
