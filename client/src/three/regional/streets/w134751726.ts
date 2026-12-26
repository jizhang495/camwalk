import type { HomeChange } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// From the service lane at the north end of the St Barnabas Road villas.
// The road itself is w3987074. OpenStreetMap on b4224293 fixes the two sides,
// rear wings and private paths. Roof ranges from the EA 1 m composite (2022).
// Cambridge City Council, Mill Road and St Matthew's appraisal (2011), pp. 19,
// 32–33: double stone bays, red brick on the even side, attic gables and slates.
// https://democracy.cambridge.gov.uk/documents/s4070/Mill%20Road%20and%20St%20Matthews%20CAA.pdf
// No. 42 on the east side and the gaps behind the terrace, February 2010:
// https://democracy.cambridge.gov.uk/Data/East%20Area%20Committee/20100218/Agenda/Item%2010.3%20-%20100019FUL%20-%2042%20St%20Barnabas%20Road%2C%20Cambridge.pdf
// Estimates throughout: door handing and paint, chimneys, individual gables,
// wing roofs, garden treatments and clearances above the two private alleys.
const road = 'w3987074'
const red = 'brick:#984f3d'
const buff = 'gault:#c2ab80'
const slate = 'slate:#565967'
const white = '#eeece4'
const blue = '#31475e'
const green = '#2a5144'
const black = '#272a2e'
const wine = '#783730'
const stone = {
  shape: 'canted',
  storeys: 2,
  wide: 2.74,
  out: 0.78,
  top: 'hip',
  lights: 1,
  moulded: true,
  paint: white,
  base: 'render:#e8e3d6',
  apron: 'render:#e8e3d6',
} as const

const villas = {
  road,
  thrift: true,
  wall: red,
  cover: slate,
  stackWall: red,
  gardenWall: red,
  garden: 'wall',
  divider: 'hedge',
  paving: 'tiles',
  drive: 'none',
  outrigger: false,
  bay: stone,
  arch: 'flat',
  porch: 'round',
  heads: [2.7, 5.62],
  tall: [1.8, 1.6],
  stackHigh: 1.4,
  pots: 6,
  lintel: 'render:#ebe5d7',
  upperWindows: [[0.19, 0.86, 1]],
} satisfies HomeChange
// Door pairs are closer together than the two canted bays beside them.
// The lane jambs are set independently from the house divisions.
const pair = (span: number) => [span / 2 - 1.98, 1.98, 1.98, span / 2 - 1.98]

export default {
  homes: [
    // 64–82. Five pairs, north to south, each with a lower cross wing.
    {
      ...villas,
      type: 'tallBayRow',
      depth: 8.1,
      eaves: 6.6,
      ridge: 8.6,
      heads: [2.8, 5.88],
      tall: [1.88, 1.74],
      doorStyle: 'panel',
      keys: true,
      rear: [5.35, 6.7, 'gable'],
      garden: 'privet',
      gardenWall: buff,
      homes: [
        [
          'w134751744',
          'RL',
          {
            edge: 6,
            eaves: 6.5,
            ridge: 8.4,
            wall: 'gault:#aa9974',
            each: {
              0: { paint: blue, garden: 'wall' },
              1: { paint: black, loft: ['light'] },
            },
          },
        ],
        [
          'w134751720',
          'RL',
          {
            edge: 6,
            wall: buff,
            rear: [
              [5, [5.6, 6.9, 'gable']],
              [7, 3],
            ],
            each: {
              0: { paint: wine, garden: 'rail' },
              1: { paint: green },
            },
          },
        ],
        [
          'w134751729',
          'RL',
          {
            edge: 10,
            depth: 7.5,
            wall: 'gault:#c9b48c',
            each: {
              0: { paint: green },
              1: { paint: blue, garden: 'open', drive: 'front', paving: 'block' },
            },
          },
        ],
        [
          'w134751733',
          'RL',
          {
            edge: 12,
            depth: 7.8,
            eaves: 6.7,
            wall: 'gault:#ad9872',
            each: {
              0: { paint: black, garden: 'wall' },
              1: { paint: wine, loft: ['box'] },
            },
          },
        ],
        [
          'w134751734',
          'RL',
          {
            edge: 10,
            depth: 7.8,
            eaves: 6.4,
            ridge: 8.5,
            wall: buff,
            each: {
              0: { paint: blue },
              1: { paint: green, garden: 'wall', rear: [3.1, 3.6, 'lean'] },
            },
          },
        ],
      ],
    },
    // Wider pairs towards the bend, nos. 20–26.
    {
      ...villas,
      type: 'tallBayRow',
      eaves: 6.2,
      ridge: 9.4,
      depth: 7.4,
      rear: [5.2, 7.1, 'gable'],
      bay: { ...stone, at: 0.7, wide: 3.1 },
      lower: [[0.33, 0.86, 1]],
      upperWindows: [
        [0.14, 0.87, 1],
        [0.33, 0.87, 1],
      ],
      homes: [
        ['w134751740', 'RL', { edge: 14, each: { 0: { paint: blue }, 1: { paint: green, garden: 'hedge' } } }],
        [
          'w134751737',
          'RL',
          {
            edge: 10,
            eaves: 6.4,
            depth: 7,
            each: { 0: { paint: black, garden: 'privet' }, 1: { paint: wine } },
          },
        ],
      ],
    },
    // West side. Keep the gabled rhythm into the pairs on the Tenison study.
    {
      type: 'gabledVilla',
      road,
      thrift: true,
      edge: 0,
      depth: 9.6,
      eaves: 6.6,
      ridge: 9.6,
      wall: buff,
      quoins: red,
      cover: slate,
      garden: 'hedge',
      glazing: 'top',
      bay: { ...stone, at: 0.68, top: 'flat' },
      rear: [5.45, 7.3, 'gable'],
      gables: [{ wide: 4.3, top: 9.4, wall: 'render:#e8e3d5', timber: '#382f2b', window: [1.15, 2, 1.05] }],
      homes: [
        ['w134751143', 'RL', { each: { 0: { paint: green, garden: 'wall' }, 1: { paint: blue } } }],
        [
          'w134751138',
          'RL',
          {
            depth: 10.6,
            eaves: 7.5,
            ridge: 10.2,
            heads: [3.1, 6.35],
            tall: [2, 1.9],
            gables: [{ wide: 4.5, top: 10.1, wall: 'render:#efeade', window: [1.18, 2, 1.15] }],
            each: { 0: { paint: black }, 1: { paint: wine, garden: 'open', drive: 'front' } },
          },
        ],
      ],
    },
    // Former vicarage at 59. The front has a single low bay, the door
    // is in the side elevation. Its handing is an estimate.
    {
      type: 'stoneBayRow',
      road,
      edge: 2,
      wall: buff,
      quoins: red,
      lintel: red,
      cover: slate,
      eaves: 6.3,
      ridge: 9,
      depth: 9.7,
      rear: [5.2, 7.1, 'gable'],
      outrigger: false,
      doorStyle: 'none',
      porch: 'none',
      garden: 'hedge',
      gardenWall: buff,
      bay: { at: 0.78, wide: 3.25, top: 'hip', out: 0.96 },
      lower: [
        [0.19, 1.2, 1],
        [0.37, 1.2, 1],
      ],
      upperWindows: [
        [0.19, 1.2, 1],
        [0.37, 1.2, 1],
        [0.72, 1.2, 1],
        [0.84, 1.2, 1],
      ],
      walls: { left: { door: 0.49, upper: [[0.48, 1.18, 1]] } },
      homes: [['w134751142', 'L', { paint: green }]],
    },
  ],
  blocks: [
    // Nos. 28–62. Two alleys run through a single outline. Keep the whole
    // ground floor on one block plan, so both passages and exits stay open.
    // Across edge 65 from north to south the paths meet the front at 38.73
    // and 73.63 m. Aim the first arch a little north to fit its rear jamb.
    [
      'w134751731',
      'courtFlats',
      {
        front: 65,
        floors: 2,
        wall: red,
        cover: slate,
        eaves: 6.1,
        ridge: 9.4,
        arch: true,
        canopy: 'none',
        door: green,
        head: 2.56,
        glazing: 'top',
        frame: white,
        bands: [[3.02, 0.1, 'brick:#874838']],
        lintel: 'render:#e6dcca',
        sill: white,
        bay: [2.72, 0.78],
        sizes: { T: [1.57, 2.38, 0], w: [0.94, 1.65, 1] },
        walls: { 65: ['CwwCCwwCCwwCnCwwCCwwCCwwCnCwwCCwwCCwwC', 'CddCCddCCddCTCddCCddCCddCTCddCCddCCddC'] },
        widths: {
          65: [
            ...pair(12.42),
            ...pair(12.53),
            ...pair(12.58),
            1.92,
            ...pair(11.12),
            ...pair(10.94),
            ...pair(11.08),
            1.92,
            ...pair(9.82),
            ...pair(9.68),
            ...pair(9.53),
          ],
        },
        dormers: [5.73, 1.43, 1.12],
        dormerWall: 'board:#edeadf',
        stacks: [
          [6.21, 4.5, 5],
          [18.69, 4.5, 5],
          [31.2, 4.5, 6],
          [44.97, 4.5, 6],
          [56.04, 4.5, 5],
          [67.05, 4.5, 5],
          [79.42, 4.5, 6],
          [89.17, 4.5, 5],
          [98.77, 4.5, 5],
        ],
        stackWall: red,
        // The rear projections face the yards and step down from the main ridge.
        bars: [
          { edge: 65, deep: 9.2, ridges: 'along' },
          { at: [-0.2, 6.22, 6.7, 18.8], eaves: 5.3, ridge: 6.97, ridges: 'across' },
          { at: [6.97, 15.8, 6.7, 19.2], eaves: 5.3, ridge: 7.1, ridges: 'across' },
          { at: [16.8, 29.7, 6.7, 19.2], eaves: 5.4, ridge: 7.2, ridges: 'across' },
          { at: [28.8, 40.3, 6.7, 17.8], eaves: 5.4, ridge: 6.9, ridges: 'across' },
          { at: [39.8, 46.3, 6.7, 21.3], eaves: 5.15, ridge: 6.72, ridges: 'across' },
          { at: [45.7, 51.3, 6.7, 17.4], eaves: 5.3, ridge: 6.94, ridges: 'across' },
          { at: [52.8, 57.3, 6.7, 18], eaves: 5.05, ridge: 6.5, ridges: 'across' },
          { at: [56.6, 62.7, 6.7, 20.7], eaves: 5.3, ridge: 7.05, ridges: 'across' },
          { at: [63.8, 72.3, 6.7, 17.8], eaves: 5.4, ridge: 7.25, ridges: 'across' },
          { at: [74.3, 84.3, 6.7, 18.2], eaves: 5.4, ridge: 7.24, ridges: 'across' },
          { at: [85.99, 97.4, 6.7, 22.94], eaves: 5.35, ridge: 7.3, ridges: 'across' },
          { at: [98.45, 103.7, 6.7, 19.35], eaves: 5.45, ridge: 7.03, ridges: 'across' },
        ],
        // Low front boundaries stop short of each pair of doors and both lanes.
        fences: [
          ['wall', [0.3, -5.2], [4.16, -5.2], 0.67],
          ['hedge', [8.38, -5.2], [16.38, -5.2], 0.9],
          ['rail', [20.96, -5.2], [29.02, -5.2], 0.84],
          ['wall', [33.46, -5.2], [36.5, -5.2], 0.68],
          ['wall', [40.5, -5.2], [42.9, -5.2], 0.68],
          ['hedge', [47.16, -5.2], [53.9, -5.2], 0.91],
          ['wall', [58.38, -5.2], [64.92, -5.2], 0.7],
          ['rail', [69.24, -5.2], [71.66, -5.2], 0.89],
          ['wall', [75.57, -5.2], [77.33, -5.2], 0.66],
          ['hedge', [81.59, -5.2], [87.05, -5.2], 0.83],
          ['wall', [91.38, -5.2], [96.62, -5.2], 0.68],
          ['wall', [101.05, -5.2], [103.18, -5.2], 0.68],
        ],
      },
    ],
    // The low building behind the church. The 3.2–4.5 m range suggests one
    // storey. Its use and the openings facing the yard are uncertain.
    [
      'w134751137',
      'store',
      {
        front: 0,
        roof: 'gable',
        ridges: 'across',
        eaves: 3.2,
        ridge: 4.5,
        cover: slate,
        wall: buff,
        lintel: red,
        frame: white,
        door: green,
        head: 2.62,
        walls: { 0: ['wwdww'], 1: ['wwwwww'], 2: ['.ss.'], 3: ['w.w.w'] },
        sizes: { w: [1.2, 1.6, 2] },
      },
    ],
  ],
} satisfies StreetStudy
