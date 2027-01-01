import type { HomeChange, HomeRow } from './homeTypes'

// The mid-terrace entrances have a narrow panel at their left, tucked
// under the overhanging tile band. The tiny ground-floor light changes
// height between the two banks of the road.
const white = '#e9e8df'
const brick = 'brick:#9b624a'
const sand = 'tile:#ad946c'
const clay = 'tile:#ad674e'
const rear: HomeChange['walls'] = {
  left: {},
  right: {},
  rear: {
    lower: [
      [0.259, 1.79, 2, 2.12, 1.26],
      [0.728, 2.21, 2, 2.17, 2.1],
    ],
    upper: [
      [0.266, 1.59, 2, 4.9, 1.24],
      [0.706, 1.91, 3, 4.92, 1.26],
    ],
  },
}
const piers: HomeChange['patches'] = [
  [0.011, 0.147, 0.02, 5.17, brick],
  [0.989, 0.147, 0.02, 5.17, brick],
]
const terrace: HomeChange = {
  eaves: 5.18,
  ridge: 6.72,
  roof: 'gable',
  overhang: 0.155,
  floors: 2,
  cover: 'concrete:#665a4b',
  crest: '#746559',
  wall: 'painted:#e7e3d5',
  sides: brick,
  upper: clay,
  split: 2.32,
  patches: piers,
  frame: white,
  paint: white,
  trim: white,
  gutter: '#564d43',
  door: 2.04,
  doorStyle: 'half',
  sideLight: true,
  porch: 'recess',
  porchSize: [1.46, 0.53],
  stepColour: '#8e553c',
  glazing: 'plain',
  sill: '#dcd7ce',
  lower: [
    [0.111, 0.926, 1, 2.266, 0.353],
    [0.692, 2.31, 3, 2.18, 1.26],
  ],
  upperWindows: [
    [0.284, 1.25, 2, 4.88, 1.24],
    [0.692, 1.88, 2, 4.89, 1.23],
  ],
  stack: 'middle',
  stackWall: brick,
  stackHigh: 0.64,
  pots: 1,
  garden: 'none',
  drive: 'none',
  screen: false,
  bins: false,
  side: false,
  rear: false,
  walls: rear,
}

// The long window beneath the tiles has a higher sill along this
// side of the road. A timber gate divides Nos. 3 and 4 at the step.
// https://www.rightmove.co.uk/house-prices/details/8c317506-b22b-4ca2-80aa-e0129f99c92a
// https://www.rightmove.co.uk/house-prices/details/efe762d5-ee0f-4ba3-a8da-bf58a63acf8a
// https://www.rightmove.co.uk/properties/95306433
const entrance: HomeRow = {
  type: 'estateRow',
  ...terrace,
  edge: 2,
  lower: [[0.695, 2.64, 3, 2.215, 0.926]],
  upperWindows: [
    [0.236, 1.37, 1, 4.94, 1.16],
    [0.673, 1.99, 2, 4.93, 1.14],
  ],
  homes: [
    ['w162923883', 'L', { paint: '#ebe6dc', glazing: 'top', upper: 'tile:#b3775d', gutter: '#4d5047' }],
    ['w430114049', 'L', { glazing: 'mixed', upper: 'tile:#a96853', stackHigh: 0.61 }],
    [
      'w430114081',
      'L',
      {
        doorStyle: 'none',
        porch: 'none',
        door: 2.255,
        lower: [],
        wall: brick,
        add: [
          {
            at: [0.01, 6.71, -1.91, 0],
            wing: {
              eaves: 2.43,
              ridge: 3.49,
              roof: 'lean',
              trim: white,
              wall: brick,
              walls: {
                front: {
                  door: 0.335,
                  lower: [
                    [0.151, 0.87, 1, 2.19, 0.47],
                    [0.711, 2.57, 3, 2.14, 0.95],
                  ],
                },
                left: {},
                right: {},
              },
            },
          },
          {
            at: [0.83, 6.64, 7.94, 11.41],
            wing: {
              eaves: 2.34,
              ridge: 2.91,
              roof: 'lean',
              wall: brick,
              walls: {
                rear: { lower: [[0.47, 2.81, 3, 2.18, 2.08]] },
              },
            },
          },
        ],
      },
    ],
    ['w430114136', 'L', { paint: '#58262a', upper: 'tile:#a76549', glazing: 'top', stack: 'none', door: 1.68 }],
    [
      'w430114127',
      'L',
      {
        doorStyle: 'none',
        porch: 'none',
        door: 1.274,
        paint: '#664038',
        lower: [[0.697, 2.34, 3, 2.23, 0.964]],
        add: [
          {
            at: [0.04, 2.91, -1.24, 0],
            wing: {
              eaves: 2.34,
              ridge: 2.99,
              roof: 'lean',
              wall: 'render:#e0d7bd',
              walls: { front: { door: 0.43, lower: [[0.784, 0.72, 1, 2.15, 0.38]] }, left: {}, right: {} },
            },
          },
        ],
      },
    ],
    ['w430114114', 'L', { paint: '#686151', stackHigh: 0.61 }],
    [
      'w162923949',
      'L',
      {
        paint: white,
        door: 1.76,
        glazing: 'mixed',
        wall: 'painted:#ebe9df',
        upper: 'tile:#ae7054',
        lower: [[0.702, 2.52, 3, 2.24, 0.93]],
        stack: 'none',
        gutter: white,
      },
    ],
  ],
}

// The middle entrance now sits in a full-width lower room with two
// rooflights. White boards survive on the front of the next house.
// https://www.rightmove.co.uk/house-prices/details/5b8d1d8c-048a-48b9-a05e-16d11d612e3c
const turn: HomeRow = {
  type: 'estateRow',
  ...terrace,
  edge: 2,
  wall: 'render:#e4e2d7',
  upper: 'board:#e4e2d9',
  ridge: 6.39,
  stack: 'none',
  gutter: '#373532',
  lower: [
    [0.127, 0.96, 1, 2.19, 0.39],
    [0.707, 2.19, 3, 2.06, 0.97],
  ],
  upperWindows: [
    [0.252, 1.5, 2, 4.85, 1.16],
    [0.684, 1.93, 2, 4.84, 1.19],
  ],
  homes: [
    [
      'w906588807',
      'L',
      {
        lower: [[0.148, 1.12, 1, 2.2, 0.33]],
        wall: 'render:#e8e7e1',
        add: [
          {
            at: [3.19, 6.26, -2.22, 0],
            wing: {
              eaves: 2.29,
              ridge: 3.44,
              roof: 'lean',
              wall: 'render:#e3e0d7',
              walls: { front: { lower: [[0.493, 2.11, 3, 2.14, 1.09]] } },
            },
          },
        ],
      },
    ],
    [
      'w906588808',
      'L',
      {
        doorStyle: 'none',
        porch: 'none',
        door: 3.18,
        lower: [],
        paint: '#99603d',
        upper: 'render:#ebeae6',
        upperWindows: [
          [0.157, 1.61, 3, 4.88, 1.2],
          [0.664, 1.2, 2, 4.87, 1.24],
        ],
        add: [
          {
            at: [0.015, 6.28, -1.28, 0],
            wing: {
              eaves: 2.62,
              ridge: 3.39,
              roof: 'lean',
              wall: 'render:#e7e5dc',
              cover: 'concrete:#684639',
              trim: white,
              walls: {
                front: {
                  door: 0.502,
                  lower: [
                    [0.173, 1.29, 3, 2.18, 1.01],
                    [0.737, 0.421, 1, 1.88, 1.53],
                  ],
                },
                left: {},
                right: {},
              },
            },
          },
          {
            at: [0.09, 6.19, 6.91, 9.59],
            wing: {
              eaves: 2.35,
              ridge: 3.53,
              roof: 'lean',
              wall: 'render:#dedbd1',
              walls: { rear: { lower: [[0.5, 3.06, 3, 2.2, 2.08]] } },
            },
          },
        ],
      },
    ],
    ['w906588809', 'L', { upper: 'render:#d6d6c9', paint: '#6e493d' }],
    ['w906588810', 'L', { upper: 'board:#ded8c7', glazing: 'mixed' }],
    [
      'w162923897',
      'L',
      {
        ridgeAt: 3.66,
        ridge: 6.61,
        rearEaves: 5.72,
        glazing: 'top',
        lower: [
          [0.13, 0.83, 1, 2.21, 0.38],
          [0.658, 2.45, 3, 2.16, 1.19],
        ],
      },
    ],
  ],
}

// The end beside the footway at No. 13 has pink paint and a red
// door. The tiled upper floors and middle stacks run towards No. 17.
// https://www.rightmove.co.uk/house-prices/details/dd18a7c1-0277-498d-b1e6-df7ab2ad27e3
const green: HomeRow = {
  type: 'estateRow',
  ...terrace,
  edge: 3,
  upper: sand,
  homes: [
    [
      'w162923935',
      'L',
      {
        wall: 'painted:#ead6ca',
        paint: '#a6382c',
        glazing: 'mixed',
        lower: [
          [0.112, 0.914, 1, 2.25, 0.337],
          [0.685, 2.24, 3, 2.16, 1.24],
        ],
        upperWindows: [
          [0.273, 1.25, 2, 4.93, 1.15],
          [0.674, 1.86, 3, 4.93, 1.16],
        ],
      },
    ],
    ['w430114033', 'L', { upper: 'tile:#95866a', gutter: white, stackHigh: 0.61 }],
    ['w430114036', 'L', { upper: 'tile:#a18b6d', stackHigh: 0.72, glazing: 'mixed' }],
    ['w430114038', 'L', { upper: 'tile:#a89470', paint: '#5e5e54' }],
    ['w430114039', 'L', { upper: 'tile:#9d8968', trim: '#dedacb' }],
  ],
}

// The rail stops at the entrance to No. 18. Beyond it the timber
// screens and privet run out to the path at right angles.
// https://www.rightmove.co.uk/house-prices/details/d8a165ce-aa10-4c0c-9094-2f4d62bef2a9
// https://www.rightmove.co.uk/house-prices/details/772d44b4-e083-466e-8e22-742a5b0f40b3
// https://www.rightmove.co.uk/house-prices/details/62aeaa0f-9cdf-4270-9c65-f726ce874302
const walk: HomeRow = {
  type: 'estateRow',
  ...terrace,
  edge: 0,
  homes: [
    [
      'w162923933',
      'L',
      {
        paint: '#8da79f',
        upper: 'tile:#a45743',
        gutter: '#485241',
        door: 1.83,
        lower: [
          [0.096, 0.724, 1, 2.251, 0.329],
          [0.692, 2.35, 3, 2.17, 1.28],
        ],
        add: [
          {
            at: [0.12, 6.26, 8.23, 11.2],
            wing: {
              eaves: 2.38,
              ridge: 3.61,
              roof: 'lean',
              wall: brick,
              walls: {
                rear: {
                  lower: [
                    [0.339, 2.15, 2, 2.18, 2.08],
                    [0.787, 1.55, 2, 2.16, 1.18],
                  ],
                },
              },
            },
          },
        ],
      },
    ],
    [
      'w430114043',
      'L',
      {
        door: 1.99,
        stack: 'none',
        upper: 'tile:#b1684c',
        lower: [
          [0.104, 0.871, 1, 2.249, 0.323],
          [0.687, 2.58, 3, 2.24, 1.338],
        ],
      },
    ],
    [
      'w430114045',
      'L',
      {
        door: 2.14,
        glazing: 'plain',
        stack: 'none',
        wall: 'painted:#ded5c3',
        upper: 'tile:#ac6449',
        lower: [
          [0.117, 1.026, 1, 2.23, 0.335],
          [0.678, 2.26, 3, 2.16, 1.22],
        ],
      },
    ],
    ['w430114052', 'L', { upper: 'tile:#a35947', paint: '#64514a' }],
  ],
}

// The 19.8 m terrace has four mapped outlines but three sets of
// windows and entrances. Keep the two outside corners and
// place a pier on either side of No. 23. The house occupies
// both middle pieces and needs only one front door.
// https://www.rightmove.co.uk/house-prices/details/c41f7434-60fd-4982-967b-4e837e871a44
// https://mungo.good-stuff.co.uk/cb43ls
const short: HomeRow = {
  type: 'estateRow',
  ...terrace,
  edge: 0,
  upper: 'tile:#a08a5d',
  gutter: '#44483e',
  homes: [
    [
      'w430114068',
      'L',
      {
        glazing: 'top',
        upper: 'tile:#9d865e',
        door: 1.71,
        patches: [[0.02, 0.2, 0.02, 5.17, brick]],
        lower: [
          [0.115, 0.68, 1, 2.22, 0.32],
          [0.743, 2.09, 3, 2.2, 1.31],
        ],
        upperWindows: [
          [0.319, 1.18, 2, 4.86, 1.19],
          [0.779, 1.67, 2, 4.89, 1.18],
        ],
      },
    ],
    [
      'w430114064',
      'L',
      {
        stack: 'none',
        door: 3.53,
        patches: [[0.269, 0.24, 0.02, 5.16, brick]],
        lower: [[0.411, 1.02, 1, 2.24, 0.32]],
        upperWindows: [[0.649, 1.29, 2, 4.87, 1.2]],
        walls: { rear: { lower: [[0.523, 2.31, 2, 2.17, 2.08]], upper: [[0.569, 1.77, 2, 4.92, 1.2]] } },
      },
    ],
    [
      'w430114059',
      'L',
      {
        stack: 'none',
        doorStyle: 'none',
        porch: 'none',
        patches: [[0.674, 0.236, 0.02, 5.16, brick]],
        lower: [
          [0.268, 2.29, 3, 2.275, 1.36],
          [0.829, 1.04, 1, 2.245, 0.31],
        ],
        upperWindows: [[0.27, 1.92, 3, 4.9, 1.2]],
        glazing: 'mixed',
        walls: { rear: { lower: [[0.378, 2.17, 2, 2.18, 1.21]], upper: [[0.418, 1.79, 2, 4.91, 1.21]] } },
      },
    ],
    [
      'w162923931',
      'L',
      {
        upper: 'tile:#a78856',
        stackHigh: 0.71,
        door: 0.871,
        patches: [[0.979, 0.204, 0.02, 5.17, brick]],
        lower: [[0.632, 2.32, 3, 2.17, 1.24]],
        upperWindows: [
          [0.166, 1.21, 2, 4.9, 1.2],
          [0.639, 1.87, 2, 4.91, 1.22],
        ],
      },
    ],
  ],
}

export const lexington: HomeRow[] = [entrance, turn, green, walk, short]
