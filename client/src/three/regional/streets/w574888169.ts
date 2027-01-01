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

export default {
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
  ],
} satisfies StreetStudy
