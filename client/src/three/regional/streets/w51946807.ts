import type { StreetStudy } from '../streetStudies'
import { bayFront, bungalow, gabledFront } from '../elfledaRoad'
import { chalk, paving, red } from '../whitehillRoad'

// West from Whitehill Road. The two rows bend into a short turning
// head. Most gardens are now paved to one of the two front doors.
// Access to the private drives and gardens stays as mapped.
export default {
  surface: 'asphalt:#928d86',
  tarmac: true,
  footway: 1.74,
  posts: [
    [0, -1, 23.8, 'lamp'],
    [0, -1, 74.8, 'lamp'],
    [0, 1, 99.7, 'pole'],
    [1, -1, 19.2, 'lamp'],
  ],
  homes: [
    // Straight door heads, central chimney, cream aprons and an almost
    // continuous hip. The three pairs leading up to 7 follow the pair
    // seen from both drives. The rear wings follow the individual map
    // outlines, not the visible depth of the high roof.
    // https://www.rightmove.co.uk/house-prices/details/b087170f-5fae-427f-9034-284df677da7f
    // https://www.rightmove.co.uk/house-prices/details/e0c2e513-b2d4-4cb7-aadb-3f94e07c10c3
    {
      ...bayFront,
      edge: 3,
      homes: [
        ['w168719520', 'L', { edge: 5, drive: 'side', garden: 'open', paint: '#536369' }],
        ['w808168116', 'R', { edge: 5, garden: 'hedge' }],
        ['w808168117', 'R', { ...paving, paint: '#435357' }],
        ['w168719519', 'L', { garden: 'wall', drive: 'none', bay: { apron: 'render:#eadcbc' } }],
        ['w808168118', 'R', { garden: 'picket', paint: '#863e34' }],
        ['w168719513', 'L', { garden: 'open', drive: 'side', paint: chalk }],
        ['w808168119', 'R', { edge: 5, garden: 'hedge', paint: '#73503d' }],
        [
          'w168719522',
          'L',
          {
            edge: 5,
            garden: 'wall',
            drive: 'side',
            bay: { apron: 'render:#e7ceab' },
            add: [
              {
                at: [-2.3, 0, 0.41, 3.98],
                wing: { roof: 'shed', eaves: 2.17, ridge: 2.58, wall: 'board:#978272', walls: { front: {} } },
              },
            ],
          },
        ],
        [
          'w808168120',
          'R',
          {
            ...paving,
            door: 1.34,
            screen: false,
            paint: '#304b5b',
            bay: { apron: 'render:#f3e4cd' },
            walls: { right: { upper: [[0.66, 0.56, 1]], lower: [] } },
          },
        ],
        [
          'w168719512',
          'L',
          {
            ...paving,
            screen: false,
            door: 1.37,
            bay: { apron: 'render:#e7ce8f' },
            walls: { left: { upper: [[0.57, 0.57, 1]], lower: [] } },
          },
        ],
        ['w808168121', 'R', { paint: '#48453e', garden: 'wall' }],
        ['w168719515', 'L', { drive: 'side', garden: 'open' }],
      ],
    },
    // The white boards in the two short gables and the green gates at
    // 14 mark the end of the road. The pair at the head faces the turn.
    // https://www.rightmove.co.uk/house-prices/details/996552e5-f1d8-4460-964f-99d6fa9e7fbb
    {
      ...gabledFront,
      edge: 3,
      homes: [
        [
          'w808168122',
          'R',
          {
            ...paving,
            screen: false,
            door: 1.29,
            stack: 'none',
            wall: 'brick:#96482b:#713f2a:0.45',
            bay: { wide: 2.58, out: 0.68 },
          },
        ],
        ['w168719511', 'L', { ...paving, stack: 'none', bay: { wide: 2.24 } }],
        ['w808168123', 'R', { edge: 0, plot: 6.2, garden: 'open', paint: '#254638' }],
        ['w168719510', 'L', { edge: 0, plot: 2.83, garden: 'hedge', drive: 'none' }],
        ['w168719509', 'R', { edge: 1, plot: 3.14, garden: 'open', paint: '#844734' }],
        ['w808168124', 'L', { edge: 1, plot: 5.63, garden: 'open', drive: 'side' }],
      ],
    },
    // Reverse side. No 25 once had dense ivy and a small blue garage.
    // The gap to the mapped west wing of 24 is only 1.1 m. Keep the
    // passage and a timber gate, not a garage blocking the neighbour.
    // https://www.rightmove.co.uk/house-prices/details/8f2a75eb-2485-4bc0-b112-47eb10db23c9
    {
      ...bayFront,
      edge: 1,
      depth: 8.36,
      wall: 'brick:#955036:#c7976e:0.33',
      homes: [
        ['w168719518', 'R', { garden: 'open', drive: 'none', paint: '#363b3a' }],
        ['w808168125', 'L', { garden: 'wall', paint: chalk }],
        ['w168719507', 'R', { ...paving, paint: '#572f29' }],
        ['w808168126', 'L', { garden: 'hedge', drive: 'side' }],
        [
          'w168719516',
          'R',
          {
            paint: '#17458d',
            bins: false,
            cover: 'plain:#725645',
            screen: false,
            bay: { wide: 2.34, out: 0.49, apron: 'render:#739047' },
            garden: 'open',
            drive: 'front',
          },
        ],
        ['w808168127', 'L', { bins: false, garden: 'hedge', drive: 'side', bay: { apron: 'render:#efead9' } }],
        ['w168719521', 'R', { garden: 'hedge', drive: 'side', paint: '#4f3b32' }],
        ['w808168128', 'L', { ...paving }],
        ['w808168129', 'R', { garden: 'picket', paint: '#475147' }],
        [
          'w168719524',
          'L',
          {
            ...paving,
            bay: false,
            lower: [
              [0.253, 1.84, 3],
              [0.726, 1.51, 2],
            ],
            upperWindows: [
              [0.254, 1.87, 2],
              [0.728, 1.55, 2],
            ],
            doorStyle: 'none',
            porch: 'none',
            // At the right of the 31a view the two-storey return
            // leaves a narrow passage next to the steel stair.
            walls: { left: {} },
            add: [
              {
                at: [-1.94, 0, 0.03, 4.83],
                wing: {
                  eaves: 5.107,
                  roof: 'flat',
                  trim: chalk,
                  wall: 'brick:#925743',
                  walls: {
                    front: { lower: [[0.534, 1.58, 2]], upper: [[0.534, 1.58, 2]] },
                    left: { door: 0.62 },
                  },
                },
              },
            ],
          },
        ],
      ],
    },
    // Converted pair at 31 and 32. The upper bays and external steel
    // stair are part of elfledaGardens. Neither central window is a
    // door. The addressed photograph does not establish a floor plan.
    // https://www.rightmove.co.uk/house-prices/details/cb651f3e-5815-4b4c-8cbb-78fa571da883
    {
      ...bayFront,
      ...paving,
      edge: 1,
      depth: 8.34,
      eaves: 5.26,
      ridge: 8.14,
      bay: false,
      screen: false,
      bins: false,
      doorStyle: 'none',
      porch: 'none',
      cover: 'plain:#514539',
      wall: 'brick:#8c5946:#b59174:0.4',
      stackWall: 'brick:#886041',
      crest: '#604633',
      heads: [2.27, 4.99],
      split: 2.7,
      lower: [
        [0.219, 1.14, 2],
        [0.658, 1.91, 3],
      ],
      upperWindows: [[0.219, 1.14, 2]],
      homes: [
        ['w168719514', 'R', { walls: { right: { door: 0.38, upper: [[0.76, 0.64, 1]] } } }],
        ['w808168130', 'L', { walls: { left: { door: 0.46, upper: [[0.32, 0.69, 1]] } } }],
      ],
    },
    // 24 is separate from the backland proposal. No inference that
    // the proposed bungalow behind it has been built.
    // https://democracy.cambridge.gov.uk/documents/s47037/Planning%20Report%20-%20181319FUL%20-%2024%20Elfleda%20Road.pdf
    {
      ...bayFront,
      edge: 5,
      stack: 'middle',
      stackHigh: 0.79,
      ridge: 7.49,
      eaves: 5.02,
      side: {
        eaves: 5.08,
        ridge: 6.69,
        roof: 'cross',
        wall: red,
        walls: {
          front: {
            lower: [
              [0.34, 1.77, 3],
              [0.77, 1.31, 2],
            ],
            upper: [
              [0.341, 1.43, 2],
              [0.77, 1.21, 2],
            ],
          },
        },
      },
      homes: [['w168719508', 'R', { drive: 'front', garden: 'open', screen: false }]],
    },
    // The two detached roofs in the gap between 8 and 11 are much
    // lower in the survey. The hip to the left of 8 confirms this.
    // https://www.rightmove.co.uk/house-prices/details/b087170f-5fae-427f-9034-284df677da7f
    {
      ...bungalow,
      edge: 3,
      depth: 8.66,
      rear: 2.66,
      homes: [
        ['w168719523', 'C', { plot: 10.4, loft: ['lights'], roofLights: [0.59, 0.74] }],
        ['w168719517', 'C', { plot: 5.25, garden: 'open', drive: 'front' }],
      ],
    },
    // The September 2015 listing shows the closed gable and block apron
    // of 10a. Keep this private, as well as the access track behind 23.
    // https://www.rightmove.co.uk/house-prices/details/e2e16c96-a30e-47ab-881e-4b656b7a1681
    {
      ...bungalow,
      edge: 3,
      roof: 'gable',
      ridges: 'across',
      eaves: 2.71,
      ridge: 4.2,
      door: 3.57,
      wall: 'gault:#d4ad7d',
      trim: chalk,
      cover: 'concrete:#716852',
      paint: '#222124',
      garden: 'none',
      drive: 'none',
      lower: [
        [0.202, 1.46, 3],
        [0.764, 1.29, 2],
      ],
      homes: [['w808168114', 'C']],
    },
  ],
} satisfies StreetStudy
