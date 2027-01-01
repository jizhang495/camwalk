import type { StreetStudy } from '../streetStudies'
import {
  broad,
  chalk,
  corner,
  flats,
  greyTiles,
  inset,
  pair,
  paving,
  projecting,
  red,
  stock,
  store,
  terrace,
} from '../whitehillRoad'

// Whitehill Road between Thorleye Road and the turn by Pool Way.
// Pairs with long front gardens follow the set-back rows by the green.
// 110 has a small flight of steps, a tiled canopy and a glazed brick
// store behind a bin recess. The adjoining entrance has an enclosed porch.
// https://www.rightmove.co.uk/house-prices/details/9aac38f5-065a-4a2f-b752-21ffb161ef72
export default {
  surface: 'asphalt:#96918c',
  footway: 2.94,
  tarmac: true,
  verges: [
    [0, 1, 6.05, 15.5],
    [0, 1, 19.2, 28.7],
    [1, -1, 18.8, 23.1],
    [2, 1, 13.8, 19.1],
    [2, 1, 24.9, 27.8],
    [2, -1, 3.41, 7.82],
    [3, 1, 3.17, 7.51],
    [4, 1, 7.4, 14.21],
    [4, -1, 9.99, 18.75],
    [5, 1, 8.67, 13.9],
    [5, 1, 26.63, 28.9],
    [5, 1, 34.6, 39.6],
    [6, -1, 12.1, 15.23],
    [6, 1, 25.6, 32.11],
  ],
  posts: [
    [0, -1, 20.12, 'lamp'],
    [1, 1, 31.12, 'pole'],
    [2, 1, 27.6, 'lamp'],
    [4, 1, 15.8, 'lamp'],
    [5, 1, 49.3, 'pole'],
    [6, -1, 26.8, 'lamp'],
  ],
  homes: [
    {
      ...pair,
      edge: 2,
      homes: [
        ['w430080176', 'L', { ...corner(8.225, [8.61, 10.96]), garden: 'hedge', drive: 'none' }],
        ['w430080426', 'R', { edge: 3, ...corner(8.403, [8.61, 10.96]), garden: 'picket', drive: 'none' }],
      ],
    },
    {
      ...broad,
      edge: 1,
      plot: 2.78,
      homes: [
        ['w430080574', 'L', { garden: 'wall', drive: 'none' }],
        ['w168717312', 'R', { garden: 'open', drive: 'none', porch: 'glazed' }],
      ],
    },
    {
      ...inset,
      edge: 1,
      homes: [['w430080582', 'R', { garden: 'fence', drive: 'front' }]],
    },
    {
      ...projecting,
      edge: 1,
      homes: [
        [
          'w168717326',
          'R',
          {
            drive: 'side',
            garden: 'wall',
            screen: false,
            walls: {
              right: {
                door: 0.36,
                upper: [
                  [0.36, 0.8, 1],
                  [0.68, 1.1, 2],
                ],
              },
            },
          },
        ],
      ],
    },
    {
      ...terrace,
      edge: 1,
      homes: [
        ['w430080020', 'R', { paint: '#62564a', drive: 'side' }],
        [
          'w430080017',
          'L',
          { paint: '#8d3327', porchPaint: '#d4c9b8', drive: 'front', paving: 'block', garden: 'wall' },
        ],
        ['w430080013', 'R', { paint: chalk, drive: 'front', garden: 'privet' }],
        ['w168717292', 'L', { paint: '#2e3939', garden: 'hedge' }],
      ],
    },
    {
      ...pair,
      edge: 1,
      glazing: 'mixed',
      cover: greyTiles,
      homes: [
        [
          'w430080037',
          'L',
          {
            paint: chalk,
            door: 1.54,
            drive: 'front',
            paving: 'block',
            divider: 'wall',
            screen: false,
            walls: { left: { upper: [[0.53, 0.82, 1]] } },
            add: store(-3.63, -1.24, 0.06),
          },
        ],
        [
          'w168717297',
          'R',
          { porch: 'glazed', porchBase: red, paint: chalk, drive: 'full', paving: 'concrete', screen: false },
        ],
      ],
    },
    // Cambridge's planning report 17/1579/FUL describes the uniform
    // red-brick pairs and conversions into flats. The lower and upper
    // entrance positions are inferred between the two photographed pairs.
    // https://democracy.cambridge.gov.uk/documents/s40316/171579FUL%20-%20Report.pdf
    // https://www.rightmove.co.uk/house-prices/details/78d9ff62-d8dd-4d28-a476-70692b0d92a9
    // https://www.rightmove.co.uk/house-prices/details/8b32b318-c722-4e29-80bd-c9c20851f28a
    {
      ...flats,
      edge: 1,
      homes: [
        ['w430080043', 'L', { garden: 'picket', drive: 'front', paint: '#464948' }],
        ['w168717320', 'R', { garden: 'wall', paving: 'flags', paint: '#673832' }],
        ['w430080049', 'L', { garden: 'beds', paint: '#334556', outrigger: { one: 2.56, lowRoof: 'flat' } }],
        ['w168717301', 'R', { garden: 'hedge', drive: 'front', paving: 'block' }],
        ['w430080067', 'L', { garden: 'open', drive: 'side', add: store(-2.07, 0, 0.65) }],
        ['w168717307', 'R', { garden: 'beds', paint: '#563635' }],
        ['w430080072', 'L', { garden: 'open', paint: chalk }],
        [
          'w168717317',
          'R',
          {
            garden: 'open',
            door: 1.64,
            paint: '#232333',
            add: store(7.54, 9.41, 0.19, false),
            walls: { right: {} },
          },
        ],
        ['w430080080', 'L', { garden: 'privet', drive: 'none', paint: '#676252' }],
        ['w168717304', 'R', { garden: 'wall', drive: 'front', paint: chalk }],
        ['w430080084', 'L', { drive: 'front', paint: '#263d48' }],
        ['w168717311', 'R', { garden: 'picket', drive: 'none', paint: '#375447' }],
        ['w430080090', 'L', { drive: 'front', garden: 'open', add: store(-2.14, 0, 0.58) }],
        ['w168717293', 'R', { garden: 'beds', paint: '#39342e' }],
        ['w430080103', 'L', { edge: 2, garden: 'open', paint: chalk }],
        [
          'w168717316',
          'R',
          {
            edge: 2,
            drive: 'full',
            paving: 'concrete',
            paint: chalk,
            doorStyle: 'half',
            add: [...store(7.58, 9.54, 0.05, false), ...store(10.76, 13.14, 0.18)],
            walls: { right: {} },
          },
        ],
        ['w430080107', 'L', { edge: 2, garden: 'wall', paint: '#56443b' }],
        ['w168717308', 'R', { edge: 2, drive: 'front', garden: 'fence', paint: '#42545e' }],
      ],
    },
    // Opposite, OSM combines each run in one outline. Four doors and
    // a pair of hoods for each 26.5 m block. Keep a shared roof.
    {
      ...terrace,
      edge: 3,
      homes: [
        [
          'w168714063',
          'RLRL',
          {
            each: {
              0: { garden: 'wall', drive: 'side' },
              1: { paint: '#384949' },
              2: { garden: 'picket', paint: chalk },
              3: { drive: 'full', paving: 'block' },
            },
          },
        ],
        [
          'w168714070',
          'RLRL',
          {
            wall: stock,
            each: {
              0: { garden: 'privet', drive: 'none' },
              1: { garden: 'beds' },
              2: { garden: 'open', drive: 'full' },
              3: { garden: 'hedge', paint: '#5e4036' },
            },
          },
        ],
      ],
    },
    {
      ...pair,
      edge: 0,
      homes: [
        [
          'w168714062',
          'LR',
          { edge: 3, each: { 0: { garden: 'wall' }, 1: { garden: 'open', drive: 'full' } } },
        ],
        ['w168717295', 'L', { garden: 'wall', drive: 'none' }],
        ['w430080527', 'R', { ...paving, porch: 'glazed' }],
        ['w168717294', 'L', { garden: 'hedge', plot: 3.82 }],
        ['w430080551', 'R', { drive: 'full', paving: 'block' }],
        ['w168717322', 'L', { door: 1.21, garden: 'picket', drive: 'none', ridge: 7.86 }],
        ['w430080556', 'R', { door: 1.21, garden: 'wall', drive: 'side', ridge: 7.86 }],
      ],
    },
  ],
} satisfies StreetStudy
