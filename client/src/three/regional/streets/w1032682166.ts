import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Huntingdon Road from the junction with Histon Road to Priory Street, the north side.
//
// "Cambridge Suburbs and Approaches: Huntingdon Road", March 2009, pages 20 to 22,
// and the Castle and Victoria Road Conservation Area Appraisal, June 2012, page 28:
//   Nos 2 to 6: four storeys with the basement, steps, and canted bays of two and
//     a half storeys. Cars stand in the front gardens.
//   Nos 8 and 8A: a pair of the 19th century, one in patterned brick with a modern
//     extension at its side, the other painted, with a full-height bay.
//   Nos 32 to 38: two storeys, painted brick, slate, ground-floor bays.
//   Nos 40 to 66: late 19th century, mostly gault brick and some of it painted,
//     several bays, and steep roofs with dormers over some of the houses.
// https://www.greatercambridgeplanning.org/media/td5ddzww/suburbs-and-approaches-huntingdon-road.pdf
// https://www.greatercambridgeplanning.org/media/4eqbltno/castle-and-victoria-road-conservation-area-appraisal-2012_with-addendum-2013.pdf
//
// Luther Hall, the college house at No. 28: Wikimedia Commons, view of its side
// from the garden of Westfield House, and Waymarking WMAP2X of 30 January 2011.
// Yellow brick, red courses, dark windows, a gable on the side to the garden.
// https://commons.wikimedia.org/wiki/File:Westfield_House_-_Valparaiso_University_study_center_-_Evangelical_Lutheran_Church_in_England.JPG
//
// Measured: eaves, ridges and the rear wings of Nos 40 to 66, Environment Agency
// 1 m height survey of 11 December 2019 and the mapped outlines. Except where
// noted, bays, dormers, paint, doors and rear elevations are estimates.
const cream = 'painted:#e4ded0',
  white = 'painted:#eceae4',
  grey = 'gault:#a59572',
  red = 'brick:#94604c'
const doors = ['#33413c', '#7a2f2b', '#2b3d57', '#26282a'] as const
// Nos 6 to 2. Hugh Venables, 20 August 2011, before the forecourt
// next door was redeveloped. Weathered grey-brown brick runs behind all
// three bays. Only Nos 4 and 2 have pale bays. Gault and tints are estimates.
// https://www.geograph.org.uk/photo/2566225
// The council's 4 March 2020 report (sections 1.1 and 3.1) confirms brick
// at No. 4. Later paint and the extent of approved front works are unknown.
// https://democracy.cambridge.gov.uk/documents/s49167/191506FUL%20-%20Report.pdf
const weathered = 'gault:#695e4f:#857a69:0.66'
const ivory = 'render:#ebeae6'
const wing = (two: number) =>
  [
    [two, [4.9, 6.4, 'shed']],
    [12, 2.6],
  ] as [number, number | [number, number, 'shed']][]
/** Steep roof with a dormer over the front. */
const steep = { ridge: 10.3, dormers: [{ wide: 1.5, lights: 2, roof: 'gable' as const, up: 0.7 }] }

// Nos 66 and 64. Four steps and the two cellar lights fit between
// the photographed double bays and the mapped walk, w1292710971.
const raised = {
  eaves: 6.93,
  ridge: 10.45,
  raise: 0.72,
  cellar: [[0.68, 1.06]],
  heads: [3.24, 6.18],
  tall: [1.83, 1.62],
  panes: [1, 1],
  bay: {
    storeys: 2,
    at: 0.68,
    top: 'flat',
    wide: 2.96,
    out: 0.75,
    brick: grey,
    base: grey,
    apron: grey,
    pier: 0.36,
    lights: 1,
  },
  door: 0.88,
  paving: 'flags',
  stackHigh: 1.57,
  stackBand: 'brick:#896451',
  potColour: '#a9835f',
  upperWindows: [[0.16, 1.08, 1]],
  keystone: false,
  upstand: '#978775',
} satisfies HomeChange

const plain = {
  eaves: 5.62,
  ridge: 7.69,
  porch: 'none',
  bay: false,
  heads: [2.51, 5.07],
  tall: [1.69, 1.49],
  panes: [1, 1],
  door: 0.91,
  lower: [[0.66, 1.17, 1]],
  keystone: false,
  stack: 'right',
  pots: 4,
  stackRows: 1,
  paving: 'flags',
} satisfies HomeChange

export default {
  homes: [
    // Nos 66 to 40, from Priory Street down to Benson Street.
    {
      type: 'stoneBayRow',
      edge: 39,
      eaves: 5.9,
      ridge: 8.5,
      depth: 7.4,
      wall: grey,
      stackWall: grey,
      gardenWall: grey,
      footway: 11.75,
      homes: [
        // Rightmove's March–June 2026 listing of 62 shows the raised
        // bay and bright red door at 64. The brick parapet and dormers
        // of the end pair also appear in the earlier image of 64.
        [
          'w158289742',
          'LRRRRLRRRRRRRR',
          {
            at: [5.7, 11.4, 17.1, 22.8, 28.5, 34.2, 39.9, 45.6, 51.2, 56.8, 62.4, 68, 73.6],
            rear: wing(3),
            each: {
              0: {
                ...raised,
                garden: 'open',
                fences: [['wall', [1.66, -1.54], [5.7, -1.47], 0.7]],
                paint: '#6f3829',
                lintel: 'render:#afa087',
                ring: 'render:#b19879',
                dormers: [{ wide: 2.15, at: 0.62, lights: 2, roof: 'gable', wall: 'render:#dbd6cb' }],
              },
              1: {
                ...raised,
                garden: 'open',
                fences: [
                  ['wall', [0.02, -1.47], [4.07, -1.44], 0.67],
                  ['rail', [4.1, -1.37], [4.1, -0.14], 1],
                ],
                paint: '#bc2821',
                doorStyle: 'panel',
                door: 0.83,
                dormers: [{ wide: 1.41, at: 0.68, lights: 2, roof: 'gable', wall: 'board:#ededeb' }],
                piers: 'cap',
              },
              2: {
                paint: '#243a46',
                coat: 'painted:#d3cacc',
                eaves: 6.08,
                ridge: 9.52,
                heads: [2.68, 5.37],
                tall: [1.75, 1.56],
                bay: {
                  wide: 2.51,
                  at: 0.62,
                  out: 0.72,
                  top: 'battlement',
                  storeys: 2,
                  lights: 1,
                  pier: 0.26,
                  paint: '#f6f3ef',
                  apron: 'painted:#d3cacc',
                  base: 'painted:#d3cacc',
                },
                dormers: [{ wide: 1.59, lights: 2, roof: 'gable', at: 0.62, high: 1.23, wall: 'tile:#4f5051' }],
                panes: [2, 1],
                garden: 'open',
                bins: false,
                piers: 'cap',
                paving: 'tiles',
                railFoot: 0.41,
                fences: [
                  ['rail', [0.04, -1.42], [4.27, -1.39], 1.08],
                  ['wall', [5.37, -1.39], [5.68, -1.39], 0.94],
                ],
                keystone: false,
                door: 0.88,
              },
              3: {
                paint: '#973249',
                wall: 'gault:#8d7c5e',
                eaves: 5.43,
                ridge: 8.24,
                heads: [2.41, 5.05],
                bay: false,
                lower: [[0.64, 1.22, 1]],
                upperWindows: [
                  [0.18, 1.01, 1],
                  [0.53, 0.88, 1],
                  [0.8, 0.9, 1],
                ],
                panes: [2, 1],
                garden: 'open',
                leaves: '#885a3a',
                pickets: '#916e58',
                fences: [
                  ['hedge', [0.1, -1.09], [4.11, -1.07], 1.52],
                  ['picket', [0.01, -1.39], [4.22, -1.33], 0.79],
                ],
                keystone: false,
              },
              4: { ...steep, paint: doors[0] },
              5: { ...steep, paint: doors[2] },
              6: { ...steep, paint: doors[1] },
              7: { ...steep, paint: '#9b3936', door: 0.85 },
              // The row steps down between 52 and 50. The photographs
              // of 48 and 44 overlap at the wide glazing of 46.
              8: {
                ...plain,
                garden: 'open',
                fences: [['wall', [0, -0.91], [4.16, -0.87], 0.55]],
                wall: 'gault:#88765c',
                paint: '#2a2a31',
                upperWindows: [[0.65, 1.15, 1]],
                gardenWall: 'brick:#895746',
              },
              9: {
                ...plain,
                paint: '#1d2226',
                coat: 'painted:#decfa6',
                upperWindows: [[0.65, 1.16, 1]],
                garden: 'open',
                fences: [['rail', [0.02, -0.87], [4.16, -0.82], 1]],
                gardenWall: 'brick:#915e47',
                dormers: [{ wide: 1.57, at: 0.65, lights: 1, roof: 'flat', wall: 'tile:#565960', up: 0.43 }],
              },
              10: {
                ...plain,
                garden: 'open',
                fences: [['wall', [0.02, -0.82], [4.16, -0.79], 0.71]],
                coat: white,
                paint: '#e4e1da',
                panes: [4, 2],
                lower: [[0.68, 1.85, 1]],
                upperWindows: [
                  [0.68, 1.78, 1],
                  [0.16, 0.67, 1],
                ],
                gardenWall: 'brick:#8f6653',
              },
              11: {
                ...plain,
                garden: 'open',
                fences: [['wall', [0.02, -0.79], [4.16, -0.74], 0.57]],
                paint: '#e3e0da',
                coat: 'painted:#e5b8b0',
                panes: [3, 2],
                upperWindows: [[0.66, 1.12, 1]],
                gardenWall: 'brick:#9b6d56',
              },
              12: {
                ...plain,
                garden: 'open',
                fences: [['wall', [0.13, -0.77], [0.13, -0.02], 0.5]],
                paint: '#d9dbd6',
                coat: 'painted:#e7d68f',
                panes: [3, 2],
                porch: 'round',
                ring: 'render:#e8e2cc',
                upperWindows: [[0.66, 1.09, 1]],
                gardenWall: red,
              },
              13: {
                ...plain,
                garden: 'open',
                fences: [['wall', [0.13, -0.7], [0.13, -0.02], 0.44]],
                paint: '#373330',
                wall: 'gault:#887962',
                upperWindows: [
                  [0.18, 0.9, 1],
                  [0.66, 1.6, 2],
                ],
                lower: [[0.66, 1.5, 2]],
                walls: { right: { upper: [[0.6, 0.85, 1]] } },
              },
            },
          },
        ],
      ],
    },
    // The white front at 34, with a higher ridge and two chimneys.
    // The July 2024 sale listing also shows the solar roof next door.
    {
      type: 'stoneBayRow',
      edge: 7,
      eaves: 5.48,
      ridge: 7.95,
      depth: 7.6,
      wall: grey,
      stackWall: grey,
      gardenWall: 'painted:#d9d1bc',
      footway: 12.25,
      panes: [2, 1],
      bay: { wide: 2.56, at: 0.65, out: 0.78, top: 'hip', lights: 1, pier: 0.26, hipRise: 0.41 },
      paving: 'block',
      lintel: 'painted:#e6ded2',
      heads: [2.47, 5.01],
      upperWindows: [
        [0.17, 0.94, 1],
        [0.65, 0.98, 1],
      ],
      stack: 'both',
      pots: 4,
      stackRows: 1,
      homes: [
        [
          'w158290758',
          'RRR',
          {
            at: [5, 10.2],
            rear: [
              [6.6, [4.9, 6.5, 'shed']],
              [6, 3],
            ],
            each: {
              0: {
                coat: 'painted:#eee8dd',
                paint: doors[0],
                lintel: 'render:#544f4c',
                garden: 'open',
                fences: [['hedge', [0.02, -1.2], [3.29, -1.2], 1.1]],
                walls: { left: { upper: [[0.4, 0.85, 1]] } },
              },
              1: {
                coat: white,
                paint: '#5c3327',
                eaves: 5.8,
                ridge: 8.5,
                heads: [2.55, 5.32],
                doorStyle: 'tall',
                door: 0.79,
                garden: 'open',
                bins: false,
                fences: [
                  ['rail', [0, -1.48], [3.87, -1.47], 0.92],
                  ['wall', [5.11, -1.51], [5.11, -0.02], 0.74],
                ],
              },
              2: {
                coat: 'painted:#ead6ae',
                paint: doors[2],
                frame: '#7f9b8e',
                trim: '#688d80',
                garden: 'open',
                fences: [['hedge', [0.04, -1.19], [3.61, -1.19], 0.58]],
                loft: ['solar'],
                bay: { paint: '#81998a', base: 'painted:#ead6ae' },
              },
            },
          },
        ],
      ],
    },
    // Nos 8 and 8A.
    {
      type: 'tallTownRow',
      edge: 3,
      eaves: 8.7,
      ridge: 11.1,
      depth: 9.7,
      wall: grey,
      stackWall: grey,
      gardenWall: grey,
      raise: 0.7,
      cellar: [[0.68, 0.9]],
      heads: [3.05, 5.75],
      outrigger: false,
      footway: 10.6,
      garden: 'wall',
      homes: [
        [
          'w158290933',
          'RL',
          {
            at: [8.6],
            each: {
              0: {
                paint: doors[0],
                band: red,
                bandAt: [3.4, 6.2],
                lintel: red,
                arch: 'segment',
                dentil: red,
                lower: [
                  [0.52, 1, 1],
                  [0.84, 1, 1],
                ],
                upperWindows: [
                  [0.17, 0.78, 1],
                  [0.52, 0.98, 1],
                  [0.84, 0.98, 1],
                ],
              },
              1: {
                coat: cream,
                paint: doors[2],
                cellar: [],
                lower: [],
                bay: {
                  shape: 'canted',
                  storeys: 2,
                  wide: 2.6,
                  out: 0.75,
                  top: 'parapet',
                  lights: 1,
                  paint: '#e6e2d6',
                  at: 0.68,
                },
                upperWindows: [[0.16, 0.78, 1]],
              },
            },
          },
        ],
      ],
    },
    // Nos 6 to 2.
    {
      type: 'tallTownRow',
      edge: 3,
      eaves: 11.4,
      ridge: 14.2,
      depth: 11,
      wall: weathered,
      stackWall: weathered,
      gardenWall: weathered,
      trim: '#403d36',
      pipes: 'corner',
      raise: 1.25,
      heads: [4, 7.3],
      tall: [2.05, 1.85],
      lower: [],
      bay: {
        shape: 'canted',
        storeys: 2,
        wide: 2.9,
        out: 0.85,
        top: 'parapet',
        lights: 1,
        moulded: true,
        pier: 0.16,
        camber: true,
        paint: '#e6e2d6',
        at: 0.68,
      },
      upperWindows: [
        [0.17, 0.94, 1],
        [0.565, 0.94, 1],
        [0.795, 0.94, 1],
      ],
      stackHigh: 1.6,
      pots: 10,
      outrigger: false,
      footway: 10.6,
      garden: 'open',
      drive: 'full',
      homes: [
        [
          'w158291002',
          'LRR',
          {
            each: {
              0: { paint: doors[3], bay: { brick: weathered, paint: '#746653' } },
              1: { paint: doors[1], bay: { base: cream, apron: cream } },
              2: { paint: doors[3], bay: { base: ivory, apron: ivory, paint: '#ebeae6' } },
            },
          },
        ],
      ],
    },
  ],
  blocks: [
    [
      'w838601460',
      'courtFlats',
      {
        front: 3,
        eaves: 9.1,
        ridge: 12.4,
        ridges: 'across',
        wall: 'gault:#cdae78',
        cover: 'slate:#66686c',
        lintel: 'gault:#cdae78',
        bands: [
          [3, 0.24, 'brick:#97543f'],
          [6, 0.24, 'brick:#97543f'],
          [8.6, 0.15, 'brick:#97543f'],
        ],
        frame: '#2f3335',
        gutter: '#2b2d2f',
        gablePosts: false,
        sizes: { w: [0.85, 1.45, 1], W: [1.5, 1.45, 2] },
        gablets: [[2, 0.2, 5.2, 2.7]],
        walls: {
          3: ['w.w', 'W.W', 'W.W', 'WDW'],
          2: ['wW.w.w', 'wW.w.w', 'wWDw.w'],
          0: ['w.w.w', 'w.w.w', 'w.w.w'],
          1: ['w.w', 'w.w', 'w.w'],
        },
      },
    ],
    [
      'w838944465',
      'courtFlats',
      {
        front: 5,
        eaves: 7.9,
        ridge: 10.1,
        ridges: 'along',
        bars: [
          { at: [-0.1, 6.2, 0, 9.4] },
          { at: [2.5, 6.2, 9.2, 14.8], eaves: 5.4, ridge: 7, ridges: 'across' },
        ],
        wall: 'gault:#cdae78',
        cover: 'slate:#66686c',
        lintel: 'gault:#cdae78',
        bands: [
          [2.7, 0.24, 'brick:#97543f'],
          [5.3, 0.24, 'brick:#97543f'],
        ],
        frame: '#2f3335',
        gutter: '#2b2d2f',
        sizes: { w: [0.85, 1.35, 1], W: [1.5, 1.35, 2] },
        walls: { 5: ['W.w', 'W.w', 'W.D'] },
      },
    ],
    // Student housing of 2014 to 2016 at the corner of Histon Road. People live here,
    // so it has no search result. Planning report on 11/0876/FUL, 19 October 2011:
    // pale reconstituted stone with shop windows at street level, buff brick with
    // upright windows in groups on two floors, a slated fourth floor set back behind
    // the parapet and a curved corner. Recessed entrances on Histon Road.
    // https://democracy.cambridge.gov.uk/documents/s6319/110876FUL%20Service%20Station%20Histon%20Rd.pdf
    // https://www.cambridge2000.com/cambridge2000/html/2016/P6076897m.html
    // N Chadwick, 5 June 2021. Brick between pairs of upright dark frames,
    // with a fine pale surround above the stone base on Histon Road.
    // https://www.geograph.org.uk/photo/7068425
    // Estimate the less visible Huntingdon Road return and the back.
    [
      'w363147744',
      'studentRooms',
      {
        front: 8,
        floors: 3,
        eaves: 8.9,
        ground: 3.3,
        parapet: 0.45,
        wall: 'gault:#a3937d:#b7a995:0.69',
        // Use the fine ashlar courses for the reconstituted stone.
        base: 'portland:#aaa9a2',
        trim: '#c9c3b8',
        frame: '#34393c',
        glazing: 'top',
        lintel: 'render:#c9c3b8',
        sill: '#c9c3b8',
        bands: [
          [3.2, 0.22, 'render:#c9c3b8'],
          [8.5, 0.18, 'render:#c9c3b8'],
        ],
        canopy: 'none',
        sizes: { w: [1.05, 1.75, 2], F: [1.05, 2.3, 2], P: [1.05, 1.75, 2] },
        walls: {
          8: ['.ww.ww.ww.ww.ww.ww.', '.ww.ww.ww.ww.ww.ww.', '.XX.XX.XX.XX.XX.FF.'],
          3: ['.ww.ww.ww.ww.ww.ww.ww.ww.ww.', '.ww.ww.ww.ww.ww.ww.ww.ww.ww.', '.XX.FF.FF.FF.D..FF.FF.FF.FF.'],
          0: ['F', 'F', 'X'],
          1: ['F', 'F', 'X'],
          2: ['F', 'F', 'X'],
          4: ['ww.ww.ww', 'ww.ww.ww', '..D..FF.'],
          5: ['w.w.w.w', 'w.w.w.w', 'w.w.w.w'],
          7: ['w.w.w', 'w.w.w', 'w.w.w'],
        },
        top: {
          back: 0.95,
          high: 2.75,
          wall: 'tile:#565b61',
          usual: ['ww.'],
          keep: [0, 1, 2],
          overhang: 0.12,
        },
        plant: [[12, 14, 5, 3, 1.2]],
      },
    ],
  ],
} satisfies StreetStudy
