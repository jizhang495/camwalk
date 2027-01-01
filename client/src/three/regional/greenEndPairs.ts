import type { HomeChange, HomeRow } from './homeTypes'

// D10 B185. The six pairs between the low bungalows and the terraces
// have bays below a small flat hood and one shared stack per pair.
// The hipped bay at 97 and the glass porch at 93 break that pattern.
const white = '#eeede7'
const dark = '#383532'
const pairs: HomeChange = {
  edge: 0,
  roof: 'hip',
  overhang: 0.197,
  sides: 'gault:#bb9d72',
  wall: 'render:#ece7d9',
  quoins: 'gault:#b39774',
  stack: 'far',
  stackWall: 'gault:#ad9069',
  stackBand: 'gault:#9c805e',
  stackHigh: 1.056,
  pots: 4,
  gutter: dark,
  pipe: dark,
  trim: dark,
  hood: '#413b37',
  sill: white,
  frame: white,
  plinth: 'render:#302c28',
  porch: 'hood',
  porchSize: [1.468, 0.657],
  door: 0.976,
  doorStyle: 'half',
  sideLight: false,
  heads: [2.446, 4.894],
  tall: [1.473, 1.238],
  bay: { at: 0.665, wide: 2.37, out: 0.653, lights: 3, top: 'hood', fascia: dark },
  lower: [],
  upperWindows: [
    [0.197, 1.027, 2],
    [0.678, 1.544, 3],
  ],
  garden: 'open',
  drive: 'full',
  paving: 'block',
  screen: false,
  bins: false,
}

// Pitched bay covers and short hall lights beside the doors of the
// two central houses. The climber on 109 sits on a plain wall.
const row: HomeChange = {
  edge: 0,
  roof: 'hip',
  wall: 'render:#e9e3d4',
  upper: 'render:#e9e3d4',
  quoins: false,
  stack: 'far',
  stackWall: 'brick:#8e5841',
  stackHigh: 1.087,
  pots: 2,
  trim: '#f0eadd',
  gutter: dark,
  pipe: dark,
  frame: white,
  sill: white,
  heads: [2.374, 4.931],
  tall: [1.438, 1.277],
  door: 1.419,
  doorStyle: 'tall',
  sideLight: false,
  porch: 'none',
  bay: { at: 0.662, wide: 2.408, out: 0.652, lights: 3, hipRise: 0.561 },
  lower: [[0.089, 0.379, 1, 2.309, 0.752]],
  upperWindows: [
    [0.249, 1.128, 2],
    [0.661, 1.753, 3],
  ],
  garden: 'open',
  drive: 'none',
  paving: 'flags',
  screen: false,
  bins: false,
}

export const greenEndPairs: HomeRow[] = [
  // Nos. 81–87. The right edge of the image includes 83 behind the tree.
  // https://www.rightmove.co.uk/house-prices/details/440f5691-3e7f-40d8-8cd5-3730cec38f52
  {
    type: 'paleSemi',
    ...pairs,
    edge: 1,
    eaves: 5.319,
    ridge: 7.781,
    cover: 'concrete:#5d4c42',
    crest: '#66584a',
    homes: [
      ['w130125954', 'R', { stack: 'none', paint: '#50433a', drive: 'front', paving: 'concrete' }],
      [
        'w430102646',
        'L',
        {
          wall: 'dash:#bba98e',
          paint: '#754434',
          garden: 'hedge',
          drive: 'none',
          paving: 'gravel',
          bay: { lights: 3 },
        },
      ],
    ],
  },
  {
    type: 'paleSemi',
    ...pairs,
    eaves: 5.293,
    ridge: 7.736,
    cover: 'plain:#6a4638',
    crest: '#664e45',
    stackWall: 'gault:#968873',
    homes: [
      [
        'w130125957',
        'R',
        {
          stack: 'none',
          paint: '#792827',
          porchPaint: white,
          doorStyle: 'stained',
          bay: { lights: 4 },
          screen: true,
        },
      ],
      [
        'w430102651',
        'L',
        {
          paint: '#e7e3dc',
          porchPaint: '#e5dfd3',
          paving: 'concrete',
          upperWindows: [
            [0.182, 0.887, 1],
            [0.67, 1.546, 2],
          ],
        },
      ],
    ],
  },
  // Nos. 89–95. The grey pebble finish of 91 is also visible at right
  // from 93. The 2022 view confirms the small blue door on the other side.
  // https://www.rightmove.co.uk/house-prices/details/b7bf5701-4f93-4f82-acac-863704e47e8d
  // https://www.rightmove.co.uk/house-prices/details/687f02b8-36cb-425e-98fb-608d96fc8a2f
  // https://www.rightmove.co.uk/house-prices/details/7ff1e087-d5e0-4cd0-aa7a-bc1ae6d085a2
  {
    type: 'paleSemi',
    ...pairs,
    eaves: 5.254,
    ridge: 7.714,
    cover: 'concrete:#59493b',
    crest: '#584538',
    upperWindows: [
      [0.219, 0.967, 1],
      [0.694, 1.441, 2],
    ],
    homes: [
      ['w130125952', 'R', { stack: 'none', paint: '#3e332b', wall: 'dash:#e3d9c6', doorStyle: 'stained' }],
      ['w430102657', 'L', { wall: 'dash:#b39e8b', paint: '#513a33', paving: 'tarmac' }],
    ],
  },
  {
    type: 'paleSemi',
    ...pairs,
    eaves: 5.312,
    ridge: 7.763,
    cover: 'concrete:#605247',
    crest: '#59493f',
    homes: [
      [
        'w130125962',
        'R',
        {
          stack: 'none',
          door: 0.962,
          doorStyle: 'tall',
          porch: 'glazed',
          wall: 'dash:#e4d4b8',
          paint: '#a46531',
          bay: { at: 0.658, wide: 2.298, out: 0.653 },
        },
      ],
      [
        'w430102659',
        'L',
        {
          paint: '#1b3965',
          doorStyle: 'stained',
          door: 0.943,
          wall: 'render:#efece3',
          bay: { at: 0.666, wide: 2.368, out: 0.692 },
        },
      ],
    ],
  },
  // Nos. 97–103. The July 2026 view of 97 still shows the tall hedge
  // seen beside 99 in 2013. No. 101 looks back across the lower fence.
  // https://www.rightmove.co.uk/house-prices/details/97ad1717-3503-4847-91c4-c0f1db3ad131
  // https://www.rightmove.co.uk/house-prices/details/df6608ba-e5ba-4620-9322-ff466c5d9deb
  // https://www.rightmove.co.uk/house-prices/details/069b6d87-f2d8-408b-b849-d942951ef160
  {
    type: 'paleSemi',
    ...pairs,
    eaves: 5.281,
    ridge: 7.807,
    cover: 'concrete:#57443a',
    crest: '#564239',
    paving: 'gravel',
    homes: [
      [
        'w130125961',
        'R',
        {
          stack: 'none',
          paint: '#8e2925',
          wall: 'render:#eeeae2',
          doorStyle: 'panel',
          trim: white,
          gutter: white,
          pipe: white,
          door: 0.902,
          bay: { at: 0.673, wide: 2.449, out: 0.702, lights: 1, top: 'hip', hipRise: 0.717, fascia: '#413b38' },
          upperWindows: [
            [0.197, 0.924, 1],
            [0.682, 1.579, 2],
          ],
        },
      ],
      [
        'w430102662',
        'L',
        {
          wall: 'dash:#e1d5c6',
          paint: '#3f484d',
          frame: white,
          doorStyle: 'tall',
          bay: { at: 0.679, wide: 2.54, lights: 3 },
        },
      ],
    ],
  },
  {
    type: 'paleSemi',
    ...pairs,
    eaves: 5.354,
    ridge: 7.836,
    cover: 'plain:#78604a',
    crest: '#78624b',
    bay: { at: 0.685, wide: 2.729, out: 0.707, lights: 3, top: 'hood' },
    plinth: 'render:#d3cab9',
    door: 1.182,
    upperWindows: [
      [0.213, 1.034, 2],
      [0.678, 1.842, 3],
    ],
    homes: [
      [
        'w130125958',
        'R',
        {
          stack: 'none',
          wall: 'dash:#eee7d6',
          paint: '#dfd7bd',
          paving: 'gravel',
          doorStyle: 'half',
          porchPaint: '#938162',
        },
      ],
      [
        'w430102050',
        'L',
        {
          wall: 'dash:#e0d9c8',
          paint: '#454742',
          paving: 'flags',
          drive: 'front',
          bay: { wide: 2.809 },
          upperWindows: [
            [0.188, 1.056, 2],
            [0.667, 1.949, 2],
          ],
        },
      ],
    ],
  },
  // Nos. 105–111. Both views show the climber and the high rooflight
  // beside one shared stack. The small room at 111 is set well back
  // from the porch and stops short of the lane between the terraces.
  // https://www.rightmove.co.uk/house-prices/details/58ea6de5-5762-4e62-b6e3-85db17f18e3c
  // https://www.rightmove.co.uk/house-prices/details/64783bb4-0eea-4bd4-9499-2a2d6738bec0
  {
    type: 'hoodedRow',
    ...row,
    eaves: 5.386,
    ridge: 7.976,
    cover: 'concrete:#684939',
    crest: '#65483a',
    homes: [
      [
        'w876585874',
        'R',
        {
          stack: 'none',
          wall: 'dash:#d1bd9e',
          upper: 'dash:#d1bd9e',
          lower: [],
          door: 1.123,
          paint: '#61433d',
        },
      ],
      [
        'w876585875',
        'L',
        {
          doorStyle: 'half',
          paint: '#869086',
          drive: 'full',
          paving: 'block',
          bay: { lights: 3, wide: 2.419, hipRise: 0.603 },
        },
      ],
      [
        'w876585876',
        'R',
        {
          stack: 'none',
          paint: '#243140',
          bay: false,
          loft: ['light'],
          roofLights: [0.204],
          lower: [
            [0.088, 0.365, 1, 2.284, 0.783],
            [0.663, 2.027, 2],
          ],
          upperWindows: [
            [0.242, 0.962, 2],
            [0.657, 1.476, 2],
          ],
        },
      ],
      [
        'w130125960',
        'L',
        {
          wall: 'render:#ecdfbb',
          upper: 'render:#ecdfbb',
          plinth: 'render:#36332b',
          porch: 'gable',
          porchSize: [1.781, 0.852],
          porchPaint: white,
          door: 1.321,
          paint: '#243732',
          doorStyle: 'stained',
          lower: [],
          drive: 'front',
          paving: 'gravel',
          bay: { base: 'render:#ebddbc', wide: 2.397, lights: 3 },
          walls: { left: { lower: [], upper: [] } },
          add: [
            {
              at: [-1.247, 0, 2.792, 7.929],
              wing: {
                roof: 'hip',
                eaves: 2.704,
                ridge: 3.376,
                wall: 'render:#ebdebc',
                cover: 'concrete:#68574d',
                trim: '#f1e8ce',
                walls: { front: { lower: [] }, left: { lower: [[0.495, 1.256, 2, 2.181, 1.081]] } },
              },
            },
          ],
        },
      ],
    ],
  },
  // Nos. 113–119 repeat the four-house plan but have a slightly deeper
  // main roof. The bay widths and door colours follow the row to the north.
  {
    type: 'hoodedRow',
    ...row,
    eaves: 5.447,
    ridge: 8.138,
    cover: 'concrete:#635246',
    crest: '#694d41',
    homes: [
      [
        'w130125953',
        'R',
        { stack: 'none', paint: '#ece5d8', lower: [], door: 1.247, drive: 'front', paving: 'gravel' },
      ],
      ['w430102071', 'L', { wall: 'dash:#d3c5ae', upper: 'dash:#d3c5ae', paint: '#2c414a', garden: 'hedge' }],
      ['w430102074', 'R', { stack: 'none', paint: '#794635', drive: 'full', paving: 'concrete' }],
      [
        'w430102075',
        'L',
        { paint: '#365047', lower: [], door: 1.154, drive: 'front', paving: 'block', bay: { lights: 2 } },
      ],
    ],
  },
  // The long outbuilding beyond 119 has its ridge perpendicular to the
  // road. The survey gives its shape but not the finish or the door.
  {
    type: 'garage',
    edge: 0,
    ridges: 'across',
    eaves: 2.626,
    ridge: 3.469,
    wall: 'gault:#b49973',
    trim: '#d0c6ae',
    gutter: dark,
    cover: 'agedClay:#644e41',
    paint: '#59493b',
    homes: [['w1546989157', 'C']],
  },
  // Nos. 121–127 turn towards the path w244849032. The grey middle house
  // has two front rooflights. The right end is bare brick.
  // https://www.rightmove.co.uk/house-prices/details/043d1ae6-fe26-4a7d-bfac-fdeec2963815
  {
    type: 'hoodedRow',
    ...row,
    eaves: 5.442,
    ridge: 8.162,
    cover: 'concrete:#73574b',
    crest: '#725341',
    gutter: white,
    pipe: white,
    door: 1.591,
    heads: [2.438, 4.993],
    tall: [1.473, 1.319],
    bay: { at: 0.659, wide: 2.653, out: 0.691, lights: 3, hipRise: 0.622 },
    lower: [[0.088, 0.483, 1, 2.349, 0.882]],
    upperWindows: [
      [0.242, 1.193, 2],
      [0.658, 1.766, 3],
    ],
    homes: [
      [
        'w130125950',
        'R',
        {
          stack: 'none',
          plot: 14.856,
          wall: 'brick:#bd8a63',
          upper: 'brick:#bd8a63',
          paint: '#684631',
          door: 1.222,
          lower: [],
          pipe: '#534338',
        },
      ],
      [
        'w430102097',
        'L',
        {
          plot: 14.227,
          wall: 'dash:#b6b4b1',
          upper: 'dash:#b6b4b1',
          paint: '#687277',
          doorStyle: 'tall',
          loft: ['lights'],
          roofLights: [0.385, 0.783],
          bay: { at: 0.653, wide: 2.676, lights: 1, base: 'render:#b4b2af', hipRise: 0.67 },
          drive: 'full',
          paving: 'tarmac',
        },
      ],
      [
        'w430102100',
        'R',
        {
          stack: 'none',
          plot: 14.779,
          wall: 'render:#f3ebd9',
          upper: 'render:#f3ebd9',
          paint: '#9d3431',
          doorStyle: 'panel',
          bay: { lights: 4 },
        },
      ],
      ['w430102103', 'L', { plot: 16.613, paint: '#274c57', door: 1.253, lower: [], paving: 'concrete' }],
    ],
  },
]
