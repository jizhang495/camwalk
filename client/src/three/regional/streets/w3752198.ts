import type { StreetStudy } from '../streetStudies'
import { shortRow, slab, twoLights, utility } from '../stanesfieldRoad'
import { broad, chalk, paving, red, store } from '../whitehillRoad'

// The footway runs behind a broken grass strip. Its crossings, the
// nearest lamp and the width of the path follow the view of 37. Gaps
// at drives and junctions take precedence over inferred lengths.
export default {
  surface: 'asphalt:#918e88',
  tarmac: true,
  footway: 3.34,
  verges: [
    [2, -1, 4.25, 12.75],
    [2, -1, 25.23, 29.33],
    [2, 1, 17.62, 21.42],
    [3, 1, 3.14, 5.27],
    [3, -1, 23.1, 27.28],
    [3, -1, 31.42, 36.76],
    [3, 1, 31.42, 34.41],
    [4, -1, 19.91, 22.72],
    [5, -1, 7.47, 13.1],
    [5, 1, 24.66, 29.86],
    [5, 1, 46.81, 50.06],
    [5, -1, 58.7, 61.57],
    [5, -1, 70.31, 71.42],
    [5, -1, 87.57, 93.02],
    [5, -1, 99.88, 102.84],
  ],
  posts: [
    [3, -1, 25.15, 'lamp'],
    [4, 1, 9.02, 'lamp'],
    [5, 1, 34.97, 'lamp'],
    [5, -1, 60.74, 'limit', 0.31],
    [5, -1, 90.76, 'lamp'],
  ],
  homes: [
    // 7 and 9 are the broad pair left of 11, like those on Whitehill.
    // https://www.rightmove.co.uk/house-prices/details/59b7952a-6a35-48da-8cfe-426b03a8b67d
    {
      ...broad,
      edge: 0,
      eaves: 5.04,
      ridge: 7.29,
      stack: 'both',
      wall: 'brick:#a66c4e:#c69573:0.39',
      walls: { left: {}, right: {} },
      homes: [
        ['w168706431', 'R', { drive: 'none', porch: 'hood', stack: 'left', garden: 'hedge' }],
        [
          'w430080566',
          'L',
          {
            stack: 'right',
            porch: 'gable',
            porchFace: 'board:#e1dcca',
            porchFoot: 'posts',
            porchPaint: chalk,
            garden: 'picket',
            paint: '#685341',
          },
        ],
      ],
    },
    // The white store window beside 8, its raking roof and the full
    // hedge behind the low front hedge are clearer than the left unit.
    // https://www.rightmove.co.uk/house-prices/details/60f89949-fd3f-41f1-8998-14105d8545c9
    {
      ...slab,
      edge: 2,
      depth: 8.45,
      wall: 'brick:#b2765f:#c9957f:0.43',
      homes: [
        [
          'w168711278',
          'R',
          {
            door: 1.39,
            porchSize: [1.57, 0.58],
            paving: 'tarmac',
            glazing: 'plain',
            add: [
              {
                at: [6.52, 9.72, 0.05, 4.12],
                wing: {
                  roof: 'lean',
                  eaves: 2.52,
                  ridge: 3.21,
                  trim: '#726351',
                  walls: { front: { lower: [[0.54, 1.26, 1, 2.19, 1.04]] }, right: {} },
                },
              },
            ],
          },
        ],
        ['w430080007', 'L', { paint: '#413c34', drive: 'side', garden: 'hedge' }],
      ],
    },
    // Three related terraces. The ends have different treatments.
    // The first pair of doors are dark blue, next to a red panel.
    // https://www.rightmove.co.uk/house-prices/details/59b7952a-6a35-48da-8cfe-426b03a8b67d
    // https://www.rightmove.co.uk/house-prices/details/3e7dcd10-2fe4-46b5-970b-a429fcc82ca7
    // https://www.rightmove.co.uk/house-prices/details/e5ce5094-c1b7-4d48-8e79-7c4a167c1ad8
    {
      ...shortRow,
      homes: [
        [
          'w168706440',
          'R',
          {
            ...paving,
            paint: '#1e2c45',
            doorStyle: 'tall',
            wall: 'brick:#975939:#c89068:0.28',
            add: store(-1.53, -0.01, 0.11),
            hood: '#e1d9bd',
          },
        ],
        [
          'w430080078',
          'L',
          {
            paint: '#232835',
            doorStyle: 'tall',
            wall: 'brick:#975939:#c89068:0.28',
            hood: '#e1d9bd',
            garden: 'open',
            patches: [[0.295, 0.98, 0.13, 2.31, 'painted:#994437']],
          },
        ],
        ['w430080120', 'R', { paint: chalk, garden: 'picket', drive: 'front', paving: 'block' }],
        ['w430080146', 'L', { paint: '#38503b', garden: 'hedge' }],
        // 19–25. The opening at the middle of one continuous outline
        // is a private passage. Keep the pair of front doors to its left.
        [
          'w168706430',
          'RLRL',
          {
            eaves: 5.22,
            cover: 'concrete:#755d50',
            garden: 'fence',
            wall: 'brick:#ab6245:#c5936e:0.36',
            porchFoot: 'posts',
            each: {
              0: { paint: '#392720', drive: 'none' },
              1: {
                paint: chalk,
                passage: [0.898, 1.17],
                lower: [],
                bay: {
                  shape: 'square',
                  at: 0.541,
                  wide: 2.03,
                  out: 0.31,
                  lights: 4,
                  storeys: 1,
                  top: 'hood',
                  base: red,
                },
                upperWindows: [
                  [0.194, 1.08, 2],
                  [0.563, 1.48, 2],
                  [0.892, 0.48, 1],
                ],
                garden: 'picket',
                pickets: '#473b30',
              },
              2: {
                garden: 'hedge',
                upperWindows: [
                  [0.19, 1, 2],
                  [0.56, 1.57, 2],
                  [0.9, 0.5, 1],
                ],
              },
              3: { paint: '#3d4342', drive: 'front', garden: 'open' },
            },
          },
        ],
        // The panel array is only evidenced on the second quarter.
        [
          'w168706434',
          'RLRL',
          {
            cover: 'pantile:#995a40',
            wall: 'brick:#bc7450:#8f5037:0.35',
            porchFoot: 'posts',
            each: {
              0: { ...paving, paint: chalk },
              1: { garden: 'open', paint: chalk, loft: ['solar'] },
              2: { garden: 'hedge', drive: 'none' },
              3: { garden: 'fence', drive: 'front' },
            },
          },
        ],
      ],
    },
    // Two narrow casements one over another, and the later garage at
    // 18. The survey resolves the shared pitch more clearly than the
    // ends of the shallow, lower extensions.
    // https://www.rightmove.co.uk/house-prices/details/dd0c865f-64ad-474b-b9bc-531567742e8d
    // https://www.rightmove.co.uk/house-prices/details/30ad024d-5b2b-4a30-b0c7-37376f6871a8
    {
      ...twoLights,
      edge: 2,
      homes: [
        ['w168711298', 'R', { garden: 'hedge', paint: '#5f352a', drive: 'front' }],
        ['w430080096', 'L', { garden: 'picket', paving: 'concrete', screen: true }],
        ['w168711274', 'R', { paint: '#2f473e', garden: 'fence', paving: 'concrete' }],
        [
          'w430080154',
          'L',
          {
            door: 1.48,
            trim: chalk,
            gutter: chalk,
            porch: 'lean',
            porchPaint: '#513c30',
            porchSize: [2.46, 0.86],
            drive: 'front',
            garden: 'wall',
            divider: 'fence',
            dividerHigh: 0.84,
            add: [
              {
                at: [-3.87, 0.01, 0.04, 3.42],
                wing: {
                  eaves: 2.41,
                  ridge: 3.17,
                  roof: 'gable',
                  paint: '#604337',
                  trim: chalk,
                  walls: {
                    front: {
                      lower: [
                        [0.31, 2.23, 0],
                        [0.83, 0.79, 1, 2.15, 1.25],
                      ],
                    },
                    left: {},
                  },
                },
              },
              // The square upper light looks over the low tiled slope.
              {
                at: [-3.47, 0, 3.42, 7.33],
                wing: {
                  eaves: 4.82,
                  ridge: 5.61,
                  roof: 'lean',
                  walls: { front: { upper: [[0.427, 0.94, 1, 4.21, 1.01]] }, left: {} },
                },
              },
            ],
          },
        ],
        ['w168711302', 'R', { garden: 'hedge', paint: '#475142' }],
        ['w430080197', 'L', { garden: 'wall', drive: 'front', screen: true }],
        ['w168711275', 'R', { garden: 'open', drive: 'front', paint: '#764339' }],
        ['w430080236', 'L', { garden: 'picket', porch: 'lean', screen: true }],
        ['w168707211', 'R', { garden: 'open', drive: 'side', paving: 'concrete' }],
        [
          'w430080320',
          'L',
          {
            paint: '#722f31',
            porchFoot: 'posts',
            porchPaint: '#3e322d',
            hood: '#756353',
            garden: 'rail',
            railFoot: 0.13,
            add: utility(-3.7, -1.17, 0.26, 0.722, '#564137'),
          },
        ],
        ['w168707203', 'R', { garden: 'wall', drive: 'front', paint: chalk, screen: true }],
        ['w430080349', 'L', { garden: 'picket', paving: 'concrete', paint: '#463b34', drive: 'none' }],
      ],
    },
    // The full width of 28 is easier to infer from the paired upper
    // windows than from its new gravel drive. The three taller lights
    // stand beside a single door in the projecting wing.
    // https://www.rightmove.co.uk/house-prices/details/2d5a866d-d4ea-48a4-8254-9310bcaf3883
    {
      ...slab,
      edge: 2,
      cover: 'concrete:#675b4c',
      homes: [
        [
          'w168707201',
          'R',
          {
            ...paving,
            doorStyle: 'none',
            porch: 'none',
            paint: '#c69459',
            lower: [[0.89, 0.91, 1]],
            paving: 'gravel',
            glazing: 'plain',
            wall: 'brick:#925e46:#c38b61:0.29',
            add: [
              {
                at: [1.82, 9.45, -1.08, 0],
                wing: {
                  eaves: 2.49,
                  ridge: 3.04,
                  roof: 'lean',
                  trim: chalk,
                  wall: 'brick:#a96140:#79382b:0.26',
                  walls: {
                    front: {
                      door: 0.286,
                      lower: [
                        [0.58, 0.51, 1, 2.29, 2.16],
                        [0.742, 0.52, 1, 2.29, 2.16],
                        [0.892, 0.53, 1, 2.29, 2.16],
                      ],
                    },
                  },
                },
              },
              {
                at: [6.63, 9.45, 0, 3.24],
                wing: { eaves: 2.99, roof: 'flat', wall: red, walls: { front: {}, right: {} } },
              },
            ],
          },
        ],
        ['w430080293', 'L', { wall: 'painted:#c8c0a3', garden: 'hedge', drive: 'none' }],
      ],
    },
    // The northern pairs share the central stack. A three-light
    // casement at 37, a shallow four-light projection at 29 and the
    // planting around the entrance at 47 identify individual fronts.
    // https://www.rightmove.co.uk/house-prices/details/dc376e84-50a2-40f6-bbcd-038ba32192a8
    // https://www.rightmove.co.uk/house-prices/details/420e3ecf-2781-4656-ac35-c6165da58415
    // https://www.rightmove.co.uk/house-prices/details/38ddceac-85f7-41a1-a312-2ef1fa64a0a3
    {
      ...slab,
      edge: 0,
      homes: [
        ['w168706444', 'L', { paint: '#422d29', drive: 'front', garden: 'hedge' }],
        [
          'w430080265',
          'R',
          {
            ...paving,
            paving: 'concrete',
            lower: [],
            bay: {
              shape: 'bow',
              at: 0.669,
              storeys: 1,
              wide: 2.12,
              out: 0.31,
              lights: 4,
              base: 'brick:#a86846',
              top: 'hood',
            },
            glazing: 'top',
            wall: 'brick:#a86847:#845138:0.29',
            add: utility(8.0, 10.11, undefined, 0.7),
          },
        ],
        ['w168706435', 'L', { garden: 'picket', paint: '#384644', screen: true }],
        ['w430080311', 'R', { garden: 'wall', drive: 'front' }],
        ['w168706429', 'L', { garden: 'picket', drive: 'side', paint: '#304535' }],
        [
          'w430080343',
          'R',
          {
            ...paving,
            porchSize: [1.72, 0.62],
            hood: chalk,
            wall: 'brick:#9d6248:#c88c67:0.3',
            // The later advert for 39 shows white on the formerly red side door.
            add: [...utility(6.63, 9.24, 0.222, 0.86), ...utility(9.24, 11.25, 0.71, undefined)],
          },
        ],
        [
          'w168706439',
          'L',
          {
            door: 1.61,
            porchSize: [2.32, 0.73],
            hood: chalk,
            porchPaint: chalk,
            lower: [[0.714, 2.08, 3]],
            garden: 'none',
            paving: 'block',
            add: utility(-3.51, 0, 0.82, 0.39),
          },
        ],
        ['w430080411', 'R', { garden: 'hedge', drive: 'front', paint: '#594436' }],
      ],
    },
  ],
} satisfies StreetStudy
