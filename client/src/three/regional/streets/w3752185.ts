import type { StreetStudy } from '../streetStudies'
import { chalkPair, garage, store } from '../raysonWay'
import { chalk } from '../whitehillRoad'

// Norton Close. A shared hipped roof runs across each pair of
// rendered homes. The 2019 survey locates the lower stores between
// them. Their colours and the arrangement of most gardens are inferred.
// https://www.geograph.org.uk/photo/4298617
export default {
  surface: 'asphalt:#868381',
  tarmac: true,
  homes: [
    {
      ...chalkPair,
      depth: 8.35,
      homes: [
        // The brick porch at 3 projects ahead of the white garage door.
        // The pebble strip and the far neighbour are visible in the same
        // photograph, advertised in September 2024.
        // https://www.rightmove.co.uk/house-prices/details/fb71a91f-55f4-44e6-997c-e6081fee9fd2
        ['w169584644', 'L', { wall: 'dash:#abb8bd', garden: 'wall', paint: '#5f706e' }],
        [
          'w430080275',
          'R',
          {
            wall: 'render:#f2f1ef',
            doorStyle: 'none',
            porch: 'none',
            paving: 'flags',
            upperWindows: [
              [0.255, 0.88, 1],
              [0.644, 2.07, 2],
            ],
            add: [
              {
                at: [3.66, 6.44, -1.46, 0.04],
                wing: {
                  roof: 'flat',
                  eaves: 2.64,
                  wall: 'brick:#a46945:#b17a56:0.32',
                  trim: '#59443d',
                  paint: chalk,
                  walls: { front: { door: 0.5, lower: [[0.766, 0.37, 1, 2.12, 1.98]] }, left: {}, right: {} },
                },
              },
              {
                at: [6.41, 9.42, -0.07, 5.63],
                wing: {
                  roof: 'flat',
                  eaves: 2.51,
                  wall: 'plank:#794633',
                  paint: chalk,
                  garage: true,
                  trim: '#66584e',
                  walls: { left: {}, right: {} },
                },
              },
            ],
          },
        ],
        [
          'w169584630',
          'L',
          {
            depth: 8.08,
            garden: 'wall',
            drive: 'full',
            add: [
              {
                at: [-1.53, 3.63, -1.22, 0.03],
                wing: {
                  roof: 'flat',
                  eaves: 2.47,
                  wall: 'render:#eae6dd',
                  trim: '#595552',
                  paint: chalk,
                  walls: { front: { door: 0.62, lower: [[0.284, 0.92, 2, 2.22, 1.22]] }, left: {}, right: {} },
                },
              },
            ],
            doorStyle: 'none',
            porch: 'none',
            paving: 'block',
          },
        ],
        [
          'w430080490',
          'R',
          { depth: 8.08, paint: '#486269', garden: 'wall', ...garage(6.39, 9.12, '#695143') },
        ],
        ['w169584653', 'L', { depth: 8.32, paint: '#744c39', garden: 'hedge' }],
        ['w430080029', 'R', { depth: 8.32, garden: 'wall', paving: 'block', ...store(6.3, 9.92, '#684937') }],
        // In John Sutton's view from Barnwell Road the last separate
        // pair has a red end wall and a low garage on its east side.
        ['w169584623', 'L', { depth: 8.51, wall: 'render:#dadad1', garden: 'picket', drive: 'none' }],
        [
          'w430080116',
          'R',
          {
            depth: 8.51,
            wall: 'brick:#ae6847',
            garden: 'open',
            paint: '#374b54',
            ...garage(6.29, 9.32, '#674730'),
          },
        ],
      ],
    },
    // The 2012 image of 19 predates the new end home. The 2015 street
    // view shows the passage, also clear in the later photograph at 21.
    // At the survey alignment 48 returns over four metres high lie
    // beyond the east end of w430080163, up to u=12.97 m. Add 6.45 m
    // to the existing 6.22 m frontage. The rear gate is an estimate.
    // https://www.rightmove.co.uk/house-prices/details/34a76573-69bd-460f-b841-7e28c72d16bd
    // https://www.onthemarket.com/details/13159121/
    {
      ...chalkPair,
      depth: 8.52,
      ridge: 7.59,
      cover: 'plain:#ad6f54',
      homes: [
        ['w169584661', 'L', { wall: 'render:#f3f0ea', garden: 'wall', paint: '#8e4333', plot: 6.78 }],
        [
          'w430080163',
          'RC',
          {
            stretch: [0, 6.45],
            at: [6.22],
            plot: 6.64,
            drive: 'full',
            paving: 'block',
            each: {
              0: { wall: 'render:#efe9d3', stack: 'none' },
              1: {
                wall: 'render:#edddc7',
                stack: 'none',
                plot: 4.37,
                door: 3.94,
                doorStyle: 'stained',
                passage: [0.095, 1.04],
                upperWindows: [
                  [0.142, 0.58, 1],
                  [0.598, 0.51, 1],
                  [0.836, 1.12, 2],
                ],
                lower: [[0.85, 0.62, 1, 2.09, 0.81]],
                // Leave room to step out and turn before the private gate.
                fences: [['fence', [0.01, 10.51], [1.36, 10.51], 1.77, '#786859']],
              },
            },
          },
        ],
      ],
    },
    // No. 4 in August 2018. A flat white hood on two side brackets,
    // brown door, and a low white store between the adjoining drives.
    // https://www.rightmove.co.uk/house-prices/details/eb11abda-269b-415c-8cb5-2a0df821309d
    {
      ...chalkPair,
      edge: 2,
      depth: 8.16,
      homes: [
        ['w169584634', 'R', { wall: 'render:#d9c7ad', garden: 'wall', drive: 'none' }],
        [
          'w430080369',
          'L',
          {
            wall: 'render:#eeedef',
            paint: '#68412d',
            doorStyle: 'sunburst',
            drive: 'full',
            porchSize: [1.94, 0.54],
            add: [
              {
                at: [-3.92, 0.02, 0.12, 5.32],
                wing: {
                  roof: 'flat',
                  eaves: 2.53,
                  wall: 'render:#dcdde0',
                  paint: '#974936',
                  trim: '#827e75',
                  walls: { front: { door: 0.806, lower: [[0.39, 0.51, 1, 2.21, 0.98]] }, left: {}, right: {} },
                },
              },
            ],
          },
        ],
        ['w169584643', 'R', { depth: 8.49, garden: 'picket', paint: '#536651' }],
        ['w430080539', 'L', { depth: 8.49, wall: 'render:#e5e0d7', ...store(-3.26, 0.02, '#734932') }],
        ['w169584663', 'R', { depth: 7.82, wall: 'render:#e2dcca', garden: 'wall', paint: '#506265' }],
        ['w430080057', 'L', { depth: 7.82, garden: 'wall', drive: 'side', ...garage(-2.92, 0.02) }],
        ['w169584659', 'R', { depth: 8.47, paint: '#584738', garden: 'hedge', drive: 'none' }],
        [
          'w430080133',
          'L',
          { depth: 8.47, paint: '#45677a', garden: 'open', ...garage(-3.03, 0.02, '#395046') },
        ],
      ],
    },
    // On the last southern pair the reduced-depth wing to the east
    // has a separate, lower crown in the survey. Windows estimated.
    {
      ...chalkPair,
      edge: 4,
      depth: 8.05,
      plot: 6.9,
      wall: 'render:#eee7d3',
      homes: [
        [
          'w169584667',
          'LR',
          {
            at: [11.07],
            each: {
              0: {
                main: [4.47, 11.07],
                door: 6.06,
                upperWindows: [
                  [0.543, 1.02, 2],
                  [0.8, 1.98, 3],
                ],
                lower: [[0.804, 1.99, 3]],
                side: {
                  roof: 'hip',
                  eaves: 5.12,
                  ridge: 6.71,
                  walls: { front: { upper: [[0.5, 1.57, 2]], lower: [[0.5, 1.58, 2]] } },
                },
              },
              1: { paint: '#534438', garden: 'wall' },
            },
          },
        ],
      ],
    },
  ],
} satisfies StreetStudy
