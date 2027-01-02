import type { HomeChange, HomeRow, Wing } from '../homeTypes'
import type { StreetStudy } from '../streetStudies'

// Two pairs between the Arbury Road junction and Birch Close.
// https://www.geograph.org.uk/photo/5562428
// https://www.geograph.org.uk/photo/6835256
// EA TL4560 locates two party stacks on each hip. The side dormers,
// stacks, front planting and private drives are in miltonGardenPairs.
const white = '#eeeae0'
const lowTiles = 'agedClay:#684637'
const roof = 'plain:#4d413b'
const core = {
  type: 'paleSemi',
  eaves: 5.276,
  ridge: 7.722,
  roof: 'hip',
  overhang: 0.217,
  depth: 8.284,
  cover: roof,
  hood: lowTiles,
  gutter: '#4f504e',
  trim: white,
  pipe: '#d8dcd6',
  plinth: 'render:#635b55',
  frame: white,
  glazing: 'top',
  sill: '#d8dcd4',
  stack: 'none',
  side: false,
  rear: [4.861, 6.213, 'hip'],
  doorStyle: 'none',
  porch: 'none',
  bay: { shape: 'canted', top: 'hip', wide: 3.412, out: 0.912, hipRise: 0.681, at: 0.521, lights: 4 },
  lower: [],
  upperWindows: [[0.521, 2.874, 4, 4.992, 1.341]],
  garden: 'none',
  drive: 'none',
  screen: false,
  bins: false,
} satisfies HomeChange & { type: 'paleSemi' }

// The map takes the side lobby all the way out to the front wall.
// Pull it back and carry the tiles down over its entrance.
function lobby(
  side: 'left' | 'right',
  trim: number,
  wide: number,
  paint: '#455367' | '#8b5637',
  rear?: [number, number, number, number]
): HomeChange {
  const left = side === 'left'
  const party = left ? 'right' : 'left'
  const wing: Wing = {
    eaves: 2.584,
    ridge: 5.524,
    roof: 'gable',
    cover: roof,
    paint,
    walls: {
      front: { door: left ? 0.67 : 0.33, lower: [[left ? 0.218 : 0.782, 0.333, 1, 2.16, 1.025]] },
      rear: {},
      [side]: { lower: [[0.564, 0.69, 1, 2.313, 1.423]], upper: [[0.51, 0.655, 1, 4.416, 1.146]] },
      [party]: {},
    },
  }
  const add: NonNullable<HomeChange['add']> = [
    { at: left ? [-2.522, 0, 1.358, 8.284] : [wide, wide + 2.522, 1.358, 8.284], wing },
  ]
  if (rear) add.push({ at: rear, wing: [4.988, 6.476, 'hip'] })
  return {
    edge: left ? 2 : 0,
    stretch: left ? [-trim, 0] : [0, -trim],
    add,
    walls: { [side]: { lower: [], upper: [[left ? 0.896 : 0.104, 0.642, 1, 4.861, 1.131]] }, [party]: {} },
  }
}

// The five steep roofs opposite Birch Close. Despite their mapped
// storey count only the gabled windows stand above the low eaves.
// Read the separate cross ridges and party stacks from EA TL4560.
// https://www.geograph.org.uk/photo/5505739
const buff = 'render:#e6d8af'
const east = {
  type: 'bungalow',
  roof: 'gable',
  wall: buff,
  cover: 'plain:#655545',
  overhang: 0.204,
  ridge: 8.081,
  ridgeAt: 5.476,
  eaves: 2.845,
  depth: 8.478,
  rearEaves: 5.232,
  rear: [2.61, 4.266, 'gable'],
  stack: 'far',
  stackWall: 'brick:#85503e',
  stackHigh: 0.827,
  pots: 3,
  potColour: '#97523b',
  porch: 'lean',
  porchSize: [1.553, 0.945],
  hood: 'plain:#675546',
  paint: '#3a4a43',
  door: 1.239,
  frame: '#f1efea',
  trim: '#e0ddcf',
  gutter: '#443e38',
  glazing: 'top',
  lower: [[0.638, 2.686, 3, 2.237, 1.414]],
  plinth: 'brick:#854b3f',
  drive: 'none',
  garden: 'none',
} satisfies Omit<HomeRow, 'homes'>

const gabled: HomeRow[] = [
  {
    ...east,
    edge: 2,
    door: 1.524,
    stack: 'left',
    wall: 'render:#e6e4de',
    rearEaves: 2.84,
    depth: 11.492,
    ridgeAt: 5.746,
    gables: [{ wide: 5.5, at: 0.691, low: 2.832, top: 7.416, window: [2.205, 3, 1.313, 0.422] }],
    lower: [[0.684, 2.956, 4, 2.145, 1.376]],
    cover: 'plain:#56493e',
    porch: 'lean',
    porchAt: 0.492,
    porchSize: [8.18, 1.134],
    porchFoot: 'posts',
    homes: [['w129911798', 'R']],
  },
  {
    ...east,
    edge: 4,
    gables: [{ wide: 5.224, at: 0.633, top: 7.248, window: [1.946, 3, 1.261, 0.477] }],
    homes: [
      ['w176797232', 'L'],
      ['w176797228', 'R', { paint: '#78573b' }],
    ],
  },
  {
    ...east,
    edge: 4,
    depth: 8.413,
    ridge: 7.816,
    ridgeAt: 5.227,
    wall: 'render:#e6e1d0',
    cover: 'agedClay:#664a37',
    gables: [{ wide: 5.313, at: 0.656, top: 7.116, window: [2.024, 3, 1.266, 0.45] }],
    homes: [
      ['w176797233', 'L', { paint: '#66463e' }],
      ['w176797229', 'R', { stack: 'both' }],
    ],
  },
]

// 244–256 on the east. The gables and the casements with lights at the
// head are most legible on the two pairs nearest 205. Use the stepped
// outlines for their recessed entrances and the EA roof survey for
// heights. Estimate the less visible bays at 244–248, tiling and colours.
// Gardens follow the new paths in miltonBirch.
// https://www.geograph.org.uk/photo/5134413
// https://www.geograph.org.uk/photo/4831278
const paired = {
  type: 'wingPair',
  roof: 'hip',
  wall: 'render:#e2dfd3',
  upper: 'render:#e2dfd3',
  sides: 'brick:#a8795f',
  cover: 'agedClay:#715341',
  frame: white,
  sill: '#dad6c9',
  trim: '#e1ded4',
  gutter: '#443d36',
  stack: 'far',
  stackWall: 'brick:#995e47',
  stackHigh: 0.95,
  pots: 3,
  porch: 'arch',
  porchSize: [1.16, 0.37],
  door: 0.81,
  paint: '#31554c',
  upperWindows: [[0.133, 0.83, 2, 4.88, 1.14]],
  garden: 'none',
  drive: 'none',
  screen: false,
  bins: false,
  quoins: false,
  flatBacks: true,
  rear: [2.67, 3.7, 'lean'],
} satisfies Omit<HomeRow, 'homes'>

const projection = (eaves: number, ridge: number, wide: number): Wing => ({
  eaves,
  ridge,
  roof: 'gable',
  walls: {
    front: {
      bay: { shape: 'canted', storeys: 2, wide, out: 0.52, top: 'flat', lights: 3, apron: 'render:#e4e2d9' },
      lower: [],
      upper: [],
    },
    left: {},
    right: {},
  },
})

const eastPairs: HomeRow[] = [
  {
    ...paired,
    eaves: 6.05,
    ridge: 8.35,
    depth: 8.57,
    // The ridge centres of 244 and 246 are staggered by 0.84 m.
    // One long party stack spans both slopes.
    stackLong: 1.96,
    pots: 5,
    wall: 'brick:#ab7659',
    sides: 'gault:#b99b77',
    cover: 'plain:#5e473d',
    front: projection(5.81, 8.02, 3.47),
    homes: [
      ['w176796646', 'R', { edge: [4, 6], door: 1.41, paint: '#434d5d' }],
      ['w176796647', 'L', { edge: [4, 6], door: 1.19, paint: '#862f27' }],
    ],
  },
  {
    type: 'detached',
    edge: 2,
    roof: 'gable',
    eaves: 5.8,
    ridge: 7.5,
    depth: 8.73,
    rear: [3.23, 4.15, 'hip'],
    wall: 'render:#ebe4d3',
    sides: 'brick:#94644e',
    cover: 'plain:#55463e',
    porch: 'lean',
    door: 1.76,
    doorStyle: 'stained',
    stack: 'left',
    stackWall: 'brick:#93604a',
    pots: 3,
    bay: { shape: 'square', top: 'hip', wide: 3.05, out: 0.64, lights: 4, at: 0.68 },
    upperWindows: [
      [0.24, 1.41, 2],
      [0.68, 2.25, 3],
    ],
    garden: 'none',
    drive: 'none',
    screen: false,
    bins: false,
    flatBacks: true,
    homes: [['w129912039', 'R']],
  },
  {
    ...paired,
    eaves: 5.5,
    ridge: 7.6,
    depth: 8.27,
    front: projection(5.31, 7.41, 3.58),
    homes: [
      ['w176796643', 'R', { edge: [4, 0], door: 0.94 }],
      ['w176796649', 'L', { edge: [4, 6], paint: '#654634', wall: 'dash:#d7cfb8' }],
    ],
  },
  {
    ...paired,
    eaves: 5.4,
    ridge: 7.45,
    depth: 8.62,
    cover: 'plain:#754b39',
    sides: 'brick:#ad7858',
    trim: '#493933',
    front: projection(5.28, 7.32, 3.51),
    homes: [
      ['w176796640', 'R', { edge: [4, 0], paint: '#3c4254' }],
      ['w176796650', 'L', { edge: [2, 4], paint: '#763b32', wall: 'render:#e2ddcc' }],
    ],
  },
]

// The two low gault fronts then Parisian House and the deeper gable
// beside the old post box. The Geograph camera grid for 5134785 falls
// further south. The gable and both low roofs place the view, with the
// eaves and ridge directions in the EA survey. Side doors and less
// visible casements are estimates. Keep garden access from the footway.
// https://www.geograph.org.uk/photo/5134785
// https://www.geograph.org.uk/photo/4831282
const west = {
  type: 'detached',
  edge: 0,
  garden: 'none',
  drive: 'none',
  bins: false,
  screen: false,
  bay: false,
  roof: 'gable',
  porch: 'none',
  stack: 'none',
  stackWall: 'brick:#76453a',
  frame: white,
  sill: '#edece4',
  gutter: '#52483d',
  trim: '#e1dfd5',
  flatBacks: true,
  glazing: 'top',
} satisfies Omit<HomeRow, 'homes'>
const byCourt = {
  ...west,
  wall: 'gault:#9f7151',
  sides: 'gault:#a67c55',
  cover: 'concrete:#5d554e',
  overhang: 0.29,
  doorStyle: 'half',
  door: 1.74,
  porch: 'canopy',
  porchSize: [3.48, 1.23],
  upperWindows: [
    [0.22, 1.24, 2, 4.9, 1.28],
    [0.56, 1.85, 3, 4.9, 1.28],
    [0.81, 1.23, 2, 4.9, 1.28],
  ],
  lower: [[0.63, 2.98, 4, 2.29, 1.41]],
} satisfies Omit<HomeRow, 'homes'>

const byDownhams: HomeRow[] = [
  {
    ...byCourt,
    eaves: 5.1,
    ridge: 6.9,
    homes: [['w171883030', 'L', { paint: '#4f4638' }]],
  },
  {
    ...byCourt,
    eaves: 5.3,
    ridge: 7,
    homes: [['w171883057', 'R', { paint: '#283640' }]],
  },
  {
    ...west,
    ridges: 'across',
    eaves: 5.92,
    ridge: 8.54,
    wall: 'brick:#a55439',
    upper: 'dash:#a28b68',
    split: 2.99,
    cover: 'plain:#553c35',
    trim: '#4f4035',
    overhang: 0.15,
    doorStyle: 'none',
    paint: '#382d29',
    // The two stacks along the short ridge are in miltonBirch.
    potColour: '#97492c',
    stackHead: 'corbel',
    plinth: 'render:#524a43',
    sill: '#95433c',
    heads: [2.44, 5.29],
    tall: [1.72, 1.48],
    lower: [[0.224, 1.62, 3, 2.44, 1.57]],
    upperWindows: [
      [0.224, 1.52, 3, 5.29, 1.48],
      [0.709, 1.71, 3, 5.29, 1.48],
    ],
    walls: { right: { lower: [], upper: [[0.56, 0.75, 1, 5.26, 1.47]], door: 0.58 } },
    bay: {
      shape: 'square',
      storeys: 1,
      at: 0.706,
      wide: 3.45,
      out: 0.79,
      top: 'flat',
      lights: 2,
      base: 'brick:#a6553a',
      walls: 'brick:#a65d43',
      brick: 'brick:#8b4635',
    },
    homes: [['w171882992', 'L']],
  },
  {
    ...west,
    ridges: 'across',
    eaves: 4.4,
    ridge: 7.8,
    wall: 'dash:#9d9179',
    cover: 'agedClay:#665044',
    doorStyle: 'none',
    paint: '#743f30',
    stack: 'left',
    stackHigh: 0.84,
    pots: 2,
    roof: 'half',
    glazing: 'bars',
    lower: [[0.51, 3.36, 5, 2.21, 1.33]],
    upperWindows: [[0.51, 3.31, 5, 4.9, 1.31]],
    gableWindows: [[0.5, 0.87, 2, 6.58, 0.77]],
    walls: { left: { lower: [[0.52, 0.94, 2, 1.87, 0.81]], upper: [], door: 0.26 } },
    homes: [['w171883021', 'L']],
  },
]

// Paired white gables and dark chimneys beyond Middleton Close. The
// photograph catches 298–300 between the trees. The EA eaves include the
// gable tops further back at 292–294. Estimate the projection and
// recessed door, taking the tile colour from the unshaded slopes.
// https://www.geograph.org.uk/photo/5134408
const middletonPair = {
  type: 'tallBaySemi',
  edge: 2,
  garden: 'none',
  drive: 'none',
  screen: false,
  bins: false,
  flatBacks: true,
  wall: 'render:#e5e0ce',
  sides: 'brick:#9a7255',
  frame: white,
  trim: '#e3ded5',
  sill: '#d8d9cf',
  gutter: '#443d38',
  glazing: 'top',
  porch: 'arch',
  porchSize: [1.32, 0.56],
  stack: 'far',
  stackWall: 'brick:#784937',
  stackHigh: 1.14,
  pots: 4,
  cover: 'plain:#563f36',
  bay: { shape: 'canted', top: 'gable', wide: 3.39, out: 0.79, lights: 3, at: 0.66, gable: 'render:#ede9d9' },
  upperWindows: [[0.23, 1.03, 2, 5.17, 1.21]],
  door: 1.31,
} satisfies Omit<HomeRow, 'homes'>
const byMiddleton: HomeRow[] = [
  {
    ...middletonPair,
    roof: 'gable',
    eaves: 6.21,
    ridge: 8.5,
    depth: 8.1,
    homes: [
      ['w128504783', 'R', { paint: '#6c2e24' }],
      ['w430102270', 'L', { paint: '#43574b' }],
    ],
  },
  {
    ...middletonPair,
    roof: 'hip',
    eaves: 5.8,
    ridge: 8.45,
    depth: 8.63,
    homes: [
      [
        'w128504774',
        'R',
        {
          door: 2.2,
          bay: { wide: 3.47, at: 0.71 },
          paint: '#394953',
          upperWindows: [[0.24, 1.33, 2, 5.28, 1.34]],
        },
      ],
      ['w430102291', 'L', { paint: '#804d37', cover: 'plain:#705441' }],
    ],
  },
]

export default {
  // Keep the road finish when the full street in miltonBirch is distant.
  surface: 'asphalt:#6d7072',
  // The pedestrian surfaces were relaid with the cycle tracks.
  // https://www.greatercambridge.org.uk/news/milton-road-update-december-2023
  // https://www.greatercambridge.org.uk/news/milton-road-update-july-2024
  walks: [
    [0, -1, 'asphalt:#aea9a3'],
    [1, -1, 'asphalt:#aea9a3'],
    [2, -1, 'asphalt:#aea9a3'],
    [3, -1, 'asphalt:#aea9a3'],
    [4, -1, 'asphalt:#aea9a3'],
    [5, -1, 'asphalt:#aea9a3'],
    [6, -1, 'asphalt:#aea9a3'],
    [0, 1, 'asphalt:#aea9a3'],
    [1, 1, 'asphalt:#aea9a3'],
    [2, 1, 'asphalt:#aea9a3'],
    [3, 1, 'asphalt:#aea9a3'],
    [4, 1, 'asphalt:#aea9a3'],
  ],
  homes: [
    {
      ...core,
      wall: 'render:#e1e2db',
      setBack: 0.609,
      homes: [
        ['w176640988', 'L', lobby('left', 1.948, 4.75, '#8b5637', [-3.084, 1.785, 8.284, 15.11])],
        ['w176640989', 'R', lobby('right', 1.749, 4.751, '#455367', [0, 7.678, 8.284, 14.44])],
      ],
    },
    {
      ...core,
      wall: 'dash:#cecabb',
      cover: 'plain:#53413b',
      gutter: '#2b332e',
      homes: [
        ['w176640993', 'L', lobby('left', 1.56, 4.721, '#455367')],
        [
          'w176640994',
          'R',
          {
            ...lobby('right', 1.875, 4.747, '#455367'),
            wall: 'render:#dadbd3',
            upperWindows: [[0.521, 2.891, 4, 4.985, 1.355]],
          },
        ],
      ],
    },
    ...gabled,
    ...eastPairs,
    ...byDownhams,
    ...byMiddleton,
  ],
} satisfies StreetStudy
