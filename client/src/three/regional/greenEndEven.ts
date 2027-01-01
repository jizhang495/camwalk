import type { HomeChange, HomeRow } from './homeTypes'

// D10 B262. Green End Road, from the flats opposite Kendal Way to
// Enniskillen Road. Each pair shares its eaves and a stepped ridge.
// Heights follow the Environment Agency surface and terrain models.
const white = '#edebe4'
const dark = '#39322b'
const paired: HomeChange = {
  edge: 2,
  roof: 'hip',
  overhang: 0.163,
  wall: 'gault:#b79d73',
  quoins: 'brick:#a65c3e',
  trim: dark,
  gutter: dark,
  pipe: dark,
  frame: white,
  sill: white,
  stack: 'far',
  stackHigh: 0.98,
  stackWall: 'gault:#ab9468',
  stackBand: 'brick:#97573d',
  pots: 4,
  heads: [2.413, 5.114],
  tall: [1.55, 1.365],
  upperWindows: [
    [0.241, 1.228, 2],
    [0.68, 1.721, 3],
  ],
  bay: {
    shape: 'canted',
    top: 'hip',
    lights: 3,
    at: 0.669,
    wide: 2.536,
    out: 0.693,
    hipRise: 0.59,
    fascia: dark,
  },
  lower: [[0.12, 0.418, 1, 2.204, 1.128]],
  door: 1.546,
  doorStyle: 'half',
  sideLight: false,
  porch: 'none',
  garden: 'open',
  drive: 'side',
  paving: 'flags',
  bins: false,
  screen: false,
}

// Two independent gables flank the narrow carport. Both footprints
// carry the same mapped house number. The white entrance is the one
// shown as 142. The next gable has a dark door at its right-hand end.
// https://www.rightmove.co.uk/house-prices/details/2138ee3b-6ba1-46fc-a96e-7fc75f64e447
// https://www.rightmove.co.uk/house-prices/details/9006914f-b0c4-452e-8066-eef40dfafd66
const gables: HomeChange = {
  edge: 2,
  ridges: 'across',
  roof: 'gable',
  overhang: 0.183,
  wall: 'brick:#b58667',
  quoins: false,
  cover: 'plain:#805642',
  gutter: dark,
  trim: dark,
  pipe: dark,
  frame: white,
  sill: white,
  stackWall: 'brick:#a87056',
  stackBand: 'brick:#945d4a',
  stack: 'both',
  stackHigh: 0.63,
  pots: 2,
  heads: [2.387, 5.083],
  tall: [1.469, 1.247],
  door: 1.961,
  sideLight: false,
  porch: 'lean',
  porchSize: [1.637, 0.746],
  porchPaint: white,
  upperWindows: [
    [0.274, 0.966, 2],
    [0.655, 1.722, 3],
  ],
  garden: 'open',
  drive: 'side',
  screen: false,
  paving: 'tarmac',
  bins: false,
}

export const greenEndEven: HomeRow[] = [
  // The later view shows the new gabled door cover and short divider at 134.
  // https://www.rightmove.co.uk/house-prices/details/a4a13963-c1ef-4007-a148-95464e023f19
  // https://www.rightmove.co.uk/house-prices/details/e36791ed-60ec-4b71-9302-903d30d8a714
  {
    type: 'paleSemi',
    ...paired,
    eaves: 5.406,
    ridge: 7.781,
    cover: 'concrete:#895438',
    crest: '#855138',
    wall: 'render:#efe5c8',
    plinth: 'brick:#99654b',
    glazing: 'top',
    lower: [[0.121, 0.363, 1, 2.188, 0.729]],
    upperWindows: [
      [0.257, 1.182, 2],
      [0.686, 1.82, 3],
    ],
    homes: [
      [
        'w135922244',
        'L',
        {
          stack: 'none',
          paint: '#38302c',
          door: 1.622,
          doorStyle: 'fan',
          porch: 'gable',
          porchPaint: white,
          porchSize: [1.947, 0.756],
          drive: 'full',
          paving: 'gravel',
          bay: { at: 0.696, wide: 2.861, out: 0.687, lights: 2, hipRise: 0.631 },
        },
      ],
      [
        'w430102107',
        'R',
        {
          wall: 'render:#eee7d7',
          paint: '#30251f',
          door: 1.908,
          doorStyle: 'panel',
          porch: 'lean',
          hood: 'plain:#96513c',
          drive: 'full',
          paving: 'gravel',
          upperWindows: [
            [0.277, 1.169, 2, 5.091, 1.167],
            [0.708, 1.812, 3],
          ],
          bay: { shape: 'square', at: 0.701, wide: 2.696, out: 0.635, lights: 4, top: 'flat' },
        },
      ],
    ],
  },
  // The lighter porch at 140 sits beside the first freestanding gable.
  // https://www.rightmove.co.uk/house-prices/details/d51b7077-671f-4f87-91ee-bdeb91b496d7
  {
    type: 'paleSemi',
    ...paired,
    eaves: 5.369,
    ridge: 7.827,
    cover: 'concrete:#864e36',
    crest: '#87543c',
    stackHigh: 0.903,
    wall: 'render:#f1eee4',
    bay: { shape: 'canted', at: 0.672, wide: 2.66, out: 0.672, lights: 3, top: 'hip', hipRise: 0.659 },
    upperWindows: [
      [0.249, 1.181, 2],
      [0.697, 1.742, 3],
    ],
    lower: [],
    door: 1.42,
    hood: 'plain:#74513f',
    homes: [
      [
        'w135922246',
        'L',
        {
          stack: 'none',
          paint: '#554238',
          frame: '#f1eeee',
          door: 1.652,
          lower: [[0.121, 0.454, 1, 2.174, 0.947]],
          garden: 'open',
          drive: 'front',
        },
      ],
      [
        'w430102113',
        'R',
        {
          wall: 'render:#e6d3bf',
          paint: white,
          porch: 'glazed',
          porchBase: 'brick:#a66950',
          door: 1.621,
          doorStyle: 'tall',
          paving: 'tarmac',
        },
      ],
    ],
  },
  {
    type: 'detached',
    ...gables,
    eaves: 5.268,
    ridge: 8.116,
    homes: [
      [
        'w135922243',
        'R',
        {
          bay: false,
          paint: white,
          doorStyle: 'stained',
          lower: [
            [0.128, 0.481, 1, 2.379, 0.946],
            [0.691, 1.947, 3],
          ],
          hood: 'agedClay:#635543',
          walls: { right: { lower: [], upper: [[0.364, 0.964, 2, 5.055, 1.283]] } },
          add: [
            {
              at: [6.585, 8.788, 0.059, 4.979],
              wing: {
                roof: 'flat',
                eaves: 2.714,
                open: 2.491,
                posts: true,
                wall: 'board:#897057',
                cover: 'felt:#74665a',
                trim: '#624937',
              },
            },
          ],
        },
      ],
    ],
  },
  {
    type: 'detached',
    ...gables,
    eaves: 5.353,
    ridge: 8.218,
    trim: white,
    cover: 'agedClay:#81553a',
    stack: 'right',
    homes: [
      [
        'w135922242',
        'R',
        {
          wall: 'brick:#af7756',
          doorStyle: 'stained',
          door: 1.83,
          paint: '#732e2c',
          lower: [[0.115, 0.573, 1, 2.216, 0.977]],
          bay: { shape: 'square', top: 'flat', at: 0.662, wide: 2.792, out: 0.717, lights: 3 },
          hood: 'agedClay:#79503a',
          paving: 'block',
          walls: { left: { lower: [] }, right: { lower: [], upper: [[0.5, 1.077, 2, 4.978, 1.158]] } },
          add: [
            {
              at: [6.657, 8.119, 2.387, 7.091],
              wing: {
                roof: 'lean',
                eaves: 2.412,
                ridge: 3.231,
                wall: 'brick:#ad724e',
                cover: 'agedClay:#735039',
                trim: '#dcc9ae',
                walls: { front: { lower: [] }, right: { lower: [[0.637, 1.13, 2, 2.051, 0.987]] } },
              },
            },
          ],
        },
      ],
    ],
  },
  // One continuous tiled hood, then the panel array on the far slope.
  // The white door and bare roof at 148 were both different in 2017.
  // https://www.rightmove.co.uk/house-prices/details/b317da62-0169-4929-8fd5-74908bae22ca
  // https://www.rightmove.co.uk/house-prices/details/9006914f-b0c4-452e-8066-eef40dfafd66
  {
    type: 'quoinedSemi',
    ...paired,
    band: 'brick:#b67551',
    bandOn: 'front',
    bandAt: [3.377],
    bandHigh: 0.092,
    eaves: 5.391,
    ridge: 7.821,
    cover: 'concrete:#774b36',
    crest: '#995238',
    wall: 'gault:#b9a27a',
    hood: 'agedClay:#604842',
    heads: [2.398, 5.134],
    tall: [1.586, 1.488],
    lower: [[0.129, 0.506, 1, 2.216, 1.087]],
    homes: [
      [
        'w135922241',
        'L',
        {
          stack: 'none',
          door: 1.686,
          paint: white,
          doorStyle: 'half',
          porch: 'lean',
          porchPaint: white,
          bay: { shape: 'square', lights: 4, top: 'flat', at: 0.708, wide: 2.569, out: 0.631 },
          paving: 'block',
        },
      ],
      [
        'w430102115',
        'R',
        {
          drive: 'full',
          paving: 'gravel',
          door: 1.457,
          lower: [[0.104, 0.369, 1, 2.201, 1.179]],
          paint: '#3f2b21',
          doorStyle: 'stained',
          loft: ['solar'],
          porch: 'lean',
          bay: { shape: 'canted', at: 0.644, wide: 2.584, out: 0.704, lights: 3, top: 'hip', hipRise: 0.673 },
          upperWindows: [
            [0.201, 1.286, 2, 5.047, 0.979],
            [0.651, 1.751, 3],
          ],
        },
      ],
    ],
  },
  // The 2017 view from 148 gives the quoined left corner of 150.
  // At the other end the photograph from 154 shows the gable wall of 152.
  // https://www.rightmove.co.uk/house-prices/details/b317da62-0169-4929-8fd5-74908bae22ca
  // https://www.rightmove.co.uk/house-prices/details/fecbf380-821b-4c9b-bad9-0e517f299a6e
  {
    type: 'quoinedSemi',
    ...paired,
    eaves: 5.417,
    ridge: 7.85,
    cover: 'concrete:#6f5146',
    crest: '#755546',
    wall: 'gault:#b99e75',
    sides: 'gault:#b19970',
    lower: [[0.121, 0.409, 1, 2.196, 0.982]],
    upperWindows: [
      [0.219, 1.267, 1],
      [0.687, 1.663, 2],
    ],
    homes: [
      [
        'w135922250',
        'L',
        {
          stack: 'none',
          paint: white,
          doorStyle: 'half',
          drive: 'front',
          paving: 'gravel',
          porch: 'lean',
          bay: { shape: 'square', top: 'flat', lights: 2, wide: 2.407, out: 0.598 },
        },
      ],
      [
        'w430102123',
        'R',
        {
          paint: '#59423b',
          doorStyle: 'tall',
          drive: 'front',
          paving: 'block',
          bay: { at: 0.661, wide: 2.511, lights: 3 },
          walls: {
            right: { lower: [[0.631, 0.613, 1, 2.074, 0.873]], upper: [[0.478, 0.713, 1, 4.961, 1.227]] },
          },
        },
      ],
    ],
  },
  // The later view from 154 includes the edge of the porch at 156 and its tree.
  // https://www.rightmove.co.uk/house-prices/details/b1741e9c-0514-4f45-912c-f77b6f3067ba
  {
    type: 'quoinedSemi',
    ...paired,
    band: 'brick:#a55e40',
    bandOn: 'front',
    bandAt: [3.489],
    bandHigh: 0.093,
    eaves: 5.431,
    ridge: 7.767,
    cover: 'concrete:#754d39',
    crest: '#78513d',
    wall: 'gault:#beac84',
    stackWall: 'gault:#b89a78',
    hood: 'plain:#82513b',
    heads: [2.383, 5.166],
    tall: [1.556, 1.494],
    upperWindows: [
      [0.227, 1.282, 2],
      [0.677, 1.744, 3],
    ],
    homes: [
      [
        'w135922255',
        'L',
        {
          stack: 'none',
          door: 1.785,
          paint: '#8a3634',
          doorStyle: 'panel',
          porch: 'lean',
          porchPaint: white,
          lower: [[0.146, 0.558, 1, 2.175, 0.871]],
          drive: 'full',
          paving: 'block',
          bay: { shape: 'square', top: 'flat', at: 0.705, wide: 2.356, lights: 1, out: 0.614 },
        },
      ],
      [
        'w430102125',
        'R',
        {
          door: 1.491,
          paint: '#31312d',
          doorStyle: 'tall',
          porch: 'glazed',
          porchPaint: white,
          lower: [],
          drive: 'front',
          paving: 'block',
          bay: { shape: 'square', at: 0.676, wide: 2.367, lights: 4, hipRise: 0.582 },
        },
      ],
    ],
  },
  // The return at 158 has distinct green rainwater goods. The more
  // recent photograph of 160 looks back across the same clipped hedge.
  // https://www.rightmove.co.uk/house-prices/details/dc354b43-0661-4d07-94e7-8f839bda3ca0
  // https://www.rightmove.co.uk/house-prices/details/d4127c11-a55b-45a7-8a16-4c9725cda397
  {
    type: 'quoinedSemi',
    ...paired,
    eaves: 5.389,
    ridge: 7.826,
    cover: 'concrete:#754b38',
    crest: '#785746',
    plinth: 'brick:#a56143',
    heads: [2.372, 5.132],
    tall: [1.535, 1.439],
    wall: 'dash:#dfddd6',
    bay: {
      shape: 'canted',
      top: 'hip',
      at: 0.663,
      wide: 2.436,
      out: 0.654,
      lights: 3,
      base: 'brick:#ae6849',
      hipRise: 0.553,
    },
    homes: [
      [
        'w135922245',
        'L',
        {
          stack: 'none',
          paint: white,
          doorStyle: 'half',
          pipe: '#386647',
          trim: '#517c5f',
          gutter: '#4c7559',
          door: 1.641,
          lower: [[0.126, 0.436, 1, 2.193, 1.093]],
          drive: 'front',
          paving: 'concrete',
        },
      ],
      [
        'w430102138',
        'R',
        {
          wall: 'render:#ece9e3',
          glazing: 'plain',
          paint: '#a8b5ac',
          door: 1.556,
          doorStyle: 'panel',
          drive: 'front',
          paving: 'tarmac',
          hood: 'agedClay:#564038',
          bay: { at: 0.642, wide: 2.415, lights: 1 },
          upperWindows: [
            [0.243, 1.24, 2],
            [0.678, 1.694, 3],
          ],
        },
      ],
    ],
  },
  // The drive is wider in front of 162 than below the glass porch at 164.
  // https://www.rightmove.co.uk/house-prices/details/91b8f4fc-50fa-435d-8232-85ffa46e14fd
  // https://www.rightmove.co.uk/house-prices/details/5609d75e-8f6d-47a6-a746-72d01313d9cd
  {
    type: 'quoinedSemi',
    ...paired,
    band: 'brick:#ab6847',
    bandOn: 'front',
    bandAt: [3.541],
    bandHigh: 0.093,
    eaves: 5.456,
    ridge: 7.868,
    cover: 'plain:#87573e',
    crest: '#8f6241',
    wall: 'gault:#b7a275',
    bay: { shape: 'square', at: 0.676, wide: 2.432, out: 0.671, lights: 4, top: 'hip', hipRise: 0.561 },
    upperWindows: [
      [0.249, 1.187, 2],
      [0.689, 1.646, 3],
    ],
    tall: [1.532, 1.502],
    homes: [
      [
        'w135922254',
        'L',
        {
          stack: 'none',
          paint: '#292320',
          doorStyle: 'panel',
          door: 1.691,
          drive: 'full',
          paving: 'block',
          doorHead: 'brick:#a65f42',
          lower: [[0.139, 0.454, 1, 2.163, 0.996]],
        },
      ],
      [
        'w430102140',
        'R',
        {
          porch: 'glazed',
          porchPaint: white,
          paint: white,
          drive: 'front',
          paving: 'flags',
          door: 1.297,
          lower: [],
          bay: { lights: 3, at: 0.67, wide: 2.497 },
          upperWindows: [
            [0.251, 1.239, 2],
            [0.678, 1.73, 2],
          ],
        },
      ],
    ],
  },
  // Red brick corners and a white door at 168, then yellow brick
  // and a lower chimney on the last pair before Enniskillen Road.
  // https://www.rightmove.co.uk/house-prices/details/f3a62838-e5f8-4f99-9ad4-4083112a541a
  // https://www.rightmove.co.uk/house-prices/details/0e6da696-6c1e-434f-93a0-8c840c384473
  {
    type: 'quoinedSemi',
    ...paired,
    eaves: 5.426,
    ridge: 7.794,
    cover: 'plain:#8c4d32',
    crest: '#a85635',
    wall: 'render:#e9e8e4',
    plinth: 'brick:#a86c4e',
    upperWindows: [
      [0.224, 1.148, 2],
      [0.661, 1.669, 3],
    ],
    bay: {
      shape: 'canted',
      top: 'hip',
      at: 0.65,
      wide: 2.493,
      out: 0.682,
      hipRise: 0.57,
      base: 'brick:#a86945',
      lights: 3,
    },
    hood: 'plain:#985535',
    homes: [
      ['w430102141', 'L', { stack: 'none', paint: white, doorStyle: 'tall', paving: 'gravel' }],
      [
        'w135922239',
        'R',
        {
          paint: '#d9dfdc',
          doorStyle: 'stained',
          drive: 'full',
          paving: 'block',
          porch: 'hood',
          porchPaint: white,
          porchSize: [1.63, 0.593],
        },
      ],
    ],
  },
  {
    type: 'quoinedSemi',
    ...paired,
    eaves: 5.493,
    ridge: 7.821,
    stackHigh: 0.719,
    cover: 'plain:#894832',
    crest: '#9e573c',
    wall: 'gault:#b4a278',
    doorHead: 'brick:#a36042',
    upperWindows: [
      [0.201, 1.23, 2],
      [0.655, 1.77, 2],
    ],
    bay: { shape: 'square', at: 0.659, wide: 2.544, out: 0.689, lights: 3, top: 'hip', hipRise: 0.606 },
    homes: [
      [
        'w135922240',
        'L',
        { stack: 'none', paint: white, doorStyle: 'tall', lower: [[0.108, 0.54, 1, 2.253, 1.178]] },
      ],
      ['w430102157', 'R', { paint: '#664533', doorStyle: 'panel', lower: [[0.103, 0.443, 1, 2.229, 1.179]] }],
    ],
  },
]
