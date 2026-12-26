import type { StreetStudy } from '../streetStudies'

// Seymour Street, south of Janes Court. The Historic England series of
// retirement housing records surviving bungalows on Seymour Street and
// distinguishes the demolished flats on Seymour Court (checked 2023).
// https://historicengland.org.uk/images-books/photos/volume/PSA01/04/H00819
// Dec 2026 OSM and 2022 EA composite. The four transverse bars each
// measure about 24 x 7 m. Use the low 3–4 m range, with one seat-height
// sill and a companion narrow light per room. The paths, flat parapets,
// subdivisions, which side the doors open on and all finishes are estimates.
const side = 'w3959621'
const tile = 'concrete:#665853'
const garden = {
  type: 'lowBungalow',
  road: side,
  depth: 7.1,
  edge: 3,
  wall: 'brick:#a07862',
  porch: 'hood',
  hood: '#6d6a60',
  paint: '#395252',
  glazing: 'top',
  plot: 2.2,
  garden: 'open',
  bins: false,
  drive: 'none',
  paving: 'flags',
  frame: '#e2e3dc',
  gutter: '#646562',
} as const
const garage = {
  wall: 'brick:#886253',
  trim: '#474849',
  roof: 'flat',
  cover: 'felt:#656561',
  paths: false,
} as const
export default {
  homes: [
    {
      ...garden,
      lower: [
        [0.408, 0.74, 1],
        [0.747, 1.97, 3],
      ],
      roof: 'gable',
      eaves: 3.22,
      ridge: 3.42,
      homes: [
        ['w133620906', 'RLLR', { depth: 7.34, each: { 0: { paint: '#35516b' }, 2: { paint: '#743c31' } } }],
        [
          'w133620901',
          'RLRL',
          {
            eaves: 3.34,
            ridge: 3.51,
            wall: 'brick:#9e715a',
            each: { 1: { paint: '#5e4538' }, 3: { porch: 'recess' } },
          },
        ],
        [
          'w133620908',
          'RLRL',
          {
            eaves: 3,
            ridge: 3.9,
            cover: tile,
            depth: 7.36,
            each: { 0: { paint: '#475663' }, 1: { paint: '#5f4740' } },
          },
        ],
        [
          'w133620896',
          'LRRL',
          {
            wall: 'brick:#916853',
            depth: 7.03,
            edge: 1,
            each: { 2: { paint: '#7b4239' }, 3: { paint: '#335372' } },
          },
        ],
      ],
    },
    // Deep pair gables face Seymour. Place the entrance in the narrow end
    // under each measured roof. Keep the path outside the cycleway mouth.
    {
      type: 'lowSemi',
      edge: 0,
      road: side,
      ridges: 'across',
      garden: 'open',
      drive: 'none',
      bins: false,
      screen: false,
      depth: 9.2,
      eaves: 5.05,
      ridge: 6.55,
      wall: 'brick:#9c725e',
      cover: tile,
      porch: 'recess',
      paving: 'flags',
      homes: [
        ['w133620902', 'L', { rear: [2.47, 3, 'lean'], paint: '#583632' }],
        ['w132837259', 'R', { rear: 2.61, paint: '#254639', wall: 'brick:#ae816a', garden: 'none' }],
      ],
    },
    {
      type: 'lowBungalow',
      edge: 1,
      road: side,
      depth: 5.65,
      eaves: 2.72,
      ridge: 4.35,
      wall: 'brick:#967465',
      cover: tile,
      plot: 2.4,
      lower: [
        [0.09, 1.32, 2],
        [0.29, 2.12, 3],
        [0.68, 2.14, 3],
        [0.89, 1.48, 2],
      ],
      homes: [['w252519660', 'C', { paint: '#385344' }]],
    },
    {
      type: 'buffHouse',
      edge: 2,
      road: side,
      eaves: 5.3,
      ridge: 8.2,
      depth: 6.6,
      drive: 'none',
      garden: 'open',
      bins: false,
      upperWindows: [
        [0.12, 1.14, 2],
        [0.28, 1.56, 2],
        [0.52, 1.4, 2],
        [0.74, 1.36, 2],
        [0.91, 1.05, 2],
      ],
      lower: [
        [0.12, 1.24, 2],
        [0.28, 1.83, 3],
        [0.74, 1.83, 3],
        [0.91, 1.05, 2],
      ],
      homes: [
        [
          'w132841807',
          'C',
          {
            porch: 'hood',
            paint: '#375152',
            walls: { left: { lower: [[0.45, 1.84, 3]], upper: [[0.39, 1.24, 2]] } },
          },
        ],
      ],
    },
  ],
  blocks: [
    // Separate doors face the gap between each pair of garage ranges.
    ['w1027464783', 'store', { ...garage, front: 3, walls: { 3: ['GGGGGGGG'] }, garageDoor: '#657170' }],
    ['w1027464784', 'store', { ...garage, front: 1, walls: { 1: ['GGGGG'] }, garageDoor: '#7e817d' }],
    ['w1029418881', 'store', { ...garage, front: 3, walls: { 3: ['GGGGGGGGGGG'] }, garageDoor: '#697885' }],
    ['w1040561424', 'store', { ...garage, front: 1, walls: { 1: ['GGGGG'] }, garageDoor: '#888981' }],
    // Two square blocks between the bend and Brookfields.
    [
      'w331559426',
      'courtFlats',
      {
        front: 1,
        floors: 2,
        eaves: 5.8,
        ridge: 8.1,
        roof: 'hip',
        wall: 'gault:#b79972',
        cover: tile,
        walls: { 1: ['wnnw', 'wDnw'], 3: ['WwwW', 'WwwW'] },
        usual: ['ws'],
        frame: '#eeeae2',
      },
    ],
    [
      'w331559427',
      'courtFlats',
      {
        front: 3,
        floors: 2,
        eaves: 5.8,
        ridge: 8,
        roof: 'hip',
        wall: 'gault:#bca17a',
        cover: tile,
        walls: { 3: ['WnnW', 'WnDW'], 1: ['wwww', 'wwww'] },
        usual: ['sw'],
        door: '#376057',
      },
    ],
  ],
} satisfies StreetStudy
