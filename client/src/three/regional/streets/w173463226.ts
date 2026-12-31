import type { HomeRow } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// West side of Hinton Avenue, Cherry Hinton Road to Cavendish Avenue.
// Across the street, the photograph of No. 11 has pale canted bays, red
// bands and door arches on buff brick and a slate roof with broad stacks.
// Cambridge City Council describes the mixed roof profiles in §§9.12–13.
// https://www.bluesproperty.com/assets/files/downloads/project/Hinton-Avenue_1342023.pdf#page=1
// https://democracy.cambridge.gov.uk/documents/s63911/23-02094-FUL%20-%205%20Hinton%20Avenue.pdf
// These 2023 references guide the style here. The bays, divisions of the
// long outlines, finishes, garden walls and rear wing heights are estimates.
//
// EA 2022 composite, OSM 16 December 2026. Keep each pair under one
// ridge. Take the lower eaves where the northern sample runs into the
// roof (8.2 / 8.2 at w172667481) and infer w172667475 from its partner.
// Every long rear wing here is already in the outline.

// The playable edge follows the kerb on this side. Leave an unbroken
// strip between it and the garden walls, with paths across the verge.
const verge = { footway: 6.6, crossing: 4.65 }
const pair = {
  ...verge,
  type: 'stoneBayRow',
  edge: 0,
  outrigger: false,
  wall: 'gault:#bba47c',
  cover: 'slate:#585c62',
  crest: '#62514a',
  band: 'brick:#9c5540',
  bandHigh: 0.16,
  bandOn: 'front',
  lintel: 'brick:#9c5540',
  arch: 'segment',
  dentil: 'brick:#a45b44',
  trim: '#f0e5cd',
  sill: '#eadfc9',
  doorStyle: 'stained',
  stackWall: 'gault:#a58c67',
  stackBand: 'brick:#975342',
  pots: 6,
  garden: 'wall',
  drive: 'front',
  paving: 'gravel',
  screen: false,
  flatBacks: true,
} as const

type HomeRowStyle = Omit<HomeRow, 'homes'>
// East side. The 11 December 2019 EA survey resolves the short roofs, deeper
// rear wings and the taller shared ridges towards the south. The marketing
// photographs of 11, 17, 21 and 29 show four different treatments of the bays.
// See the individual site records for dates, sources and estimated neighbours.
// The 2025 infill between 5 and 11 is outside these mapped outlines.
const east = {
  ...verge,
  type: 'stoneBayRow',
  edge: 4,
  outrigger: false,
  wall: 'gault:#c7b28c',
  cover: 'slate:#575961',
  gutter: '#343335',
  trim: '#e4dbca',
  frame: '#efece4',
  panes: [1, 1],
  porch: 'round',
  ring: 'render:#eee1cb',
  imposts: '#e8ddca',
  lintel: 'render:#e5d9c7',
  door: 0.91,
  doorStyle: 'panel',
  stackWall: 'gault:#b69e79',
  stackBand: 'brick:#a3573d',
  stackRows: 1,
  stackHigh: 1.03,
  pots: 4,
  potColour: '#a45e42',
  garden: 'wall',
  gardenWall: 'gault:#bea781',
  drive: 'none',
  paving: 'tiles',
  screen: false,
  flatBacks: true,
} satisfies HomeRowStyle

const red = {
  ...east,
  wall: 'brick:#a0533b',
  stackWall: 'brick:#8e4e39',
  stackBand: 'brick:#a65d40',
  heads: [2.58, 5.46],
  tall: [1.77, 1.54],
  bay: { wide: 2.52, out: 0.69, base: 'brick:#99583e', paint: '#e9ddc5' },
  band: 'render:#e5d7ba',
  bandOn: 'front',
  bandAt: [5.6],
  bandHigh: 0.23,
  dentil: 'brick:#93482e',
  gables: [{ at: 0, shared: true, wide: 3.6, top: 8.21 }],
  upperWindows: [
    [0.18, 1.01, 1],
    [0.66, 1.03, 1],
  ],
  rear: [5.12, 6.38, 'shed'],
} satisfies HomeRowStyle

const eastSide: HomeRow[] = [
  // Detached hipped roofs nearest Cherry Hinton Road.
  {
    ...verge,
    type: 'paleSemi',
    edge: 6,
    roof: 'hip',
    eaves: 5.3,
    ridge: 7.68,
    depth: 7.61,
    side: [2.64, 3.39, 'lean'],
    rear: [2.69, 3.31, 'lean'],
    wall: 'brick:#9d654a',
    upper: 'render:#dfd6c6',
    cover: 'plain:#775643',
    porch: 'hood',
    bay: false,
    lower: [[0.69, 2.38, 3]],
    upperWindows: [
      [0.2, 1.43, 2],
      [0.68, 2.25, 3],
    ],
    garden: 'privet',
    drive: 'front',
    homes: [
      [
        'w172667556',
        'C',
        {
          lower: [
            [0.21, 2.18, 3],
            [0.78, 2.16, 3],
          ],
          paint: '#485542',
        },
      ],
      [
        'w172667468',
        'L',
        {
          edge: 2,
          depth: 6.45,
          ridge: 7.38,
          door: 1.9,
          paint: '#5b5045',
          wall: 'render:#e9e4d7',
          stack: 'right',
          drive: 'full',
          paving: 'gravel',
          garden: 'open',
        },
      ],
    ],
  },
  // 11 and 13. Red courses return as a stepped diamond at the party wall.
  {
    ...east,
    type: 'tallBayRow',
    depth: 8.44,
    eaves: 6.42,
    ridge: 8.58,
    rear: [5.22, 6.52, 'shed'],
    heads: [2.76, 5.88],
    tall: [1.98, 2.02],
    bay: {
      shape: 'canted',
      storeys: 2,
      top: 'hip',
      wide: 3.19,
      out: 0.76,
      at: 0.61,
      lights: 1,
      base: 'gault:#cbbb9d',
      apron: 'render:#ecdfce',
      paint: '#efe3d3',
      pier: 0.29,
      moulded: true,
    },
    upperWindows: [],
    keystone: true,
    band: 'brick:#b15437',
    bandHigh: 0.084,
    bandOn: 'front',
    bandAt: [0.76, 2.35, 3.56, 4.58, 5.87],
    dentil: 'brick:#ab5436',
    cogged: 'eaves',
    paving: 'gravel',
    divider: 'fence',
    dividerHigh: 1.1,
    homes: [
      ['w172667579', 'R', { paint: '#81969d', garden: 'open', drive: 'full', loft: ['box'] }],
      [
        'w173450849',
        'L',
        { edge: 2, paint: '#423431', garden: 'hedge', doorStyle: 'stained', loft: ['lights'] },
      ],
    ],
  },
  // 15 and 17. Pale painted fronts, low pierced parapets and paired narrow sashes.
  {
    ...east,
    depth: 6.94,
    eaves: 5.82,
    ridge: 7.96,
    ridgeAt: 3.05,
    rear: [5.17, 6.4, 'shed'],
    coat: 'painted:#edeae2',
    cover: 'pantile:#895641',
    crest: '#985c3c',
    dentil: 'painted:#eee9db',
    cogged: 'eaves',
    heads: [2.51, 5.33],
    tall: [1.76, 1.53],
    bay: { wide: 2.77, out: 0.77, at: 0.63, top: 'battlement', paint: '#f0ede4' },
    upperWindows: [
      [0.19, 0.93, 1],
      [0.54, 0.56, 1],
      [0.72, 0.56, 1],
    ],
    divider: 'rail',
    railFoot: 0.06,
    homes: [
      ['w172667536', 'R', { paint: '#486274' }],
      ['w173450850', 'L', { paint: '#546f7e', screen: true }],
    ],
  },
  // 19 and 21. Full brick square bays under separate pointed gables.
  {
    ...east,
    type: 'tallBayRow',
    depth: 7.56,
    eaves: 6.15,
    ridge: 8.23,
    rear: [5.32, 6.46, 'shed'],
    crest: '#9b5942',
    crested: true,
    finial: '#985338',
    trim: '#49474a',
    dentil: 'gault:#b7a17d',
    heads: [2.64, 5.57],
    tall: [1.81, 1.69],
    bay: {
      shape: 'square',
      storeys: 2,
      top: 'flat',
      wide: 2.99,
      out: 1.24,
      at: 0.639,
      lights: 2,
      pier: 0.32,
      base: 'gault:#c0ad84',
      brick: 'gault:#c6b58f',
      apron: 'gault:#c6b58f',
      paint: '#e9decb',
    },
    gables: [{ wide: 3.04, out: 1.24, top: 8.16, low: 5.87 }],
    upperWindows: [[0.165, 0.72, 1]],
    porch: 'none',
    door: 0.83,
    doorStyle: 'tall',
    garden: 'rail',
    railFoot: 0.07,
    divider: 'rail',
    paving: 'gravel',
    homes: [
      ['w172667467', 'R', { paint: '#21332c', lintel: 'render:#d5bd93' }],
      ['w173450846', 'L', { paint: '#eae7de', screen: true }],
    ],
  },
  // The three red pairs. The outer part of No 23 and the near flank
  // of No 31 are visible beyond the photographed pairs. Backs estimated.
  {
    ...red,
    depth: 7.4,
    eaves: 6.08,
    ridge: 8.34,
    rear: [
      [5.12, [5.16, 6.34, 'shed']],
      [5, [2.5, 3.05, 'lean']],
    ],
    homes: [
      ['w172667482', 'R', { paint: '#294867', loft: ['lights'], garden: 'hedge' }],
      ['w173450851', 'L', { paint: '#3b4c53', garden: 'wall', drive: 'front', paving: 'gravel' }],
    ],
  },
  {
    ...red,
    edge: 2,
    depth: 7.53,
    eaves: 6.14,
    ridge: 8.33,
    divider: 'hedge',
    garden: 'hedge',
    homes: [
      ['w172667543', 'R', { paint: '#743e29' }],
      ['w173450845', 'L', { paint: '#a75229' }],
    ],
  },
  {
    ...red,
    depth: 7.59,
    eaves: 6.05,
    ridge: 8.25,
    homes: [
      ['w172667521', 'R', { paint: '#344c44', garden: 'privet', drive: 'front' }],
      ['w173450844', 'L', { paint: '#64332e', wall: 'brick:#8e503d', garden: 'open' }],
    ],
  },
]

export default {
  homes: [
    ...eastSide,
    // A taller roof just behind the corner, with a broad front and short
    // return to Cherry Hinton Road. Keep the north end clear of the junction.
    {
      ...verge,
      type: 'tallBayRow',
      edge: 0,
      eaves: 6.3,
      ridge: 9.3,
      roof: 'hip',
      outrigger: false,
      upper: 'render:#e4dccb',
      wall: 'brick:#9d624a',
      cover: 'plain:#6c5044',
      bay: { wide: 2.7, out: 0.83, top: 'hip', lights: 3 },
      doorStyle: 'half',
      porch: 'arch',
      garden: 'hedge',
      paving: 'gravel',
      drive: 'front',
      homes: [
        [
          'w173463222',
          'LR',
          {
            each: {
              0: { paint: '#334650', lower: [[0.39, 0.9, 1]], upperWindows: [[0.23, 1.6, 2]] },
              1: { paint: '#5e3935', garden: 'open', upperWindows: [[0.23, 1.6, 2]] },
            },
          },
        ],
      ],
    },
    {
      ...pair,
      depth: 7.46,
      eaves: 6.5,
      ridge: 8.75,
      rear: [5.2, 6.41, 'gable'],
      bandAt: [3.1, 5.9],
      heads: [2.65, 5.54],
      tall: [1.72, 1.6],
      homes: [
        ['w172667560', 'R', { paint: '#2c4863', loft: ['light'], paving: 'tiles' }],
        [
          'w173463221',
          'L',
          { paint: '#5b3630', garden: 'picket', bay: { wide: 2.04 }, rear: [3.2, 4.33, 'lean'] },
        ],
      ],
    },
    {
      ...pair,
      depth: 7.22,
      eaves: 6.69,
      ridge: 8.35,
      type: 'tallBayRow',
      porch: 'round',
      bay: { wide: 2.6, out: 0.7 },
      bandAt: [3.16, 5.96],
      heads: [2.74, 5.73],
      tall: [1.82, 1.65],
      rear: [5.58, 6.66, 'gable'],
      homes: [
        ['w172667481', 'R', { paint: '#283c40', loft: ['box'], paving: 'block', garden: 'open' }],
        ['w173463219', 'L', { edge: 2, paint: '#51614d', drive: 'none', coat: 'painted:#ece6d8' }],
      ],
    },
    {
      ...pair,
      depth: 6.87,
      eaves: 7.1,
      ridge: 8.45,
      rear: [5.35, 6.6, 'gable'],
      wall: 'gault:#b6a079',
      bay: { wide: 2.56, out: 0.75, lights: 2 },
      cogged: 'eaves',
      bandAt: [3.17, 6.34],
      heads: [2.82, 6.05],
      tall: [1.91, 1.8],
      homes: [
        ['w172667477', 'R', { paint: '#6b3830', loft: ['light'], paving: 'flags' }],
        ['w173463233', 'L', { edge: 2, paint: '#274355', garden: 'privet', rear: [3.1, 4.34, 'lean'] }],
      ],
    },
    // A narrow frontage beside a broader one. Both run deep into the plot.
    {
      ...pair,
      depth: 7.24,
      eaves: 6.7,
      ridge: 8.7,
      rear: [4.9, 6.21, 'gable'],
      bandAt: [3.1, 6.05],
      heads: [2.65, 5.7],
      tall: [1.78, 1.62],
      homes: [
        [
          'w172667475',
          'R',
          { paint: '#364c43', bay: { wide: 1.95, out: 0.54 }, drive: 'none', garden: 'picket' },
        ],
        [
          'w173463230',
          'L',
          { edge: 2, paint: '#303643', bay: { wide: 2.64 }, paving: 'block', loft: ['lights'] },
        ],
      ],
    },
    {
      ...pair,
      type: 'redBayRow',
      depth: 8,
      eaves: 6.65,
      ridge: 8.35,
      rear: [5.65, 6.9, 'gable'],
      wall: 'gault:#c2ab81',
      bay: { wide: 2.67, out: 0.78, lights: 2 },
      porch: 'round',
      bandAt: [3.03, 5.86],
      heads: [2.73, 5.7],
      tall: [1.79, 1.7],
      homes: [
        ['w172667499', 'R', { paint: '#534039', loft: ['box'], garden: 'privet' }],
        ['w173463228', 'L', { edge: 2, paint: '#1d4150', paving: 'tiles', garden: 'wall' }],
      ],
    },
  ],
  // A much shallower block at the foot of the run, with its only rear
  // projection at the northern end. Use and exact door count uncertain.
  blocks: [
    [
      'w172667465',
      'councilFlats',
      {
        front: 0,
        floors: 2,
        eaves: 6.4,
        ridge: 8.1,
        roof: 'gable',
        wall: 'gault:#bda47a',
        cover: 'slate:#615e5b',
        frame: '#edece5',
        door: '#33474b',
        bands: [[3.15, 0.18, 'brick:#915845']],
        canopy: 'hood',
        walls: { 0: ['WnwWnwWnwWnwWnw', 'WDwWnwWDwWnwWDw'], 1: ['.w.', '.s.'], 4: ['wWsWwWsWwWsW'] },
        usual: ['s'],
      },
    ],
  ],
} satisfies StreetStudy
