import type { StreetStudy } from '../streetStudies'
import { broad, chalk, greyTiles, inset, pair, projecting, store, terrace } from '../whitehillRoad'

// Whitehill Road where it crosses Stanesfield Road. A broad shared roof
// and two different additions to its left, a projecting gable at 56
// and a four-house terrace in the approach to the bend.
// https://www.rightmove.co.uk/house-prices/details/608bba2b-63b1-41c6-bfcd-f55a61d51979
// https://www.rightmove.co.uk/house-prices/details/c6430a8e-93c3-4f99-9a45-221dd03aa1a4
export default {
  surface: 'asphalt:#96918c',
  tarmac: true,
  footway: 3.15,
  verges: [
    [0, 1, 9.7, 16.8],
    [1, 1, 2.8, 8.5],
    [1, -1, 6.2, 19.8],
    [2, 1, 2.2, 5.45],
    [2, -1, 7.28, 12.34, 7.36, 10.23],
    [2, -1, 19.41, 20.8],
    [2, -1, 22.1, 26.42],
  ],
  posts: [
    [1, -1, 9, 'lamp'],
    [2, 1, 16.1, 'pole'],
  ],
  homes: [
    // Low slab, white front door and a clipped hedge from the first
    // ground-floor window to the far drive. The gable is mostly blind.
    // https://www.rightmove.co.uk/house-prices/details/c332cf93-b8f9-4f71-9ac1-2065cee652b9
    {
      ...pair,
      edge: 3,
      porch: 'hood',
      porchSize: [1.65, 0.63],
      hood: '#675245',
      upperWindows: [
        [0.612, 1.14, 2],
        [0.849, 0.96, 2],
      ],
      lower: [
        [0.615, 1.14, 2],
        [0.852, 0.94, 2],
      ],
      door: 1.7,
      paint: chalk,
      garden: 'open',
      drive: 'none',
      screen: false,
      homes: [
        [
          'w168711305',
          'L',
          {
            drive: 'front',
            paving: 'concrete',
            add: store(-3.96, -1.41, 0.51),
            walls: {
              left: {
                upper: [
                  [0.53, 0.46, 1, 4.18, 0.97],
                  [0.87, 0.71, 1],
                ],
                lower: [[0.86, 0.53, 1, 2.24, 0.92]],
              },
            },
          },
        ],
        ['w430080386', 'R', { door: 1.75, drive: 'side', paving: 'gravel' }],
      ],
    },
    // The other half of this roof is 45 on w51946808.
    {
      ...broad,
      edge: 3,
      homes: [['w168711277', 'R', { garden: 'open', stack: 'door', drive: 'none', paint: '#483025' }]],
    },
    {
      ...pair,
      edge: 0,
      cover: greyTiles,
      stack: 'none',
      plot: 4.1,
      bins: false,
      glazing: 'top',
      drive: 'none',
      screen: false,
      homes: [
        [
          'w430080429',
          'LC',
          {
            at: [3.83],
            each: {
              0: {
                door: 1.13,
                paint: chalk,
                porch: 'none',
                lower: [[0.693, 1.66, 2]],
                upperWindows: [[0.53, 1.91, 3]],
              },
              1: {
                door: 1.93,
                paint: '#313638',
                porch: 'lean',
                hood: 'plain:#845e4d',
                lower: [[0.829, 0.78, 1]],
                upperWindows: [
                  [0.3, 0.99, 1],
                  [0.82, 1.04, 1],
                ],
              },
            },
          },
        ],
        [
          'w168717305',
          'R',
          {
            door: 1.54,
            paint: '#303f65',
            porch: 'hood',
            stack: 'left',
            garden: 'picket',
            pickets: '#a18d6a',
            lower: [[0.78, 1.81, 3]],
            upperWindows: [
              [0.39, 1.04, 2],
              [0.63, 1.02, 2],
              [0.83, 1.03, 1],
            ],
            add: store(8.46, 10.93, 0.22),
          },
        ],
      ],
    },
    {
      ...projecting,
      edge: 0,
      homes: [
        [
          'w168717306',
          'R',
          {
            walls: {
              right: {
                door: 0.41,
                lower: [[0.72, 1.17, 2]],
                upper: [
                  [0.32, 0.82, 1],
                  [0.71, 1.02, 2],
                ],
              },
            },
            screen: false,
            garden: 'picket',
          },
        ],
      ],
    },
    {
      ...inset,
      edge: 0,
      homes: [['w430080449', 'R', { garden: 'wall', drive: 'front', paint: '#34463e' }]],
    },
    {
      ...terrace,
      edge: 0,
      homes: [
        // The north end of the green. Four homes on one 25.8 m outline.
        [
          'w168717302',
          'RLRL',
          {
            plot: 4.34,
            each: {
              0: { garden: 'wall', paint: '#453b30' },
              1: { garden: 'fence' },
              2: { garden: 'beds', paint: chalk },
              3: { garden: 'hedge', drive: 'side' },
            },
          },
        ],
        [
          'w430080472',
          'R',
          { drive: 'front', garden: 'wall', paving: 'gravel', outrigger: { one: 3.44, lowRoof: 'flat' } },
        ],
        ['w430080469', 'L', { drive: 'none', garden: 'privet', outrigger: { one: 3.15, lowRoof: 'flat' } }],
        ['w430080464', 'R', { drive: 'front', garden: 'fence', paving: 'block' }],
        ['w168717309', 'L', { drive: 'side', garden: 'picket', outrigger: { one: 1.86, low: 3.02 } }],
      ],
    },
  ],
} satisfies StreetStudy
